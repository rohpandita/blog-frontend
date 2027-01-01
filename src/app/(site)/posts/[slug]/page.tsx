import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { CommentThread } from "@/components/comment-thread";
import { Cover } from "@/components/cover";
import { FollowButton } from "@/components/follow-button";
import { PostBody } from "@/components/post-body";
import { Byline, PostActions } from "@/components/post-card";
import { Bone, CommentsSkeleton, PostActionsSkeleton, PostSkeleton } from "@/components/skeletons";
import { TopicChip } from "@/components/topic-chip";
import { ErrorBoundary } from "@/components/ui/error-boundary";
import { ArrowLeftIcon } from "@/components/ui/icons";
import { getComments, getPost, getViewerContext } from "@/lib/data";
import { getViewer } from "@/lib/session";
import type { Post, Profile } from "@/lib/types";
import { formatDate, parseId, postHref } from "@/lib/utils";

type Props = PageProps<"/posts/[slug]">;

async function loadPost(params: Props["params"]) {
  const id = parseId((await params).slug);
  return id ? getPost(id) : null;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = await loadPost(params);
  return post ? { title: post.title, description: post.description } : { title: "Post not found" };
}

export default function PostPage({ params }: Props) {
  return (
    <main className="mx-auto max-w-[44rem] px-5 py-10">
      <Link href="/" className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-muted hover:text-ink">
        <ArrowLeftIcon />
        All posts
      </Link>
      <Suspense fallback={<PostSkeleton />}>
        <PostView params={params} />
      </Suspense>
    </main>
  );
}

/** The post itself is cached and shared. Anything about the viewer streams in separately. */
async function PostView({ params }: Pick<Props, "params">) {
  const post = await loadPost(params);
  if (!post) notFound();

  return (
    <>
      <article className="motion-safe:animate-rise">
        <Cover
          seed={post.id}
          tagId={post.tags.at(-1)?.id}
          columns={12}
          rows={5}
          className="mb-8 h-48 w-full rounded-3xl sm:h-72"
        />
        {post.tags.length > 0 && (
          <ul className="mb-5 flex flex-wrap gap-2">
            {post.tags.map((tag) => (
              <li key={tag.id}>
                <TopicChip tag={tag} />
              </li>
            ))}
          </ul>
        )}
        <h1 className="text-4xl leading-[1.1] font-extrabold tracking-tight text-balance break-words sm:text-5xl">
          {post.title}
        </h1>
        <p className="mt-5 text-xl leading-relaxed break-words text-muted">{post.description}</p>

        <div className="mt-8 flex items-center justify-between gap-4 border-y border-line py-4">
          <Byline author={post.author}>
            {formatDate(post.createdAt)}, {post.readingMinutes} min read
          </Byline>
          <Suspense fallback={<Bone className="h-8 w-20 rounded-full" />}>
            <AuthorFollow author={post.author} />
          </Suspense>
        </div>

        <div className="mt-10">
          <PostBody text={post.body} />
        </div>
      </article>

      <div className="mt-12 border-y border-line py-3">
        <Suspense fallback={<PostActionsSkeleton />}>
          <ViewerActions post={post} />
        </Suspense>
      </div>

      <section id="comments" className="mt-12 scroll-mt-24">
        <h2 className="mb-5 text-2xl font-bold tracking-tight">Comments</h2>
        <ErrorBoundary what="the comments">
          <Suspense fallback={<CommentsSkeleton />}>
            <Comments post={post} />
          </Suspense>
        </ErrorBoundary>
      </section>
    </>
  );
}

async function AuthorFollow({ author }: { author: Profile }) {
  const { viewer, followedIds } = await getViewerContext();
  if (viewer?.id === author.id) return null;
  return <FollowButton author={author} following={followedIds.includes(author.id)} />;
}

async function ViewerActions({ post }: { post: Post }) {
  const { likedIds } = await getViewerContext();
  return (
    <PostActions post={post} liked={likedIds.includes(post.id)} commentsHref="#comments" goHomeOnDelete />
  );
}

async function Comments({ post }: { post: Post }) {
  const [viewer, comments] = await Promise.all([getViewer(), getComments(post.id)]);
  return (
    <CommentThread
      postId={post.id}
      comments={comments}
      viewer={viewer}
      loginHref={`/login?next=${encodeURIComponent(postHref(post))}`}
    />
  );
}
