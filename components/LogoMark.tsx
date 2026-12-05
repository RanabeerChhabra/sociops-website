import { arc, arrowGeometry, BADGE, BULL, crescent, DISC, FACE, INK, specular, TARGET, TARGET_RINGS, VIOLET, WHITE } from "@/lib/emblem";

/**
 * Sociops Media logo mark, redrawn as a flat vector from the original:
 * a black ring, a target with an arrow from the top right, and a round
 * badge at the bottom right, here a metallic purple dot lit from the top left.
 */
const LIGHT = -135;
const A = arrowGeometry(1);

export default function LogoMark({ className = "", title = "Sociops Media" }: { className?: string; title?: string }) {
  return (
    <svg viewBox="-100 -100 200 200" className={className} role="img" aria-label={title}>
      <circle r={DISC.logo} fill={INK} />
      <path d={arc(DISC.logo - 4, LIGHT, 54)} stroke={WHITE} strokeWidth="2.4" strokeLinecap="round" fill="none" opacity="0.35" />
      <circle r={FACE.logo} fill={WHITE} />
      {TARGET_RINGS.map(([, , r, w]) => (
        <circle key={r} cx={TARGET.x} cy={TARGET.y} r={r} fill="none" stroke={INK} strokeWidth={w} />
      ))}
      <circle cx={TARGET.x} cy={TARGET.y} r={BULL.logo} fill={INK} />
      <path d={A.halo} stroke={WHITE} strokeWidth={A.haloWidth} fill="none" />
      <path d={A.shaft} stroke={INK} strokeWidth={A.shaftWidth} strokeLinecap="round" fill="none" />
      <path d={A.head} fill={INK} />
      <path d={A.fletch} fill={INK} />
      <g transform={`translate(${BADGE.x} ${BADGE.y})`}>
        <circle r={BADGE.r + BADGE.gap} fill={WHITE} />
        <circle r={BADGE.r} fill={VIOLET} />
        <path d={crescent(BADGE.r, 8, LIGHT, -1)} fill={INK} opacity="0.32" />
        <path d={crescent(BADGE.r, 8, LIGHT, 1)} fill={WHITE} opacity="0.2" />
        <path d={specular(BADGE.r, LIGHT)} fill={WHITE} opacity="0.8" />
      </g>
    </svg>
  );
}
