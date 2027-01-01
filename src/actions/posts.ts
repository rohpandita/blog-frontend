"use server";

import { updateTag } from "next/cache";
import { redirect } from "next/navigation";
import * as api from "@/lib/api";
import { tags } from "@/lib/data";
import { requireViewer } from "@/lib/session";
import type { ActionResult, Article } from "@/lib/types";
import { postHref } from "@/lib/utils";

// Server Functions are public endpoints, so each one checks the session and its own input.

const isId = (value: unknown): value is number => Number.isSafeInteger(value) && Number(value) > 0;
const INVALID: ActionResult = { ok: false, error: "That request wasn't valid. Reload and try again." };

async function attempt(run: () => Promise<unknown>, fallback: string): Promise<ActionResult> {
  try {
    await run();
    return { ok: true };
  } catch (error) {
    return { ok: false, error: error instanceof api.ApiError ? error.message : fallback };
  }
}

export async function setLike(postId: number, liked: boolean): Promise<ActionResult> {
  const viewer = await requireViewer();
  if (!isId(postId)) return INVALID;
  const result = await attempt(
    () => api.setFavourite(viewer.id, postId, liked === true),
    "Your like wasn't saved. Try again.",
  );
  updateTag(tags.posts);
  updateTag(tags.viewer(viewer.id));
  return result;
}

export async function setFollow(authorId: number, following: boolean): Promise<ActionResult> {
  const viewer = await requireViewer();
  if (!isId(authorId) || authorId === viewer.id) return INVALID;
  const result = await attempt(
    () => api.setFollow(viewer.id, authorId, following === true),
    "That change wasn't saved. Try again.",
  );
  updateTag(tags.followers(authorId));
  updateTag(tags.viewer(viewer.id));
  return result;
}

export async function addComment(postId: number, body: string): Promise<ActionResult> {
  const viewer = await requireViewer();
  if (!isId(postId) || typeof body !== "string") return INVALID;
  const text = body.trim();
  if (!text) return { ok: false, error: "Write something before posting." };
  if (text.length > 5000) return { ok: false, error: "Comments can be up to 5,000 characters." };
  const result = await attempt(
    () => api.createComment(viewer.id, postId, text),
    "Your comment wasn't posted. Try again.",
  );
  updateTag(tags.comments(postId));
  updateTag(tags.posts);
  return result;
}

export async function deletePost(postId: number, goHome: boolean): Promise<ActionResult> {
  await requireViewer();
  if (!isId(postId)) return INVALID;
  // Any signed-in person can delete for now. The backend only lets the author do this.
  const result = await attempt(
    () => api.deleteArticle(postId),
    "The post wasn't deleted. Try again.",
  );
  updateTag(tags.posts);
  if (result.ok && goHome) redirect("/");
  return result;
}

export type PostFormState = {
  errors?: Partial<Record<"title" | "description" | "body" | "form", string>>;
  values?: { title: string; description: string; body: string };
};

export async function createPost(_prev: PostFormState, formData: FormData): Promise<PostFormState> {
  const viewer = await requireViewer();
  const text = (name: string) => String(formData.get(name) ?? "").trim();
  const values = { title: text("title"), description: text("description"), body: text("body") };
  const tagIds = formData.getAll("tagIds").map(Number).filter(isId);

  const errors: PostFormState["errors"] = {};
  if (!values.title) errors.title = "Give your post a title.";
  else if (values.title.length > 150) errors.title = "Keep the title to 150 characters or fewer.";
  if (!values.description) errors.description = "Add a short summary for the post list.";
  if (!values.body) errors.body = "Write the post before publishing.";
  if (Object.keys(errors).length) return { errors, values };

  let article: Article;
  try {
    // The backend rejects an empty tagIds array, so leave it out when nothing is picked.
    article = await api.createArticle(viewer.id, { ...values, ...(tagIds.length && { tagIds }) });
  } catch {
    return { errors: { form: "Your post wasn't published. Try again." }, values };
  }
  updateTag(tags.posts);
  redirect(postHref(article));
}
