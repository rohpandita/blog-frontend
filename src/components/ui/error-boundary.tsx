"use client";

import { catchError, type ErrorInfo } from "next/error";
import { button } from "./button";

function Fallback({ what }: { what: string }, { retry }: ErrorInfo) {
  return (
    <div role="alert" className="rounded-2xl border border-line bg-surface p-5">
      <p className="font-semibold">We couldn&apos;t load {what}.</p>
      <p className="mt-1 text-sm text-muted">The rest of the page still works.</p>
      <button type="button" onClick={() => retry()} className={`${button("secondary", "sm")} mt-4`}>
        Try again
      </button>
    </div>
  );
}

/** Contains a failure to one section. `what` completes "We couldn't load ___." */
export const ErrorBoundary = catchError(Fallback);
