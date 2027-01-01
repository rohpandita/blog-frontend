"use client";

import { startTransition, useOptimistic } from "react";
import { setFollow } from "@/actions/posts";
import type { Profile } from "@/lib/types";
import { button } from "./ui/button";
import { useToast } from "./ui/toast";

export function FollowButton({ author, following }: { author: Profile; following: boolean }) {
  const toast = useToast();
  const [optimistic, setOptimistic] = useOptimistic(following);

  function toggle() {
    const next = !optimistic;
    startTransition(async () => {
      setOptimistic(next);
      const result = await setFollow(author.id, next);
      if (result && !result.ok) toast(result.error);
    });
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={optimistic}
      aria-label={`Follow ${author.username}`}
      className={`${button("secondary", "sm")} ${optimistic ? "text-muted" : "text-accent"}`}
    >
      {optimistic ? "Following" : "Follow"}
    </button>
  );
}
