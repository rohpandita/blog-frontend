import Link from "next/link";
import type { ViewerContext } from "@/lib/data";
import type { PostSummary, Profile } from "@/lib/types";
import { authorHref, formatDate, plural, postHref } from "@/lib/utils";
import { Cover } from "./cover";
import { DeletePostButton } from "./delete-post-button";
import { FollowButton } from "./follow-button";
import { LikeButton } from "./like-button";
import { TopicChip } from "./topic-chip";
import { Avatar } from "./ui/avatar";
import { CommentIcon } from "./ui/icons";

export function Byline({
  author,
  children,
  stacked = false,
}: {
  author: Profile;
  children: React.ReactNode;
  stacked?: boolean;
}) {
  return (
    <div className="flex min-w-0 items-center gap-3 text-sm">
      <Avatar name={author.username} />
      <div className={`min-w-0 ${stacked ? "" : "sm:flex sm:gap-2"}`}>
        <Link href={authorHref(author)} className="block truncate font-semibold hover:underline">
          {author.username}
        </Link>
        <span className={`text-muted ${stacked ? "text-xs" : ""}`}>{children}</span>
      </div>
    </div>
  );
}

export function PostActions({
  post,
  liked,
  commentsHref,
  goHomeOnDelete,
}: {
  post: PostSummary;
  liked: boolean;
  commentsHref: string;
  goHomeOnDelete?: boolean;
}) {
  return (
    <div className="flex items-center gap-5">
      <LikeButton postId={post.id} liked={liked} count={post.likeCount} />
      <Link
        href={commentsHref}
        aria-label={plural(post.commentCount, "comment")}
        className="inline-flex h-9 items-center gap-1.5 text-sm font-medium text-muted tabular-nums transition-colors hover:text-accent"
      >
        <CommentIcon />
        {post.commentCount}
      </Link>
      <span className="ml-auto">
        <DeletePostButton postId={post.id} title={post.title} goHome={goHomeOnDelete} />
      </span>
    </div>
  );
}

export function PostCard({
  post,
  context,
  index = 0,
  lead = false,
}: {
  post: PostSummary;
  context: ViewerContext;
  index?: number;
  lead?: boolean;
}) {
  const { viewer, likedIds, followedIds } = context;
  const href = postHref(post);

  return (
    <article
      style={{ animationDelay: `${Math.min(index, 6) * 60}ms` }}
      className={`group relative isolate flex flex-col overflow-hidden rounded-2xl border border-line bg-surface transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-accent/10 motion-safe:animate-rise motion-reduce:hover:translate-y-0 ${lead ? "sm:col-span-2" : ""}`}
    >
      <div className="overflow-hidden">
        <Cover
          seed={post.id}
          tagId={post.tags.at(-1)?.id}
          columns={lead ? 12 : 8}
          className={`w-full transition-transform duration-500 group-hover:scale-105 motion-reduce:group-hover:scale-100 ${lead ? "h-48 sm:h-64" : "h-40"}`}
        />
      </div>

      <div className={`flex flex-1 flex-col p-5 ${lead ? "sm:p-7" : ""}`}>
        {post.tags.length > 0 && (
          <ul className="relative z-10 mb-4 flex flex-wrap gap-2 self-start">
            {post.tags.map((tag) => (
              <li key={tag.id}>
                <TopicChip tag={tag} />
              </li>
            ))}
          </ul>
        )}

        <h2
          className={`leading-tight font-bold tracking-tight text-balance break-words ${lead ? "text-3xl sm:text-4xl" : "text-xl"}`}
        >
          {/* The link's ::after covers the card. prefetch fetches the cached article early. */}
          <Link
            href={href}
            prefetch
            className="transition-colors group-hover:text-accent after:absolute after:inset-0"
          >
            {post.title}
          </Link>
        </h2>
        <p className={`mt-2.5 mb-5 leading-relaxed break-words text-muted ${lead ? "text-lg" : "line-clamp-3 text-[0.9375rem]"}`}>
          {post.description}
        </p>

        <div className="relative z-10 mt-auto">
          <div className="flex items-center justify-between gap-3">
            <Byline author={post.author} stacked={!lead}>
              {formatDate(post.createdAt)}, {post.readingMinutes} min read
            </Byline>
            {viewer?.id !== post.author.id && (
              <FollowButton author={post.author} following={followedIds.includes(post.author.id)} />
            )}
          </div>
          <div className="mt-4 border-t border-line pt-2">
            <PostActions post={post} liked={likedIds.includes(post.id)} commentsHref={`${href}#comments`} />
          </div>
        </div>
      </div>
    </article>
  );
}

export function PostList({
  posts,
  context,
  empty,
  featured = false,
}: {
  posts: PostSummary[];
  context: ViewerContext;
  empty: string;
  /** Show the first post as a full-width lead story. */
  featured?: boolean;
}) {
  if (posts.length === 0) {
    return (
      <p className="mt-6 rounded-2xl border border-dashed border-line px-6 py-16 text-center text-muted">{empty}</p>
    );
  }
  return (
    <div className="mt-6 grid gap-6 sm:grid-cols-2">
      {posts.map((post, i) => (
        <PostCard key={post.id} post={post} context={context} index={i} lead={featured && i === 0} />
      ))}
    </div>
  );
}
