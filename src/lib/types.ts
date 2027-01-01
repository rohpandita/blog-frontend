/** Shapes returned by the NestJS backend (dates arrive as ISO strings over JSON). */
export type User = {
  id: number;
  username: string;
  email: string;
  bio: string | null;
  image: string | null;
  createdAt: string;
};

export type Tag = { id: number; name: string };

export type Article = {
  id: number;
  slug: string;
  title: string;
  description: string;
  body: string;
  author: User;
  tags: Tag[];
  createdAt: string;
  updatedAt: string;
};

export type Comment = {
  id: number;
  body: string;
  author: User;
  createdAt: string;
};

export type LoginResponse = {
  access_token: string;
  user: Pick<User, "id" | "username" | "email">;
};

/** What the UI is allowed to see about a person: no email. */
export type Profile = Pick<User, "id" | "username" | "bio">;

export type PostSummary = Omit<Article, "author" | "body" | "updatedAt"> & {
  author: Profile;
  likeCount: number;
  commentCount: number;
  readingMinutes: number;
};

export type Post = PostSummary & { body: string };

export type CommentView = Omit<Comment, "author"> & { author: Profile };

export type ActionResult = { ok: true } | { ok: false; error: string };
