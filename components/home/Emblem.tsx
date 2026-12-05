"use client";

import { useId } from "react";
import { motion, useTransform, type MotionValue } from "framer-motion";
import { arc, arrowGeometry, CORE_LOGO, coreR, crescent, INK, plusPath, RINGS, specular, VIOLET, WHITE } from "@/lib/emblem";

function useMix(m: MotionValue<number>, a: number, b: number) {
  return useTransform(m, (v) => a + (b - a) * v);
}

/**
 * The animated Sociops emblem. One vector that is a plain dartboard at
 * morph = 0 and the Sociops logo at morph = 1, so the board turns into the
 * logo without a cut. The purple core is flat metal: crisp light and shade
 * facets that turn to face the light (`angle`, degrees the light comes FROM).
 */
export default function Emblem({
  morph, angle, glint, shine, quiver, arrow, className = "",
}: {
  morph: MotionValue<number>;
  angle: MotionValue<number>;
  glint: MotionValue<number>;
  shine: MotionValue<number>;
  quiver: MotionValue<number>;
  arrow: MotionValue<number>;
  className?: string;
}) {
  const clip = `core-${useId().replace(/:/g, "")}`;
  // rings (hooks called in a fixed order, one per ring)
  const r0 = useMix(morph, RINGS[0][0], RINGS[0][1]);
  const r1 = useMix(morph, RINGS[1][0], RINGS[1][1]);
  const r2 = useMix(morph, RINGS[2][0], RINGS[2][1]);
  const r3 = useMix(morph, RINGS[3][0], RINGS[3][1]);
  const r4 = useMix(morph, RINGS[4][0], RINGS[4][1]);
  const r5 = useMix(morph, RINGS[5][0], RINGS[5][1]);
  const radii = [r0, r1, r2, r3, r4, r5];
  const core = useTransform(morph, coreR);

  // arrow
  const geo = useTransform([morph, quiver], ([m, q]: number[]) => arrowGeometry(m, q));
  const shaft = useTransform(geo, (g) => g.shaft);
  const shaftW = useTransform(geo, (g) => g.shaftWidth);
  const halo = useTransform(geo, (g) => g.halo);
  const haloW = useTransform(geo, (g) => g.haloWidth);
  const fletch = useTransform(geo, (g) => g.fletch);

  // light on the metal
  const metal = useTransform(morph, [0.55, 1], [0, 1]);
  const shade = useTransform(angle, (a) => crescent(CORE_LOGO, 9, a, -1));
  const lit = useTransform(angle, (a) => crescent(CORE_LOGO, 9, a, 1));
  const spec = useTransform(angle, (a) => specular(CORE_LOGO, a));
  const rimCore = useTransform(angle, (a) => arc(CORE_LOGO - 1.6, a, 70));
  const rimDisc = useTransform(angle, (a) => arc(93, a, 54));
  const litOp = useTransform([metal, shine], ([m, s]: number[]) => m * (0.12 + s * 0.18));
  const specOp = useTransform([metal, shine], ([m, s]: number[]) => m * (0.45 + s * 0.5));
  const rimCoreOp = useTransform([metal, shine], ([m, s]: number[]) => m * (0.2 + s * 0.6));
  const rimDiscOp = useTransform([metal, shine], ([m, s]: number[]) => m * s * 0.45);
  const shadeOp = useTransform(metal, (m) => m * 0.32);
  const glintX = useTransform(glint, (g) => g * CORE_LOGO * 1.7 - 4);
  const glintOp = useTransform(metal, (m) => m * 0.4);

  return (
    <svg viewBox="-100 -100 200 200" className={`overflow-visible ${className}`} role="img" aria-label="Sociops Media">
      <defs>
        <clipPath id={clip}>
          <motion.circle r={core} />
        </clipPath>
      </defs>

      {RINGS.map(([key, , c], i) => <motion.circle key={key} r={radii[i]} fill={c} />)}
      <motion.path d={rimDisc} stroke={WHITE} strokeWidth="2.4" strokeLinecap="round" fill="none" style={{ opacity: rimDiscOp }} />

      <motion.g style={{ opacity: arrow }}>
        <motion.path d={halo} stroke={WHITE} strokeWidth={haloW} fill="none" />
        <motion.path d={shaft} stroke={INK} strokeWidth={shaftW} strokeLinecap="round" fill="none" />
        <motion.path d={fletch} fill={VIOLET} />
      </motion.g>

      {/* metal core */}
      <motion.circle r={core} fill={VIOLET} />
      <g clipPath={`url(#${clip})`}>
        <motion.path d={shade} fill={INK} style={{ opacity: shadeOp }} />
        <motion.path d={lit} fill={WHITE} style={{ opacity: litOp }} />
        <motion.rect x={glintX} y={-CORE_LOGO * 1.6} width="8" height={CORE_LOGO * 3.2} fill={WHITE}
          style={{ rotate: 30, opacity: glintOp }} />
      </g>
      <motion.path d={spec} fill={WHITE} style={{ opacity: specOp }} />
      <motion.path d={rimCore} stroke={WHITE} strokeWidth="1.8" strokeLinecap="round" fill="none" style={{ opacity: rimCoreOp }} />
      <motion.path d={plusPath(13)} stroke={WHITE} strokeWidth="7.5" strokeLinecap="round" style={{ opacity: metal, scale: metal }} />
    </svg>
  );
}
