import Link from "next/link";
import { topicPalette } from "@/lib/palette";
import type { Tag } from "@/lib/types";

export const TopicChip = ({ tag }: { tag: Tag }) => (
  <Link
    href={`/?tag=${tag.id}`}
    className={`inline-flex h-7 items-center rounded-full px-3 text-xs font-semibold transition-colors ${topicPalette(tag.id).chip}`}
  >
    {tag.name}
  </Link>
);
