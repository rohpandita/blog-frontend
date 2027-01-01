"use client";

import { useId, useRef, useTransition } from "react";
import { deletePost } from "@/actions/posts";
import { button } from "./ui/button";
import { TrashIcon } from "./ui/icons";
import { useToast } from "./ui/toast";

export function DeletePostButton({
  postId,
  title,
  goHome = false,
}: {
  postId: number;
  title: string;
  goHome?: boolean;
}) {
  const toast = useToast();
  const dialog = useRef<HTMLDialogElement>(null);
  const headingId = useId();
  const [pending, startTransition] = useTransition();

  function confirm() {
    startTransition(async () => {
      const result = await deletePost(postId, goHome);
      if (!result) return; // redirected
      dialog.current?.close();
      toast(result.ok ? "Post deleted" : result.error);
    });
  }

  return (
    <>
      <button
        type="button"
        onClick={() => dialog.current?.showModal()}
        aria-label={`Delete ${title}`}
        className="inline-flex h-9 items-center gap-1.5 text-sm font-medium text-muted transition-colors hover:text-danger"
      >
        <TrashIcon />
        Delete
      </button>

      <dialog
        ref={dialog}
        aria-labelledby={headingId}
        className="m-auto w-[min(26rem,calc(100vw-2.5rem))] rounded-2xl border border-line bg-surface p-6 text-ink shadow-2xl backdrop:bg-black/50 backdrop:backdrop-blur-sm open:animate-rise"
      >
        <h2 id={headingId} className="text-lg font-bold">
          Delete this post?
        </h2>
        <p className="mt-2 text-sm text-muted">
          “{title}” and its comments will be removed. You can&apos;t undo this.
        </p>
        <div className="mt-6 flex justify-end gap-3">
          <button
            type="button"
            disabled={pending}
            onClick={() => dialog.current?.close()}
            className={button("secondary")}
          >
            Keep post
          </button>
          <button type="button" disabled={pending} onClick={confirm} className={button("danger")}>
            {pending ? "Deleting…" : "Delete post"}
          </button>
        </div>
      </dialog>
    </>
  );
}
