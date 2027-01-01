import "server-only";
import type { Tag, User } from "../types";
import { seed } from "./seed";

export type ArticleRow = {
  id: number;
  slug: string;
  title: string;
  description: string;
  body: string;
  authorId: number;
  tagIds: number[];
  createdAt: string;
  updatedAt: string;
};
export type CommentRow = {
  id: number;
  articleId: number;
  authorId: number;
  body: string;
  createdAt: string;
};

export type Db = {
  users: (User & { password: string })[];
  tags: Tag[];
  articles: ArticleRow[];
  comments: CommentRow[];
  favourites: { userId: number; articleId: number }[];
  follows: { followerId: number; authorId: number }[];
  sessions: Map<string, number>;
  nextId: number;
};

// Kept on globalThis so the data survives hot reloads. It resets when the server restarts.
const store = globalThis as typeof globalThis & { __blogMockDb?: Db };

export const db: Db = (store.__blogMockDb ??= seed());
