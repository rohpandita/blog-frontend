import { topicPalette } from "@/lib/palette";

// Shapes that fill a 1x1 tile: quarter circles, half circles, a dot and a diamond.
const tiles = [
  "M0 0H1A1 1 0 0 1 0 1Z",
  "M1 0V1A1 1 0 0 1 0 0Z",
  "M1 1H0A1 1 0 0 1 1 0Z",
  "M0 1V0A1 1 0 0 1 1 1Z",
  "M0 .5A.5 .5 0 0 1 1 .5Z",
  "M0 .5A.5 .5 0 0 0 1 .5Z",
  "M.5 .2A.3 .3 0 1 1 .5 .8A.3 .3 0 1 1 .5 .2Z",
  "M.5 0L1 .5L.5 1L0 .5Z",
];

/** Small seeded generator, so a post always gets the same artwork on server and client. */
function random(seed: number) {
  let t = (seed * 2654435761) >>> 0;
  return () => {
    t = (t + 0x6d2b79f5) >>> 0;
    let r = Math.imul(t ^ (t >>> 15), 1 | t);
    r = (r + Math.imul(r ^ (r >>> 7), 61 | r)) ^ r;
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
  };
}

/** Geometric artwork drawn from a seed and coloured by topic. */
export function Cover({
  seed,
  tagId,
  columns = 8,
  rows = 4,
  className = "",
}: {
  seed: number;
  tagId?: number;
  columns?: number;
  rows?: number;
  className?: string;
}) {
  const { ground, shapes } = topicPalette(tagId);
  const next = random(seed);

  return (
    <svg
      aria-hidden
      viewBox={`0 0 ${columns} ${rows}`}
      preserveAspectRatio="xMidYMid slice"
      className={`block ${className}`}
    >
      <rect width={columns} height={rows} className={ground} />
      {Array.from({ length: columns * rows }, (_, i) => {
        const [skip, tile, color] = [next(), next(), next()];
        if (skip < 0.22) return null;
        return (
          <path
            key={i}
            d={tiles[Math.floor(tile * tiles.length)]}
            transform={`translate(${i % columns} ${Math.floor(i / columns)})`}
            className={shapes[Math.floor(color * shapes.length)]}
          />
        );
      })}
    </svg>
  );
}
