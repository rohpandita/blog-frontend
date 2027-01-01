/** Plain text with three conventions: blank line = new paragraph, "## " heading, "> " quote. */
export function PostBody({ text }: { text: string }) {
  return (
    <div className="space-y-6 font-serif text-[1.1875rem] leading-[1.75] break-words">
      {text.split(/\r?\n\s*\r?\n/).map((block, i) => {
        if (block.startsWith("## ")) {
          return (
            <h2 key={i} className="pt-4 font-display text-3xl font-bold tracking-tight">
              {block.slice(3)}
            </h2>
          );
        }
        if (block.startsWith("> ")) {
          return (
            <blockquote key={i} className="rounded-2xl bg-accent-soft px-7 py-6 text-2xl leading-snug text-accent italic">
              {block.slice(2)}
            </blockquote>
          );
        }
        return (
          <p key={i} className="whitespace-pre-line">
            {block}
          </p>
        );
      })}
    </div>
  );
}
