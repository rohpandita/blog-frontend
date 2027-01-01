export const SITE_NAME = "Inkwell";

const dateFormat = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  year: "numeric",
  timeZone: "UTC",
});

export const formatDate = (iso: string) => dateFormat.format(new Date(iso));

export const plural = (n: number, word: string) => `${n} ${word}${n === 1 ? "" : "s"}`;

/** The backend looks articles up by id, so the URL carries both: /posts/12-my-title */
export const postHref = (post: { id: number; slug: string }) => `/posts/${post.id}-${post.slug}`;

export const authorHref = (author: { id: number }) => `/authors/${author.id}`;

/** Reads the leading id from "12" or "12-my-title"; null when there isn't one. */
export function parseId(param: string): number | null {
  const match = /^(\d{1,9})(?:-|$)/.exec(param);
  return match ? Number(match[1]) : null;
}

/** Only allow same-site redirect targets, so ?next= can't send people elsewhere. */
export function safePath(target: unknown): string {
  if (typeof target !== "string") return "/";
  try {
    const url = new URL(target, "http://internal.invalid");
    if (url.origin !== "http://internal.invalid") return "/";
    return url.pathname.startsWith("//") ? "/" : url.pathname + url.search;
  } catch {
    return "/";
  }
}
