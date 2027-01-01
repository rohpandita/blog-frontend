import type { Db } from "./db";

export const DEMO_EMAIL = "maya@example.com";
export const DEMO_PASSWORD = "demo-password";

const people: [username: string, bio: string][] = [
  ["Maya Lindqvist", "Backend engineer. Writes about databases, queues and the bugs between them."],
  ["Tomás Arriaga", "Frontend lead who still enjoys reading the CSS spec."],
  ["Priya Raman", "Product designer working on tools for people who work with their hands."],
  ["Jonah Whitfield", "Runs infrastructure for a small team. Fond of boring technology."],
  ["Aiko Tanabe", "Writer and editor. Interested in how teams explain things to each other."],
];

const tags = ["Engineering", "Design", "Databases", "Frontend", "Writing", "Operations"];

const posts: {
  title: string;
  description: string;
  author: number;
  tags: number[];
  date: string;
  likes: number[];
  body: string;
}[] = [
  {
    title: "Read replicas will lie to you, politely",
    description:
      "Splitting reads from writes is easy to set up. Living with the few milliseconds in between is the part that takes work.",
    author: 1,
    tags: [1, 3],
    date: "2026-12-28T09:20:00.000Z",
    likes: [2, 3, 4, 5],
    body: `The first bug report after we added a read replica was four words long: "My post is gone." It wasn't gone. It was sitting in the primary, and the reader was looking at a copy of the database that hadn't heard about it yet.

## The gap is small until it isn't

On a quiet afternoon our replica trailed the primary by a few milliseconds. During the nightly import it trailed by eleven seconds. Every screen that wrote a row and then read it back was a coin toss, and the odds changed with the time of day.

## Route by intent

We stopped asking "is this a read?" and started asking "does this person expect to see something they just did?" If the answer is yes, the query goes to the primary. Everything else can take the replica.

> A replica answers the question you asked, as of a moment you didn't choose.

That one rule removed the reports. It also made code review easier, because the choice of connection now says something about the feature instead of the query.`,
  },
  {
    title: "Your loading state is a layout decision",
    description:
      "A spinner tells people to wait. A good skeleton tells them what is coming and keeps the page still when it arrives.",
    author: 2,
    tags: [4, 2],
    date: "2026-12-22T14:05:00.000Z",
    likes: [1, 3, 5],
    body: `Most skeleton screens are drawn once, in a hurry, and never touched again. Then the real component changes and the placeholder keeps promising a page that no longer exists.

## Draw it from the real thing

Start with the finished component and remove the content. Keep the line heights, the gaps and the avatar. If the heading wraps to two lines for most titles, the skeleton should have two lines as well.

## Put the boundary where the wait is

Wrapping a whole page in a single boundary makes everything as slow as its slowest query. Wrap the slow part. The title can be on screen while the comments are still on their way.

The test is simple: record the page loading and watch it at half speed. If anything jumps, the skeleton is wrong.`,
  },
  {
    title: "Designing for gloves",
    description:
      "What a week in a cold-storage warehouse taught me about touch targets, contrast and the limits of a clean interface.",
    author: 3,
    tags: [2],
    date: "2026-12-17T11:40:00.000Z",
    likes: [1, 2, 4],
    body: `The tablet was mounted at chest height next to a door that opened every forty seconds. Each time it opened, the screen fogged. The people using it wore two pairs of gloves.

Our prototype had passed every review we gave it. It had generous white space and a quiet grey palette. Nobody in that room could read it.

## What changed

Buttons became as tall as a hand is wide. Grey text went away. We removed the confirmation step from the action people took three hundred times a day and added one to the action they took twice a month.

> Minimal is a look. Clear is a result.

I still like quiet interfaces. I now ask where they'll be used before I draw one.`,
  },
  {
    title: "The case for one boring server",
    description:
      "We moved nine services back onto a single machine. Deploys got faster, and the pager got quieter.",
    author: 4,
    tags: [6, 1],
    date: "2026-12-09T08:15:00.000Z",
    likes: [1, 5],
    body: `We had nine services because nine seemed like the number a serious team would have. We also had four engineers, which meant each of us was on call for more services than we could describe from memory.

## Counting the cost

A change to the signup flow touched three repositories. Testing it locally needed a page of setup notes. Half of our incidents were two healthy services disagreeing about a message format.

## Moving back

It took six weeks, one service at a time, with the old version left running until the new path had been quiet for a few days. The result is a single process with clear folders inside it.

There will be a day when something needs to be split out again. We'll know why when it comes, and that's the difference.`,
  },
  {
    title: "Write the commit message first",
    description:
      "A small habit that turns vague afternoons into finished changes: describe the work before you start it.",
    author: 5,
    tags: [5, 1],
    date: "2026-11-30T16:30:00.000Z",
    likes: [1, 2, 3, 4],
    body: `Before I open the editor, I write one sentence saying what will be true when I'm done. If I can't write it, I'm not ready to start.

The sentence does three jobs. It sets the edge of the work, so the unrelated cleanup I notice at four o'clock goes on a list and not into the diff. It tells the reviewer what to check. And a year later it tells a stranger why the line is there.

## When the sentence needs an "and"

That's usually two changes. Split them. The second one is easier to write once the first has landed, and far easier to undo.`,
  },
  {
    title: "Unique slugs without the race",
    description:
      "Checking whether a slug is free and then inserting it works in every test you'll write, and fails on the first busy day.",
    author: 1,
    tags: [3, 1],
    date: "2026-11-21T10:10:00.000Z",
    likes: [4],
    body: `The obvious approach looks up the slug, adds a number if it's taken and then saves. Two people publishing the same title in the same instant will both find it free.

## Let the database decide

Put a unique constraint on the column and treat the violation as an answer. When the insert fails, add the next suffix and try again. The check becomes an optimisation rather than the thing keeping your data correct.

Cap the retries at a small number. If five attempts all collide, something else is wrong, and an error is more useful than a loop.`,
  },
];

