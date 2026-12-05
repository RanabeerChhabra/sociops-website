import { arc, arrowGeometry, CORE_LOGO, crescent, INK, plusPath, RINGS, specular, VIOLET, WHITE } from "@/lib/emblem";

/**
 * Sociops Media logo mark, redrawn as a flat vector: a black target with the
 * arrow in the bullseye and a metallic purple "+" core, lit from the top left.
 */
const LIGHT = -135;
const A = arrowGeometry(1);

export default function LogoMark({ className = "", title = "Sociops Media" }: { className?: string; title?: string }) {
  return (
    <svg viewBox="-100 -100 200 200" className={className} role="img" aria-label={title}>
      {RINGS.map(([, r, c]) => <circle key={r} r={r} fill={c} />)}
      <path d={arc(93, LIGHT, 54)} stroke={WHITE} strokeWidth="2.4" strokeLinecap="round" fill="none" opacity="0.35" />
      <path d={A.halo} stroke={WHITE} strokeWidth={A.haloWidth} fill="none" />
      <path d={A.shaft} stroke={INK} strokeWidth={A.shaftWidth} strokeLinecap="round" fill="none" />
      <path d={A.fletch} fill={VIOLET} />
      <circle r={CORE_LOGO} fill={VIOLET} />
      <path d={crescent(CORE_LOGO, 9, LIGHT, -1)} fill={INK} opacity="0.32" />
      <path d={crescent(CORE_LOGO, 9, LIGHT, 1)} fill={WHITE} opacity="0.2" />
      <path d={specular(CORE_LOGO, LIGHT)} fill={WHITE} opacity="0.8" />
      <path d={plusPath(13)} stroke={WHITE} strokeWidth="7.5" strokeLinecap="round" />
    </svg>
  );
}
