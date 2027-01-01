import type { ReactNode } from "react";

/** Each skeleton copies the spacing of the component it stands in for, so nothing jumps. */
export const Bone = ({ className }: { className: string }) => (
  <span aria-hidden className={`block rounded bg-line bg-linear-to-r from-line via-surface to-line bg-[length:200%_100%] motion-safe:animate-shimmer ${className}`} />
);

function Loading({ label, children, className }: { label: string; children: ReactNode; className?: string }) {
  return (
    <div role="status" className={className}>
      <span className="sr-only">Loading {label}</span>
      {children}
    </div>
  );
}

const Byline = () => (
  <div className="flex h-8 items-center gap-3">
    <Bone className="size-8 rounded-full" />
    <Bone className="h-4 w-48" />
  </div>
);

export function PostListSkeleton({ count = 4, featured = false }: { count?: number; featured?: boolean }) {
  return (
    <Loading label="posts" className="mt-6 grid gap-6 sm:grid-cols-2">
      {Array.from({ length: count }, (_, i) => {
        const lead = featured && i === 0;
        return (
          <div
            key={i}
            className={`overflow-hidden rounded-2xl border border-line bg-surface ${lead ? "sm:col-span-2" : ""}`}
          >
            <Bone className={`rounded-none ${lead ? "h-48 sm:h-64" : "h-40"}`} />
            <div className={`p-5 ${lead ? "sm:p-7" : ""}`}>
              <Bone className="h-7 w-24 rounded-full" />
              <Bone className={`mt-4 w-4/5 ${lead ? "h-10" : "h-6"}`} />
              <Bone className="mt-4 h-4 w-full" />
              <Bone className="mt-2.5 mb-6 h-4 w-2/3" />
              <Byline />
              <div className="mt-4 flex h-11 items-center gap-5 border-t border-line pt-2">
                <Bone className="h-5 w-10" />
                <Bone className="h-5 w-10" />
              </div>
            </div>
          </div>
        );
      })}
    </Loading>
  );
}

export const FeedSkeleton = () => (
  <>
    <div className="flex h-10 gap-2">
      <Bone className="h-10 w-20 rounded-full" />
      <Bone className="h-10 w-24 rounded-full" />
    </div>
    <PostListSkeleton featured count={5} />
  </>
);

export const PostSkeleton = () => (
  <Loading label="post">
    <Bone className="mb-8 h-48 rounded-3xl sm:h-72" />
    <Bone className="h-10 w-full" />
    <Bone className="mt-3 h-10 w-3/5" />
    <Bone className="mt-6 h-5 w-full" />
    <Bone className="mt-3 h-5 w-4/5" />
    <div className="mt-8 border-y border-line py-4">
      <Byline />
    </div>
    <div className="mt-10 space-y-4">
      {["w-full", "w-11/12", "w-full", "w-3/4", "w-full", "w-5/6"].map((w, i) => (
        <Bone key={i} className={`h-4 ${w}`} />
      ))}
    </div>
  </Loading>
);

export const PostActionsSkeleton = () => (
  <Loading label="actions" className="flex h-9 items-center gap-5">
    <Bone className="h-5 w-12" />
    <Bone className="h-5 w-12" />
  </Loading>
);

export const CommentsSkeleton = () => (
  <Loading label="comments">
    <Bone className="h-28 w-full rounded-xl" />
    {[0, 1].map((i) => (
      <div key={i} className="mt-8">
        <Byline />
        <Bone className="mt-3 ml-11 h-4 w-3/4" />
      </div>
    ))}
  </Loading>
);

export const AuthorSkeleton = () => (
  <Loading label="author">
    <Bone className="h-40 rounded-3xl sm:h-52" />
    <div className="-mt-12 px-6">
      <Bone className="size-24 rounded-full ring-4 ring-paper" />
      <Bone className="mt-4 h-9 w-56" />
      <Bone className="mt-3 h-5 w-28" />
      <Bone className="mt-5 h-5 w-4/5" />
    </div>
  </Loading>
);

export const PeopleSkeleton = () => (
  <Loading label="writers" className="space-y-5">
    {[0, 1, 2].map((i) => (
      <div key={i} className="flex h-10 items-center gap-3">
        <Bone className="size-8 rounded-full" />
        <Bone className="h-4 w-28" />
        <Bone className="ml-auto h-8 w-20 rounded-full" />
      </div>
    ))}
  </Loading>
);

export const TagsSkeleton = () => (
  <Loading label="topics" className="flex flex-wrap gap-2">
    {["w-24", "w-16", "w-24", "w-20", "w-20"].map((w, i) => (
      <Bone key={i} className={`h-7 rounded-full ${w}`} />
    ))}
  </Loading>
);

export const FormSkeleton = ({ label }: { label: string }) => (
  <Loading label={label} className="space-y-6">
    {["h-11", "h-11", "h-72"].map((h, i) => (
      <div key={i}>
        <Bone className="h-4 w-24" />
        <Bone className={`mt-2 w-full rounded-xl ${h}`} />
      </div>
    ))}
  </Loading>
);
