import { arrowGeometry, BULL, INK, litSide, ringPath, TARGET, TARGET_RINGS, VIOLET, VIOLET_LIT, VIOLET_SHADE, WHITE } from "@/lib/emblem";

/**
 * Sociops Media logo mark, redrawn as a flat vector from the original:
 * a target with a thin purple-metal arrow in the bullseye from the top right
 * (flat lit and shaded facets),
 * printed straight onto the background (no badge, no outline). The rings part
 * around the arrow with rounded ends. tone="light" is for dark backgrounds.
 */
const A = arrowGeometry(1);
const LIGHT = -125; // light from the top left
const SIDE = litSide(1, 0, LIGHT);
const [FILL_A, FILL_B] = SIDE < 0 ? [VIOLET_LIT, VIOLET_SHADE] : [VIOLET_SHADE, VIOLET_LIT];
const SHINE = A.line(14, A.len - 3, SIDE * A.shaftWidth * 0.25);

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
      <path d={SHINE} stroke={VIOLET_LIT} strokeWidth={A.shaftWidth * 0.5} strokeLinecap="round" fill="none" />
      <path d={A.facets.headA} fill={FILL_A} />
      <path d={A.facets.headB} fill={FILL_B} />
      <path d={A.facets.fletchA} fill={FILL_A} />
      <path d={A.facets.fletchB} fill={FILL_B} />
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
