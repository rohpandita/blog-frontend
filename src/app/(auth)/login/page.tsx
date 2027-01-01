import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import { Suspense } from "react";
import { Cover } from "@/components/cover";
import { LoginForm } from "@/components/login-form";
import { Bone } from "@/components/skeletons";
import { ErrorBoundary } from "@/components/ui/error-boundary";
import { getPosts } from "@/lib/data";
import { DEMO_EMAIL, DEMO_PASSWORD } from "@/lib/mock/seed";
import { getViewer } from "@/lib/session";
import { postHref, safePath, SITE_NAME } from "@/lib/utils";

export const metadata: Metadata = { title: "Sign in" };

type SearchParams = PageProps<"/login">["searchParams"];

export default function LoginPage({ searchParams }: PageProps<"/login">) {
  return (
    <div className="grid min-h-dvh lg:grid-cols-2">
      <main className="flex flex-col px-5 py-8 sm:px-12">
        <Link href="/" className="font-display text-2xl font-extrabold tracking-tight">
          {SITE_NAME}
        </Link>
        <div className="m-auto w-full max-w-sm py-12">
          <h1 className="text-5xl font-extrabold tracking-tight">Sign in</h1>
          <p className="mt-3 mb-8 text-muted">Write posts, leave comments and follow other writers.</p>
          <Suspense fallback={<LoginFormSkeleton />}>
            <Form searchParams={searchParams} />
          </Suspense>
        </div>
      </main>

      <aside className="relative isolate m-3 hidden flex-col justify-end overflow-hidden rounded-3xl p-10 lg:flex">
        <Cover seed={11} tagId={1} columns={6} rows={7} className="absolute inset-0 -z-10 size-full" />
        <div className="rounded-2xl bg-surface p-8 shadow-xl">
          <h2 className="mb-5 font-semibold text-accent">Recently published</h2>
          <ErrorBoundary what="recent posts">
            <Suspense fallback={<RecentSkeleton />}>
              <RecentPosts />
            </Suspense>
          </ErrorBoundary>
        </div>
      </aside>
    </div>
  );
}

async function Form({ searchParams }: { searchParams: SearchParams }) {
  const next = safePath((await searchParams).next);
  if (await getViewer()) redirect(next);
  return <LoginForm next={next} demo={{ email: DEMO_EMAIL, password: DEMO_PASSWORD }} />;
}

async function RecentPosts() {
  await connection();
  const posts = (await getPosts()).slice(0, 3);
  return (
    <ul className="space-y-5">
      {posts.map((post) => (
        <li key={post.id}>
          <Link
            href={postHref(post)}
            className="font-display text-2xl leading-tight font-bold tracking-tight hover:underline"
          >
            {post.title}
          </Link>
          <p className="mt-1 text-sm text-muted">{post.author.username}</p>
        </li>
      ))}
    </ul>
  );
}

const LoginFormSkeleton = () => (
  <div role="status" className="space-y-5">
    <span className="sr-only">Loading sign in form</span>
    {[0, 1].map((i) => (
      <div key={i}>
        <Bone className="h-6 w-20" />
        <Bone className="mt-2 h-[2.875rem] rounded-lg" />
      </div>
    ))}
    <Bone className="h-10 rounded-lg" />
  </div>
);

const RecentSkeleton = () => (
  <div role="status" className="space-y-5">
    <span className="sr-only">Loading recent posts</span>
    {[0, 1, 2].map((i) => (
      <div key={i}>
        <Bone className="h-7 w-4/5" />
        <Bone className="mt-2 h-5 w-32" />
      </div>
    ))}
  </div>
);
