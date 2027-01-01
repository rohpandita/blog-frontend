import "server-only";
import { db, type ArticleRow, type CommentRow } from "./mock/db";
import type { Article, Comment, LoginResponse, Tag, User } from "./types";

/**
 * The only file that knows the backend is mocked. Each function notes the NestJS endpoint it
 * stands in for; to connect the backend, replace the bodies with fetch() calls.
 *
 * MOCK_LATENCY_MS  delay per call, so loading states are visible (default 700)
 * MOCK_FAIL        comma-separated function names that should throw, e.g. MOCK_FAIL=getComments
 */
const LATENCY = Number(process.env.MOCK_LATENCY_MS ?? 700);

async function request<T>(name: string, run: () => T): Promise<T> {
  await new Promise((resolve) => setTimeout(resolve, LATENCY));
  if (process.env.MOCK_FAIL?.split(",").includes(name)) {
    throw new Error(`Mock failure in ${name}`);
  }
  return structuredClone(run());
}

export class ApiError extends Error {
  constructor(
    public status: number,
    message: string,
  ) {
    super(message);
  }
}

function findUser(id: number): User {
  const row = db.users.find((u) => u.id === id);
  if (!row) throw new ApiError(404, "User not found");
  const { password: _password, ...user } = row;
  return user;
}

function findArticle(id: number): ArticleRow {
  const row = db.articles.find((a) => a.id === id);
  if (!row) throw new ApiError(404, "Article not found");
  return row;
}

const toArticle = ({ authorId, tagIds, ...row }: ArticleRow): Article => ({
  ...row,
  author: findUser(authorId),
  tags: db.tags.filter((t) => tagIds.includes(t.id)),
});

const toComment = ({ authorId, articleId: _articleId, ...row }: CommentRow): Comment => ({
  ...row,
  author: findUser(authorId),
});

// ---- Auth ----

/** POST /auth/login */
export const login = (email: string, password: string) =>
  request("login", (): LoginResponse => {
    const user = db.users.find((u) => u.email === email.toLowerCase() && u.password === password);
    if (!user) throw new ApiError(401, "Invalid credentials");
    return { access_token: `mock.${user.id}`, user: { id: user.id, username: user.username, email: user.email } };
  });

/**
 * With the backend: verify the JWT, then GET /users/:sub
 *
 * The mock token is unsigned and only names a demo account, so that any serverless instance can
 * read it. It protects nothing and must be replaced by the backend's signed JWT.
 */
export async function getSessionUser(token: string): Promise<User | null> {
  const id = /^mock\.(\d+)$/.exec(token)?.[1];
  return id && db.users.some((u) => u.id === Number(id)) ? findUser(Number(id)) : null;
}

// ---- Users ----

/** GET /users */
export const getUsers = () => request("getUsers", () => db.users.map((u) => findUser(u.id)));

/** GET /users/:id */
export const getUser = (id: number) => request("getUser", () => findUser(id));

// ---- Articles and tags ----

/** GET /tags */
export const getTags = () => request("getTags", (): Tag[] => db.tags);

/** GET /articles */
export const getArticles = () =>
  request("getArticles", () =>
    db.articles.map(toArticle).sort((a, b) => b.createdAt.localeCompare(a.createdAt)),
  );

/** GET /articles/:id */
export const getArticle = (id: number) => request("getArticle", () => toArticle(findArticle(id)));

/** POST /articles */
export const createArticle = (
  userId: number,
  dto: { title: string; description: string; body: string; tagIds?: number[] },
) =>
  request("createArticle", () => {
    const base =
      dto.title
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "") || "article";
    let slug = base;
    for (let n = 2; db.articles.some((a) => a.slug === slug); n++) slug = `${base}-${n}`;
    const now = new Date().toISOString();
    const { tagIds = [], ...fields } = dto;
    const row = { id: db.nextId++, slug, ...fields, tagIds, authorId: userId, createdAt: now, updatedAt: now };
    db.articles.push(row);
    return toArticle(row);
  });

/** DELETE /articles/:id  (the backend also returns 403 unless the caller is the author) */
export const deleteArticle = (id: number) =>
  request("deleteArticle", () => {
    findArticle(id);
    db.articles = db.articles.filter((a) => a.id !== id);
    db.comments = db.comments.filter((c) => c.articleId !== id);
    db.favourites = db.favourites.filter((f) => f.articleId !== id);
  });

// ---- Comments ----

/** GET /articles/:articleId/comments */
export const getComments = (articleId: number) =>
  request("getComments", () =>
    db.comments
      .filter((c) => c.articleId === articleId)
      .map(toComment)
      .sort((a, b) => b.createdAt.localeCompare(a.createdAt)),
  );

/** POST /articles/:articleId/comments */
export const createComment = (userId: number, articleId: number, body: string) =>
  request("createComment", () => {
    findArticle(articleId);
    db.comments.push({
      id: db.nextId++,
      articleId,
      authorId: userId,
      body,
      createdAt: new Date().toISOString(),
    });
  });

// ---- Favourites (shown as likes) ----

/** GET /favourites */
export const getFavouriteIds = (userId: number) =>
  request("getFavouriteIds", () =>
    db.favourites.filter((f) => f.userId === userId).map((f) => f.articleId),
  );

/** POST or DELETE /articles/:articleId/favourite */
export const setFavourite = (userId: number, articleId: number, liked: boolean) =>
  request("setFavourite", () => {
    findArticle(articleId);
    db.favourites = db.favourites.filter((f) => f.userId !== userId || f.articleId !== articleId);
    if (liked) db.favourites.push({ userId, articleId });
  });

/** No endpoint yet: like and comment totals per article. */
export const getArticleStats = () =>
  request("getArticleStats", () => {
    const stats: Record<number, { likes: number; comments: number }> = {};
    for (const a of db.articles) stats[a.id] = { likes: 0, comments: 0 };
    for (const f of db.favourites) stats[f.articleId].likes++;
    for (const c of db.comments) stats[c.articleId].comments++;
    return stats;
  });

// ---- Follows (no endpoints yet) ----

export const getFollowedIds = (userId: number) =>
  request("getFollowedIds", () =>
    db.follows.filter((f) => f.followerId === userId).map((f) => f.authorId),
  );

export const getFollowerCount = (authorId: number) =>
  request("getFollowerCount", () => db.follows.filter((f) => f.authorId === authorId).length);

export const setFollow = (followerId: number, authorId: number, following: boolean) =>
  request("setFollow", () => {
    findUser(authorId);
    db.follows = db.follows.filter((f) => f.followerId !== followerId || f.authorId !== authorId);
    if (following) db.follows.push({ followerId, authorId });
  });
