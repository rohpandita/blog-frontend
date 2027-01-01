import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import * as api from "./api";
import { getViewer } from "./session";
import type { Article, CommentView, Post, PostSummary, Profile, User } from "./types";

/** Cache tags. Server Functions expire these after a change so the next read is fresh. */
export const tags = {
  posts: "posts",
  comments: (postId: number) => `comments-${postId}`,
  followers: (authorId: number) => `followers-${authorId}`,
  viewer: (userId: number) => `viewer-${userId}`,
};

const toProfile = ({ id, username, bio }: User): Profile => ({ id, username, bio });

const toSummary = (
  { body, author, updatedAt: _updatedAt, ...article }: Article,
  stats?: { likes: number; comments: number },
): PostSummary => ({
  ...article,
  author: toProfile(author),
  likeCount: stats?.likes ?? 0,
  commentCount: stats?.comments ?? 0,
  readingMinutes: Math.max(1, Math.round(body.split(/\s+/).length / 200)),
});

/** Turns a 404 from the API into null, so callers can choose to render notFound(). */
async function orNull<T>(promise: Promise<T>): Promise<T | null> {
  try {
    return await promise;
  } catch (error) {
    if (error instanceof api.ApiError && error.status === 404) return null;
    throw error;
  }
}

export async function getPosts(): Promise<PostSummary[]> {
  "use cache";
  cacheLife("minutes");
  cacheTag(tags.posts);
  const [articles, stats] = await Promise.all([api.getArticles(), api.getArticleStats()]);
  return articles.map((a) => toSummary(a, stats[a.id]));
}

export async function getPost(id: number): Promise<Post | null> {
  "use cache";
  cacheLife("minutes");
  cacheTag(tags.posts);
  const [article, stats] = await Promise.all([orNull(api.getArticle(id)), api.getArticleStats()]);
  return article && { ...toSummary(article, stats[id]), body: article.body };
}

export async function getComments(postId: number): Promise<CommentView[]> {
  "use cache";
  cacheLife("minutes");
  cacheTag(tags.comments(postId));
  const comments = await api.getComments(postId);
  return comments.map((c) => ({ ...c, author: toProfile(c.author) }));
}

export async function getTags() {
  "use cache";
  cacheLife("hours");
  return api.getTags();
}

export async function getAuthors(): Promise<Profile[]> {
  "use cache";
  cacheLife("hours");
  return (await api.getUsers()).map(toProfile);
}

export async function getAuthor(id: number): Promise<Profile | null> {
  "use cache";
  cacheLife("hours");
  const user = await orNull(api.getUser(id));
  return user && toProfile(user);
}

export async function getFollowerCount(authorId: number) {
  "use cache";
  cacheLife("minutes");
  cacheTag(tags.followers(authorId));
  return api.getFollowerCount(authorId);
}

// Not exported: the id must come from the session, never from a caller.
async function getRelations(userId: number) {
  "use cache";
  cacheLife("minutes");
  cacheTag(tags.viewer(userId));
  const [likedIds, followedIds] = await Promise.all([
    api.getFavouriteIds(userId),
    api.getFollowedIds(userId),
  ]);
  return { likedIds, followedIds };
}

/** The viewer plus what they've liked and who they follow. */
export async function getViewerContext() {
  const viewer = await getViewer();
  const relations = viewer
    ? await getRelations(viewer.id)
    : { likedIds: [] as number[], followedIds: [] as number[] };
  return { viewer, ...relations };
}

export type ViewerContext = Awaited<ReturnType<typeof getViewerContext>>;
