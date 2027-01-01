import { avatarColor } from "@/lib/palette";

const sizes = {
  sm: "size-8 text-xs",
  md: "size-10 text-sm",
  lg: "size-24 text-3xl ring-4 ring-paper",
};

export function Avatar({ name, size = "sm" }: { name: string; size?: keyof typeof sizes }) {
  const initials = name
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word[0])
    .join("")
    .toUpperCase();

  return (
    <span
      aria-hidden
      className={`inline-flex shrink-0 items-center justify-center rounded-full font-bold ${avatarColor(name)} ${sizes[size]}`}
    >
      {initials}
    </span>
  );
}
