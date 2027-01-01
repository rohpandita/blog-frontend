"use client";

import { ErrorPage } from "@/components/ui/error-page";
import "./globals.css";

/** Last resort: replaces the root layout when the layout itself fails. */
export default function GlobalError(props: { error: unknown; retry: () => void }) {
  return (
    <html lang="en">
      <body className="min-h-dvh">
        <ErrorPage {...props} />
      </body>
    </html>
  );
}
