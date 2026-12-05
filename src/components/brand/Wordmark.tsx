import data from "./wordmark-paths.json";

type Part = { d: string; x: number; y: number };
const { tight, main } = data as unknown as { tight: { x: number; y: number; w: number; h: number }; main: { x: number; y: number; parts: Part[] } };

/** The complete Dear Bangali logo: the Bengali wordmark ডিয়ার বাঙালি, outlined from Noto Serif Bengali
 *  (HarfBuzz-shaped, see scripts/build-wordmark.mjs). Uses currentColor for light/dark contexts. */
export function Wordmark({ className, title = "ডিয়ার বাঙালি — Dear Bangali" }: { className?: string; title?: string }) {
  return (
    <svg className={className} viewBox={`${tight.x} ${tight.y} ${tight.w} ${tight.h}`} role="img" aria-label={title} fill="currentColor">
      <title>{title}</title>
      <g transform={`translate(${main.x} ${main.y}) scale(1 -1)`}>
        {main.parts.map((p, i) => <path key={i} transform={`translate(${p.x} ${p.y})`} d={p.d} />)}
      </g>
    </svg>
  );
}
