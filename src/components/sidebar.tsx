import Link from "next/link";
import { Suspense } from "react";
import { getAuthors, getTags, getViewerContext } from "@/lib/data";
import { authorHref } from "@/lib/utils";
import { FollowButton } from "./follow-button";
import { PeopleSkeleton, TagsSkeleton } from "./skeletons";
import { TopicChip } from "./topic-chip";
import { Avatar } from "./ui/avatar";
import { ErrorBoundary } from "./ui/error-boundary";

export function Sidebar() {
  return (
    <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start">
      <section className="rounded-2xl border border-line bg-surface p-6">
        <h2 className="mb-4 text-lg font-bold">Topics</h2>
        <ErrorBoundary what="topics">
          <Suspense fallback={<TagsSkeleton />}>
            <Topics />
          </Suspense>
        </ErrorBoundary>
      </section>
      <section className="rounded-2xl border border-line bg-surface p-6">
        <h2 className="mb-4 text-lg font-bold">Writers</h2>
        <ErrorBoundary what="writers">
          <Suspense fallback={<PeopleSkeleton />}>
            <Writers />
          </Suspense>
        </ErrorBoundary>
      </section>
    </aside>
  );
}

async function Topics() {
  const tags = await getTags();
  return (
    <ul className="flex flex-wrap gap-2">
      {tags.map((tag) => (
        <li key={tag.id}>
          <TopicChip tag={tag} />
        </li>
      ))}
    </ul>
  );
}

async function Writers() {
  const [{ viewer, followedIds }, authors] = await Promise.all([getViewerContext(), getAuthors()]);
  return (
    <ul className="space-y-5">
      {authors
        .filter((author) => author.id !== viewer?.id)
        .map((author) => (
          <li key={author.id} className="flex items-center gap-3">
            <Avatar name={author.username} />
            <Link href={authorHref(author)} className="min-w-0 flex-1 truncate text-sm font-semibold hover:underline">
              {author.username}
            </Link>
            <FollowButton author={author} following={followedIds.includes(author.id)} />
          </li>
        ))}
    </ul>
  );
}
