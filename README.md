# Blog frontend

Next.js 16 (App Router, Cache Components) and Tailwind CSS 4. It runs on mock data until the NestJS API ([blog-page](https://github.com/rohpandita/blog-page)) is connected.

```bash
yarn dev      # http://localhost:3001 (the API uses 3000)
yarn build && yarn start
```

Use "Fill in the demo account" on the login page. Mock data lives in memory and resets when the server restarts.

## Where things are

| Path | What it does |
| --- | --- |
| `src/lib/api.ts` | The only file that knows the backend is mocked |
| `src/lib/data.ts` | Cached reads (`use cache`) and their cache tags |
| `src/lib/session.ts` | httpOnly session cookie, `getViewer`, `requireViewer` |
| `src/actions/` | Server Functions: login, like, comment, follow, add, delete |
| `src/components/cover.tsx` | Generated cover art, coloured by topic (`src/lib/palette.ts`) |
| `src/components/skeletons.tsx` | Suspense fallbacks |
| `src/components/ui/error-boundary.tsx` | Section-level error boundary |

## Seeing loading and error states

Set these in `.env.local`:

```bash
MOCK_LATENCY_MS=3000     # slow every API call
MOCK_FAIL=getComments    # make named functions in api.ts throw
```

## Connecting the backend

Replace the function bodies in `src/lib/api.ts` with `fetch` calls; each one names its endpoint. Write calls will also need the JWT from the session cookie.

Not in the backend yet: follow/unfollow, follower counts, and like/comment totals.
`DELETE /articles/:id` only allows the author, while this UI shows Delete on every post.
