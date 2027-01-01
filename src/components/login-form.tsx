"use client";

import { useActionState, useRef } from "react";
import { login, type LoginState } from "@/actions/auth";
import { button, field } from "./ui/button";

export function LoginForm({
  next,
  demo,
}: {
  next: string;
  demo: { email: string; password: string };
}) {
  const [state, action, pending] = useActionState<LoginState, FormData>(login, {});
  const email = useRef<HTMLInputElement>(null);
  const password = useRef<HTMLInputElement>(null);

  function fillDemo() {
    if (email.current) email.current.value = demo.email;
    if (password.current) password.current.value = demo.password;
  }

  return (
    <form action={action} className="space-y-5">
      <input type="hidden" name="next" value={next} />
      <div>
        <label htmlFor="email" className="mb-2 block font-semibold">
          Email
        </label>
        <input
          ref={email}
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          required
          defaultValue={state.email}
          className={field}
        />
      </div>
      <div>
        <label htmlFor="password" className="mb-2 block font-semibold">
          Password
        </label>
        <input
          ref={password}
          id="password"
          name="password"
          type="password"
          autoComplete="current-password"
          required
          className={field}
        />
      </div>
      {state.error && (
        <p role="alert" className="text-sm font-medium text-danger">
          {state.error}
        </p>
      )}
      <button type="submit" disabled={pending} className={`${button()} w-full`}>
        {pending ? "Signing in…" : "Sign in"}
      </button>
      <p className="text-sm text-muted">
        No backend connected yet.{" "}
        <button type="button" onClick={fillDemo} className="font-semibold text-accent hover:underline">
          Fill in the demo account
        </button>
      </p>
    </form>
  );
}
