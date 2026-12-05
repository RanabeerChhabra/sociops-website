import { arrowGeometry, BULL, INK, ringPath, TARGET, TARGET_RINGS, VIOLET, WHITE } from "@/lib/emblem";

/**
 * Sociops Media logo mark, redrawn as a flat vector from the original:
 * a target with a thin purple arrow in the bullseye from the top right,
 * printed straight onto the background (no badge, no outline). The rings part
 * around the arrow with rounded ends. tone="light" is for dark backgrounds.
 */
const A = arrowGeometry(1);

export function LogoPaths({ tone = "dark" }: { tone?: "dark" | "light" }) {
  const ink = tone === "dark" ? INK : WHITE;
  return (
    <>
      {TARGET_RINGS.map((ring) => {
        const p = ringPath(1, 0, ...ring);
        return <path key={ring[2]} d={p.d} fill="none" stroke={ink} strokeWidth={p.w} strokeLinecap="round" />;
      })}
      <circle cx={TARGET.x} cy={TARGET.y} r={BULL.logo} fill={ink} />
      <path d={A.shaft} stroke={VIOLET} strokeWidth={A.shaftWidth} strokeLinecap="round" fill="none" />
      <path d={A.head} fill={VIOLET} />
      <path d={A.fletch} fill={VIOLET} />
    </>
  );
}

export default function LogoMark({ className = "", title = "Sociops Media", tone = "dark" }: {
  className?: string; title?: string; tone?: "dark" | "light";
}) {
  return (
    <svg viewBox="-100 -100 200 200" className={className} role="img" aria-label={title}>
      <LogoPaths tone={tone} />
    </svg>
  );
}
