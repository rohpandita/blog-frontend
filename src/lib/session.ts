import "server-only";
import { cache } from "react";
import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import * as api from "./api";
import type { Profile } from "./types";
import { safePath } from "./utils";

const COOKIE = "session";

/** The signed-in person, or null. Deduplicated per request. */
export const getViewer = cache(async (): Promise<Profile | null> => {
  const token = (await cookies()).get(COOKIE)?.value;
  const user = token ? await api.getSessionUser(token) : null;
  return user && { id: user.id, username: user.username, bio: user.bio };
});

/** For Server Functions: returns the viewer, or sends them to sign in and back again. */
export async function requireViewer(): Promise<Profile> {
  const viewer = await getViewer();
  if (viewer) return viewer;

  const referer = (await headers()).get("referer");
  const from = referer && URL.canParse(referer) ? new URL(referer) : null;
  const next = from ? safePath(from.pathname + from.search) : "/";
  redirect(`/login?next=${encodeURIComponent(next)}`);
}

export async function startSession(token: string) {
  (await cookies()).set(COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  });
}

export async function clearSession() {
  const jar = await cookies();
  const token = jar.get(COOKIE)?.value;
  if (token) await api.endSession(token);
  jar.delete(COOKIE);
}
