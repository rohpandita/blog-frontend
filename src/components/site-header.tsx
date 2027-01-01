import Link from "next/link";
import { Suspense } from "react";
import { logout } from "@/actions/auth";
import { getViewer } from "@/lib/session";
import { authorHref, SITE_NAME } from "@/lib/utils";
import { Bone } from "./skeletons";
import { Avatar } from "./ui/avatar";
import { button } from "./ui/button";
import { PlusIcon } from "./ui/icons";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-10 border-b border-line bg-paper/80 backdrop-blur-lg">
      <div className="mx-auto flex h-16 max-w-6xl items-center gap-2 px-5 sm:gap-3">
        <Link href="/" className="mr-auto font-display text-xl font-extrabold sm:text-2xl tracking-tight transition-colors hover:text-accent">
          {SITE_NAME}
        </Link>
        <Link href="/posts/new" className={button()}>
          <PlusIcon />
          Add post
        </Link>
        <Suspense fallback={<Bone className="h-10 w-24 rounded-full" />}>
          <Account />
        </Suspense>
      </div>
    </header>
  );
}

async function Account() {
  const viewer = await getViewer();
  if (!viewer) {
    return (
      <Link href="/login" className={button("secondary")}>
        Sign in
      </Link>
    );
  }
  return (
    <>
      <Link href={authorHref(viewer)} aria-label="Your profile" className="rounded-full transition hover:scale-105">
        <Avatar name={viewer.username} size="md" />
      </Link>
      <form action={logout}>
        <button type="submit" className="h-10 text-sm font-medium whitespace-nowrap text-muted hover:text-ink">
          Sign out
        </button>
      </form>
    </>
  );
}
