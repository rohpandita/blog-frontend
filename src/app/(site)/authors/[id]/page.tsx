import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { Cover } from "@/components/cover";
import { FollowButton } from "@/components/follow-button";
import { PostList } from "@/components/post-card";
import { AuthorSkeleton, PostListSkeleton } from "@/components/skeletons";
import { Avatar } from "@/components/ui/avatar";
import { ErrorBoundary } from "@/components/ui/error-boundary";
import { getAuthor, getFollowerCount, getPosts, getViewerContext } from "@/lib/data";
import { parseId, plural } from "@/lib/utils";

type Props = PageProps<"/authors/[id]">;

async function loadAuthor(params: Props["params"]) {
  const id = parseId((await params).id);
  return id ? getAuthor(id) : null;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const author = await loadAuthor(params);
  return { title: author?.username ?? "Writer not found" };
}

export default function AuthorPage({ params }: Props) {
  return (
    <main className="mx-auto max-w-4xl px-5 py-12">
      <Suspense fallback={<AuthorSkeleton />}>
        <AuthorHeader params={params} />
      </Suspense>
      <h2 className="mt-12 text-2xl font-bold">Posts</h2>
      <ErrorBoundary what="these posts">
        <Suspense fallback={<PostListSkeleton count={2} />}>
          <AuthorPosts params={params} />
        </Suspense>
      </ErrorBoundary>
    </main>
  );
}

async function AuthorHeader({ params }: Pick<Props, "params">) {
  const author = await loadAuthor(params);
  if (!author) notFound();
  const [followers, { viewer, followedIds }] = await Promise.all([
    getFollowerCount(author.id),
    getViewerContext(),
  ]);

  return (
    <header className="motion-safe:animate-rise">
      <Cover seed={author.id + 40} tagId={author.id} columns={14} rows={4} className="h-40 w-full rounded-3xl sm:h-52" />
      <div className="relative -mt-12 px-2 sm:px-6">
        <div className="flex items-end justify-between gap-4">
          <Avatar name={author.username} size="lg" />
          {viewer?.id !== author.id && (
            <FollowButton author={author} following={followedIds.includes(author.id)} />
          )}
        </div>
        <h1 className="mt-4 text-4xl font-extrabold tracking-tight break-words">{author.username}</h1>
        <p className="mt-1 text-muted">{plural(followers, "follower")}</p>
        {author.bio && <p className="mt-4 max-w-2xl text-lg leading-relaxed">{author.bio}</p>}
      </div>
    </header>
  );
}

async function AuthorPosts({ params }: Pick<Props, "params">) {
  const id = parseId((await params).id);
  const [context, posts] = await Promise.all([getViewerContext(), getPosts()]);
  return (
    <PostList
      posts={posts.filter((post) => post.author.id === id)}
      context={context}
      empty="No posts yet."
    />
  );
}
