"use client";

import { startTransition, useOptimistic } from "react";
import { setLike } from "@/actions/posts";
import { plural } from "@/lib/utils";
import { HeartIcon } from "./ui/icons";
import { useToast } from "./ui/toast";

export function LikeButton({ postId, liked, count }: { postId: number; liked: boolean; count: number }) {
  const toast = useToast();
  const [state, setState] = useOptimistic({ liked, count });

  function toggle() {
    const next = !state.liked;
    startTransition(async () => {
      setState({ liked: next, count: state.count + (next ? 1 : -1) });
      const result = await setLike(postId, next);
      if (result && !result.ok) toast(result.error);
    });
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={state.liked}
      aria-label={`Like this post, ${plural(state.count, "like")}`}
      className={`inline-flex h-9 items-center gap-1.5 text-sm font-medium tabular-nums transition active:scale-90 hover:text-rose-600 dark:hover:text-rose-400 ${state.liked ? "text-rose-600 dark:text-rose-400" : "text-muted"}`}
    >
      <HeartIcon filled={state.liked} />
      {state.count}
    </button>
  );
}
