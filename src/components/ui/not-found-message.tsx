import Link from "next/link";
import { button } from "./button";

export const NotFoundMessage = () => (
  <div className="mx-auto max-w-xl px-5 py-24">
    <h1 className="text-5xl font-bold tracking-tight">We can&apos;t find that page</h1>
    <p className="mt-3 text-muted">It may have been deleted, or the link might be wrong.</p>
    <Link href="/" className={`${button()} mt-6`}>
      See all posts
    </Link>
  </div>
);
