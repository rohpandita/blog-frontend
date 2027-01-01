/** One colour family per topic, used by its chip and by the cover art of its posts. */
type Palette = { chip: string; ground: string; shapes: [string, string, string] };

const palettes: Palette[] = [
  {
    chip: "bg-emerald-100 text-emerald-900 hover:bg-emerald-200 dark:bg-emerald-950 dark:text-emerald-200 dark:hover:bg-emerald-900",
    ground: "fill-emerald-900",
    shapes: ["fill-emerald-500", "fill-lime-300", "fill-emerald-700"],
  },
  {
    chip: "bg-rose-100 text-rose-900 hover:bg-rose-200 dark:bg-rose-950 dark:text-rose-200 dark:hover:bg-rose-900",
    ground: "fill-rose-200",
    shapes: ["fill-rose-500", "fill-amber-400", "fill-rose-900"],
  },
  {
    chip: "bg-sky-100 text-sky-900 hover:bg-sky-200 dark:bg-sky-950 dark:text-sky-200 dark:hover:bg-sky-900",
    ground: "fill-sky-950",
    shapes: ["fill-sky-500", "fill-cyan-200", "fill-blue-700"],
  },
  {
    chip: "bg-amber-100 text-amber-900 hover:bg-amber-200 dark:bg-amber-950 dark:text-amber-200 dark:hover:bg-amber-900",
    ground: "fill-amber-300",
    shapes: ["fill-orange-500", "fill-yellow-50", "fill-stone-900"],
  },
  {
    chip: "bg-fuchsia-100 text-fuchsia-900 hover:bg-fuchsia-200 dark:bg-fuchsia-950 dark:text-fuchsia-200 dark:hover:bg-fuchsia-900",
    ground: "fill-fuchsia-950",
    shapes: ["fill-fuchsia-500", "fill-pink-200", "fill-fuchsia-800"],
  },
  {
    chip: "bg-teal-100 text-teal-900 hover:bg-teal-200 dark:bg-teal-950 dark:text-teal-200 dark:hover:bg-teal-900",
    ground: "fill-teal-100",
    shapes: ["fill-teal-600", "fill-orange-400", "fill-teal-900"],
  },
];

export const topicPalette = (tagId = 1) => palettes[Math.abs(tagId - 1) % palettes.length];

const avatarColors = [
  "bg-emerald-200 text-emerald-950",
  "bg-sky-200 text-sky-950",
  "bg-amber-200 text-amber-950",
  "bg-rose-200 text-rose-950",
  "bg-fuchsia-200 text-fuchsia-950",
  "bg-teal-200 text-teal-950",
];

export function avatarColor(name: string) {
  let hash = 0;
  for (const char of name) hash = (hash * 31 + char.codePointAt(0)!) >>> 0;
  return avatarColors[hash % avatarColors.length];
}
