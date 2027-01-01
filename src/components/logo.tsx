import Link from "next/link";
import { SITE_NAME } from "@/lib/utils";

/** Pen nib mark. Keep in step with src/app/icon.svg, which browsers use for the tab icon. */
const LogoMark = () => (
  <svg viewBox="0 0 32 32" aria-hidden className="size-8 shrink-0 sm:size-9">
    <rect width="32" height="32" rx="8" className="fill-emerald-900" />
    <path d="M11 5h10v3H11z" className="fill-emerald-500" />
    <path
      d="M11 9.5h10c0 3 3 5 3 8 0 4-5 6.5-8 10-3-3.5-8-6-8-10 0-3 3-5 3-8z"
      className="fill-lime-300"
    />
    <path d="M16 17v10.5" strokeWidth={1.75} className="stroke-emerald-900" />
    <circle cx="16" cy="16" r="2.5" className="fill-emerald-900" />
  </svg>
);

export const Logo = ({ className = "" }: { className?: string }) => (
  <Link
    href="/"
    className={`group inline-flex items-center gap-2 font-display text-xl font-extrabold tracking-tight transition-colors hover:text-accent sm:gap-2.5 sm:text-2xl ${className}`}
  >
    <span className="transition-transform duration-300 group-hover:-rotate-12 motion-reduce:transform-none">
      <LogoMark />
    </span>
    {SITE_NAME}
  </Link>
);
