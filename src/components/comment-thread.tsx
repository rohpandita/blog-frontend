"use client";

import Link from "next/link";
import { startTransition, useOptimistic, useState, type SubmitEvent } from "react";
import { addComment } from "@/actions/posts";
import type { CommentView, Profile } from "@/lib/types";
import { authorHref, formatDate } from "@/lib/utils";
import { Avatar } from "./ui/avatar";
import { button, field } from "./ui/button";
import { useToast } from "./ui/toast";

type Item = CommentView & { sending?: boolean };

export function CommentThread({
  postId,
  comments,
  viewer,
  loginHref,
}: {
  postId: number;
  comments: CommentView[];
  viewer: Profile | null;
  loginHref: string;
}) {
  const toast = useToast();
  const [draft, setDraft] = useState("");
  const [items, addItem] = useOptimistic<Item[], Item>(comments, (list, item) => [item, ...list]);

  function submit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    const body = draft.trim();
    if (!body || !viewer) return;
    setDraft("");
    startTransition(async () => {
      const now = new Date();
      addItem({ id: -now.getTime(), body, author: viewer, createdAt: now.toISOString(), sending: true });
      const result = await addComment(postId, body);
      if (result && !result.ok) {
        toast(result.error);
        setDraft((current) => current || body); // give the text back
      }
    });
  }

  return (
    <>
      {viewer ? (
        <form onSubmit={submit}>
          <label htmlFor="comment" className="sr-only">
            Your comment
          </label>
          <textarea
            id="comment"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            rows={3}
            maxLength={5000}
            required
            placeholder="Add a comment"
            className={`${field} resize-y`}
          />
          <div className="mt-3 flex justify-end">
            <button type="submit" disabled={!draft.trim()} className={button()}>
              Post comment
            </button>
          </div>
        </form>
      ) : (
        <p className="rounded-2xl border border-line bg-surface p-5 text-muted">
          <Link href={loginHref} className="font-semibold text-accent hover:underline">
            Sign in
          </Link>{" "}
          to join the conversation.
        </p>
      )}

      {items.length === 0 ? (
        <p className="mt-8 text-muted">No comments yet.</p>
      ) : (
        <ul className="mt-8 space-y-4">
          {items.map((comment) => (
            <li key={comment.id} className={`rounded-2xl border border-line bg-surface p-5 transition-opacity ${comment.sending ? "opacity-60" : ""}`}>
              <div className="flex items-center gap-3 text-sm">
                <Avatar name={comment.author.username} />
                <Link href={authorHref(comment.author)} className="font-semibold hover:underline">
                  {comment.author.username}
                </Link>
                <span className="text-muted">
                  {comment.sending ? "Posting…" : formatDate(comment.createdAt)}
                </span>
              </div>
              <p className="mt-1.5 pl-11 leading-relaxed break-words whitespace-pre-line">{comment.body}</p>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
