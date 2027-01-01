<h1 align="center">🖋️ Inkwell — Blog Frontend</h1>

<p align="center">
  The frontend for a blogging platform, built with <b>Next.js 16</b>, <b>React 19</b> and <b>Tailwind CSS 4</b>.
</p>

<p align="center">
  <a href="https://blog-frontend-nine-pi.vercel.app"><b>🚀 Live demo: blog-frontend-nine-pi.vercel.app</b></a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Next.js_16-000000?style=for-the-badge&logo=nextdotjs&logoColor=white" alt="Next.js 16" />
  <img src="https://img.shields.io/badge/React_19-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" alt="React 19" />
  <img src="https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Tailwind_CSS_4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white" alt="Tailwind CSS 4" />
  <img src="https://img.shields.io/badge/Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white" alt="Vercel" />
</p>

![Home page with a featured post, topics and writers](docs/home.jpg)

> 🚧 **Work in progress.** The app runs on mock data for now. The API it is designed for is in [blog-page](https://github.com/rohpandita/blog-page) (NestJS, PostgreSQL, Redis).

## 📚 Contents

- [Features](#-features)
- [Trying the demo](#-trying-the-demo)
- [Tech stack](#-tech-stack)
- [How it uses Next.js](#-how-it-uses-nextjs)
- [How data flows](#-how-data-flows)
- [Pages](#-pages)
- [Design](#-design)
- [Getting started](#-getting-started)
- [Project structure](#-project-structure)
- [Deployment](#-deployment)
- [Connecting the backend](#-connecting-the-backend)
- [Author](#-author)

---

## ✨ Features

- 📰 **Read posts.** A featured story and card grid, filtered by topic or by the writers you follow
- ✍️ **Add and delete posts.** A validated editor, and a confirmation before anything is deleted
- ❤️ **Like, comment and follow.** Changes appear instantly and roll back if the server rejects them
- 🔐 **Sign in.** Actions that need an account send you to sign in, then back to where you were
- 🎨 **Generated cover art.** Each post gets its own geometric SVG, coloured by topic
- 🌗 **Light and dark mode**, following the system setting, on phone and desktop

![A post page](docs/post.jpg)

## 🔑 Trying the demo

Open the [sign-in page](https://blog-frontend-nine-pi.vercel.app/login), choose **Fill in the demo account**, then sign in.

The demo has no database. Changes live in server memory, so new posts, likes and comments are temporary and can disappear at any time.

---

## 🧰 Tech stack

| Category | Technology |
|---|---|
| **Framework** | [Next.js](https://nextjs.org/) 16 (App Router, Cache Components, Turbopack) |
| **UI library** | React 19 |
| **Language** | TypeScript |
| **Styling** | Tailwind CSS 4 |
| **Fonts** | Bricolage Grotesque, Hanken Grotesk and Source Serif 4, through `next/font` |
| **Linting** | ESLint with the Next.js rules |
| **Hosting** | Vercel |

## ⚡ How it uses Next.js

| Feature | Where it's used |
|---|---|
| **Suspense streaming** | The page frame is prerendered. Posts, comments and account details stream in separately |
| **Skeletons** | Each Suspense boundary has a skeleton shaped like the content it replaces |
| **Error boundaries** | `catchError` contains a failure to one section. `error.tsx` and `global-error.tsx` cover the rest |
| **Dynamic routes** | `/posts/[slug]` and `/authors/[id]` |
| **Server Components** | The default. Only interactive parts, such as the like button, ship JavaScript |
| **Server Functions** | Every change goes through one, which checks the session and its input |
| **Caching** | Reads use `use cache` with tags, which are refreshed after each change |
| **Partial prefetching** | A post's cached content is fetched before you click its card |

## 🔄 How data flows

```mermaid
flowchart LR
    Page["Server Component"] -->|reads| Data["data.ts (use cache)"]
    Data --> Api["api.ts (mock API)"]
    Button["Client Component"] -->|calls| Action["Server Function"]
    Action -->|writes| Api
    Action -->|refreshes cache tags| Data
```

1. A page reads posts through cached functions in `data.ts`.
2. A click, such as a like, updates the button straight away and calls a Server Function.
3. The Server Function checks the session, saves the change and refreshes the affected cache tags.
4. Next.js sends back the updated page. If the save failed, the button returns to its earlier state.

## 🧭 Pages

| Route | Page |
|---|---|
| `/` | All posts, with `?tag=` and `?feed=following` filters |
| `/posts/[slug]` | One post and its comments |
| `/posts/new` | Add a post (signed in only) |
| `/authors/[id]` | A writer's profile and posts |
| `/login` | Sign in |

## 🎨 Design

- **Cover art** is drawn as SVG from each post's id, so a post always has the same artwork and no image is downloaded
- **Topic colours** are shared by the topic's label and the covers of its posts
- **Skeletons** copy the layout they stand in for, to keep the page steady while it loads
- **Accessibility:** labelled controls, visible keyboard focus, and card, loading and logo motion that respects the reduced-motion setting

---

## 🚀 Getting started

You need Node.js 20.9 or newer and Yarn.

```bash
git clone https://github.com/rohpandita/blog-frontend.git
cd blog-frontend
yarn install
yarn dev
```

Open http://localhost:3001. Port 3000 is left free for the API.

| Command | What it does |
|---|---|
| `yarn dev` | Start the development server |
| `yarn build` | Build for production |
| `yarn start` | Serve the production build |
| `yarn lint` | Run ESLint |

### Optional settings

No environment variables are required. These two go in `.env.local` and help you see loading and error states:

| Variable | Effect |
|---|---|
| `MOCK_LATENCY_MS=3000` | Delays every mock API call (default `700`) |
| `MOCK_FAIL=getComments` | Makes the named functions in `src/lib/api.ts` throw |

## 📁 Project structure

```
src/
├── actions/          Server Functions: sign in, like, comment, follow, add, delete
├── app/
│   ├── (auth)/       Sign-in page
│   └── (site)/       Home, posts and authors
├── components/       Cards, forms, cover art and skeletons
│   └── ui/           Buttons, icons, toast, error boundary
└── lib/
    ├── api.ts        Mock API, the only file to replace when connecting the backend
    ├── data.ts       Cached reads and cache tags
    ├── session.ts    Session cookie
    ├── palette.ts    Topic and avatar colours
    └── mock/         Sample data
```

## 🌍 Deployment

The site is hosted on Vercel at **[blog-frontend-nine-pi.vercel.app](https://blog-frontend-nine-pi.vercel.app)**. Every push to `main` deploys automatically, and no environment variables are needed.

---

## 🔌 Connecting the backend

Each function in `src/lib/api.ts` names the endpoint it stands in for. Replace its body with a `fetch` call and send the JWT from the session cookie with requests that need it. The mock session token is unsigned, so it must be replaced before the app holds real accounts.

Still needed in the API:

- [ ] Follow and unfollow, and follower counts
- [ ] Like and comment totals for each post
- [ ] A decision on deleting: the API only lets the author delete a post, while the mock lets any signed-in user do it

## 👤 Author

**Rohit Pandita** · [GitHub](https://github.com/rohpandita)
