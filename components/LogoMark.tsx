import { arc, arrowGeometry, BULL, DISC, FACE, INK, TARGET, TARGET_RINGS, VIOLET, WHITE } from "@/lib/emblem";

/**
 * Sociops Media logo mark, redrawn as a flat vector from the original:
 * a black ring, a black target and a purple arrow in the bullseye from the top right.
 */
const A = arrowGeometry(1);

export function LogoPaths() {
  return (
    <>
      <circle r={DISC.logo} fill={INK} />
      <circle r={FACE.logo} fill={WHITE} />
      {TARGET_RINGS.map(([, , r, w]) => (
        <circle key={r} cx={TARGET.x} cy={TARGET.y} r={r} fill="none" stroke={INK} strokeWidth={w} />
      ))}
      <circle cx={TARGET.x} cy={TARGET.y} r={BULL.logo} fill={INK} />
      <path d={A.halo} stroke={WHITE} strokeWidth={A.haloWidth} fill="none" />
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
      <path d={arc(DISC.logo - 4, -135, 54)} stroke={WHITE} strokeWidth="2.4" strokeLinecap="round" fill="none" opacity="0.35" />
      <path d={A.line(18, A.len - 4, -A.shaftWidth * 0.24)} stroke={WHITE} strokeWidth={A.shaftWidth * 0.26} strokeLinecap="round" opacity="0.5" />
    </svg>
  );
}
