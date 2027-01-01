"use client";

import Link from "next/link";
import { useActionState, useState } from "react";
import { createPost, type PostFormState } from "@/actions/posts";
import type { Tag } from "@/lib/types";
import { button, field } from "./ui/button";

function FieldError({ id, message }: { id: string; message?: string }) {
  return message ? (
    <p id={id} className="mt-1.5 text-sm font-medium text-danger">
      {message}
    </p>
  ) : null;
}

export function PostForm({ tags }: { tags: Tag[] }) {
  const [state, action, pending] = useActionState<PostFormState, FormData>(createPost, {});
  const [selected, setSelected] = useState<number[]>([]);
  const { errors, values } = state;

  const props = (name: "title" | "description" | "body") => ({
    id: name,
    name,
    defaultValue: values?.[name],
    "aria-invalid": errors?.[name] ? true : undefined,
    "aria-describedby": errors?.[name] ? `${name}-error` : undefined,
  });

  return (
    <form action={action} noValidate className="space-y-7">
      <div>
        <label htmlFor="title" className="mb-2 block font-semibold">
          Title
        </label>
        <input {...props("title")} maxLength={150} className={`${field} font-semibold`} />
        <FieldError id="title-error" message={errors?.title} />
      </div>

      <div>
        <label htmlFor="description" className="mb-2 block font-semibold">
          Summary
        </label>
        <textarea
          {...props("description")}
          rows={2}
          placeholder="One or two sentences shown in the post list"
          className={`${field} resize-y`}
        />
        <FieldError id="description-error" message={errors?.description} />
      </div>

      <div>
        <label htmlFor="body" className="mb-2 block font-semibold">
          Post
        </label>
        <textarea {...props("body")} rows={14} className={`${field} resize-y font-serif text-lg leading-relaxed`} />
        <FieldError id="body-error" message={errors?.body} />
        <p className="mt-2 text-sm text-muted">
          Leave a blank line between paragraphs. Start a line with ## for a heading or &gt; for a quote.
        </p>
      </div>

      <fieldset>
        <legend className="mb-2 font-semibold">Topics</legend>
        <div className="flex flex-wrap gap-2">
          {tags.map((tag) => {
            const on = selected.includes(tag.id);
            return (
              <button
                key={tag.id}
                type="button"
                aria-pressed={on}
                onClick={() =>
                  setSelected((ids) => (on ? ids.filter((id) => id !== tag.id) : [...ids, tag.id]))
                }
                className={button(on ? "primary" : "secondary", "sm")}
              >
                {tag.name}
              </button>
            );
          })}
        </div>
        {selected.map((id) => (
          <input key={id} type="hidden" name="tagIds" value={id} />
        ))}
      </fieldset>

      {errors?.form && (
        <p role="alert" className="font-medium text-danger">
          {errors.form}
        </p>
      )}

      <div className="flex items-center gap-3 border-t border-line pt-6">
        <button type="submit" disabled={pending} className={button()}>
          {pending ? "Publishing…" : "Publish post"}
        </button>
        <Link href="/" className={button("secondary")}>
          Cancel
        </Link>
      </div>
    </form>
  );
}
