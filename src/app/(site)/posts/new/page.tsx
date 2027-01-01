import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import { PostForm } from "@/components/post-form";
import { FormSkeleton } from "@/components/skeletons";
import { getTags } from "@/lib/data";
import { getViewer } from "@/lib/session";

export const metadata: Metadata = { title: "Add post" };

export default function NewPostPage() {
  return (
    <main className="mx-auto max-w-[44rem] px-5 py-12">
      <h1 className="mb-8 text-5xl font-extrabold tracking-tight">Add a post</h1>
      <Suspense fallback={<FormSkeleton label="editor" />}>
        <Editor />
      </Suspense>
    </main>
  );
}

async function Editor() {
  if (!(await getViewer())) redirect("/login?next=/posts/new");
  return <PostForm tags={await getTags()} />;
}
