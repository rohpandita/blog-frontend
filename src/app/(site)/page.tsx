import Link from "next/link";
import { Suspense } from "react";
import { PostList } from "@/components/post-card";
import { Sidebar } from "@/components/sidebar";
import { FeedSkeleton, PostListSkeleton } from "@/components/skeletons";
import { ErrorBoundary } from "@/components/ui/error-boundary";
import { getPosts, getTags, getViewerContext } from "@/lib/data";

type SearchParams = PageProps<"/">["searchParams"];
type Filter = { following: boolean; tagId: number | null };

export default function FeedPage({ searchParams }: PageProps<"/">) {
  return (
    <div className="mx-auto grid max-w-6xl gap-10 px-5 py-10 lg:grid-cols-[minmax(0,1fr)_18rem]">
      <main className="min-w-0">
        <h1 className="text-5xl font-extrabold tracking-tight sm:text-6xl">All posts</h1>
        <p className="mt-3 mb-8 text-lg text-muted">Notes on building software, designing it and writing about it.</p>
        <ErrorBoundary what="posts">
          <Suspense fallback={<FeedSkeleton />}>
            <Feed searchParams={searchParams} />
          </Suspense>
        </ErrorBoundary>
      </main>
      <Sidebar />
    </div>
  );
}

async function Feed({ searchParams }: { searchParams: SearchParams }) {
  const { feed, tag } = await searchParams;
  const filter: Filter = {
    following: feed === "following",
    tagId: typeof tag === "string" && /^\d+$/.test(tag) ? Number(tag) : null,
  };
  const activeTag = filter.tagId && (await getTags()).find((t) => t.id === filter.tagId);

  return (
    <>
      <nav aria-label="Filter posts" className="flex flex-wrap gap-2">
        <Tab href="/" active={!filter.following && !filter.tagId}>
          Latest
        </Tab>
        <Tab href="/?feed=following" active={filter.following}>
          Following
        </Tab>
        {activeTag && (
          <Tab href={`/?tag=${activeTag.id}`} active>
            {activeTag.name}
          </Tab>
        )}
      </nav>
      {/* The key makes a filter change show the skeleton instead of the previous list. */}
      <Suspense key={`${filter.following}-${filter.tagId}`} fallback={<PostListSkeleton featured count={5} />}>
        <FilteredPosts {...filter} />
      </Suspense>
    </>
  );
}

function Tab({ href, active, children }: { href: string; active: boolean; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={`flex h-10 items-center rounded-full px-4 text-sm font-semibold transition-colors ${active ? "bg-ink text-paper" : "text-muted hover:bg-line hover:text-ink"}`}
    >
      {children}
    </Link>
  );
}

async function FilteredPosts({ following, tagId }: Filter) {
  const [context, posts] = await Promise.all([getViewerContext(), getPosts()]);
  const visible = posts.filter(
    (post) =>
      (!following || context.followedIds.includes(post.author.id)) &&
      (!tagId || post.tags.some((t) => t.id === tagId)),
  );

  const empty = following
    ? context.viewer
      ? "Nothing here yet. Follow a writer to see their posts."
      : "Sign in and follow writers to see their posts here."
    : tagId
      ? "No posts on this topic yet."
      : "No posts yet. Add the first one.";

  return <PostList posts={visible} context={context} empty={empty} featured />;
}