const comments: [post: number, author: number, date: string, body: string][] = [
  [1, 4, "2026-12-28T12:02:00.000Z", "Routing by intent is the clearest way I've seen this put. We pin a session to the primary for a few seconds after any write, which gets to a similar place."],
  [1, 2, "2026-12-28T15:47:00.000Z", "The nightly import detail is painfully familiar."],
  [2, 3, "2026-12-22T18:20:00.000Z", "Watching at half speed is a great tip. I found two jumps on our dashboard within a minute."],
  [3, 5, "2026-12-18T09:00:00.000Z", "“Minimal is a look. Clear is a result.” Borrowing this for our next review."],
  [4, 1, "2026-12-10T07:55:00.000Z", "How did you handle the scheduled jobs when you moved them back into one process?"],
  [5, 2, "2026-12-01T10:30:00.000Z", "I tried this for a week and my pull requests halved in size."],
];

const slugify = (title: string) =>
  title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

export function seed(): Db {
  return {
    users: people.map(([username, bio], i) => ({
      id: i + 1,
      username,
      bio,
      image: null,
      email: i === 0 ? DEMO_EMAIL : `user${i + 1}@example.com`,
      password: DEMO_PASSWORD,
      createdAt: "2026-10-01T00:00:00.000Z",
    })),
    tags: tags.map((name, i) => ({ id: i + 1, name })),
    articles: posts.map((post, i) => ({
      id: i + 1,
      slug: slugify(post.title),
      title: post.title,
      description: post.description,
      body: post.body,
      authorId: post.author,
      tagIds: post.tags,
      createdAt: post.date,
      updatedAt: post.date,
    })),
    comments: comments.map(([articleId, authorId, createdAt, body], i) => ({
      id: i + 1,
      articleId,
      authorId,
      createdAt,
      body,
    })),
    favourites: posts.flatMap((post, i) =>
      post.likes.map((userId) => ({ userId, articleId: i + 1 })),
    ),
    follows: [
      { followerId: 1, authorId: 2 },
      { followerId: 2, authorId: 1 },
      { followerId: 3, authorId: 1 },
      { followerId: 4, authorId: 5 },
    ],
    sessions: new Map(),
    nextId: 1000,
  };
}
