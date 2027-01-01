"use client";

import { useEffect } from "react";
import { button } from "./button";

export function ErrorPage({ error, retry }: { error: unknown; retry: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="mx-auto max-w-xl px-5 py-24">
      <h1 className="text-5xl font-bold tracking-tight">This page didn&apos;t load</h1>
      <p className="mt-3 text-muted">
        Something failed on our side. Trying again usually fixes it.
      </p>
      <button type="button" onClick={() => retry()} className={`${button()} mt-6`}>
        Try again
      </button>
    </main>
  );
}
