const base =
  "inline-flex items-center justify-center gap-2 rounded-full font-semibold whitespace-nowrap transition active:scale-95 disabled:opacity-60";

const variants = {
  primary: "bg-accent text-on-accent shadow-sm hover:bg-accent/90 hover:shadow-md",
  secondary: "border border-line bg-surface text-ink hover:border-accent hover:text-accent",
  danger: "bg-danger text-on-danger hover:bg-danger/90",
};

const sizes = {
  sm: "h-8 px-3 text-sm",
  md: "h-10 px-4 text-sm",
};

/** Class names rather than a component, so links and buttons can share one look. */
export const button = (
  variant: keyof typeof variants = "primary",
  size: keyof typeof sizes = "md",
) => `${base} ${variants[variant]} ${sizes[size]}`;

export const field =
  "w-full rounded-xl border border-line bg-surface px-3.5 py-2.5 text-base text-ink transition-shadow placeholder:text-muted focus-visible:ring-4 focus-visible:ring-accent/15 focus-visible:border-accent focus-visible:outline-1 focus-visible:outline-offset-0 aria-invalid:border-danger";
