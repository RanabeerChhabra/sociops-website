import { arrowGeometry, BULL, FACE, INK, ringPath, TARGET, TARGET_RINGS, VIOLET, WHITE } from "@/lib/emblem";

/**
 * Sociops Media logo mark, redrawn as a flat vector from the original:
 * a black target on a white face and a thin purple arrow in the bullseye
 * from the top right. The rings part around the arrow with rounded ends.
 */
const A = arrowGeometry(1);

export function LogoPaths() {
  return (
    <>
      <circle r={FACE.logo} fill={WHITE} />
      {TARGET_RINGS.map((ring) => {
        const p = ringPath(1, 0, ...ring);
        return <path key={ring[2]} d={p.d} fill="none" stroke={INK} strokeWidth={p.w} strokeLinecap="round" />;
      })}
      <circle cx={TARGET.x} cy={TARGET.y} r={BULL.logo} fill={INK} />
      <path d={A.shaft} stroke={VIOLET} strokeWidth={A.shaftWidth} strokeLinecap="round" fill="none" />
      <path d={A.head} fill={VIOLET} />
      <path d={A.fletch} fill={VIOLET} />
    </>
  );
}

export default function LogoMark({ className = "", title = "Sociops Media" }: { className?: string; title?: string }) {
  return (
    <svg viewBox="-100 -100 200 200" className={className} role="img" aria-label={title}>
      <LogoPaths />
    </svg>
  );
}
