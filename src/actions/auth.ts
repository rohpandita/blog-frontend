"use server";

import { redirect } from "next/navigation";
import * as api from "@/lib/api";
import { clearSession, startSession } from "@/lib/session";
import { safePath } from "@/lib/utils";

export type LoginState = { error?: string; email?: string };

export async function login(_prev: LoginState, formData: FormData): Promise<LoginState> {
  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");
  if (!email || !password) return { error: "Enter your email and password.", email };

  try {
    const { access_token } = await api.login(email, password);
    await startSession(access_token);
  } catch (error) {
    if (error instanceof api.ApiError && error.status === 401) {
      return { error: "That email and password don't match. Check them and try again.", email };
    }
    return { error: "We couldn't sign you in just now. Try again in a moment.", email };
  }
  redirect(safePath(formData.get("next")));
}

export async function logout() {
  await clearSession();
  redirect("/");
}
