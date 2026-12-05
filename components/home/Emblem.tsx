"use client";

import { useId } from "react";
import { motion, useTransform, type MotionValue } from "framer-motion";
import { arc, arrowGeometry, BADGE, BULL, crescent, DISC, FACE, INK, specular, TARGET, TARGET_RINGS, VIOLET, WHITE } from "@/lib/emblem";

function useMix(m: MotionValue<number>, a: number, b: number) {
  return useTransform(m, (v) => a + (b - a) * v);
}

/**
 * The animated Sociops emblem. One vector that is a plain dartboard at
 * morph = 0 and the Sociops logo at morph = 1, so the board turns into the
 * logo without a cut. The badge is flat purple metal: crisp light and shade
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
  const clip = `badge-${useId().replace(/:/g, "")}`;

  const disc = useMix(morph, DISC.dart, DISC.logo);
  const face = useMix(morph, FACE.dart, FACE.logo);
  const tx = useMix(morph, 0, TARGET.x);
  const ty = useMix(morph, 0, TARGET.y);
  const r0 = useMix(morph, TARGET_RINGS[0][0], TARGET_RINGS[0][2]);
  const w0 = useMix(morph, TARGET_RINGS[0][1], TARGET_RINGS[0][3]);
  const r1 = useMix(morph, TARGET_RINGS[1][0], TARGET_RINGS[1][2]);
  const w1 = useMix(morph, TARGET_RINGS[1][1], TARGET_RINGS[1][3]);
  const bull = useMix(morph, BULL.dart, BULL.logo);
  const bullFill = useTransform(morph, [0.2, 0.8], [VIOLET, INK]);

  // arrow
  const geo = useTransform([morph, quiver], ([m, q]: number[]) => arrowGeometry(m, q));
  const shaft = useTransform(geo, (g) => g.shaft);
  const shaftW = useTransform(geo, (g) => g.shaftWidth);
  const halo = useTransform(geo, (g) => g.halo);
  const haloW = useTransform(geo, (g) => g.haloWidth);
  const fletch = useTransform(geo, (g) => g.fletch);
  const head = useTransform(geo, (g) => g.head);
  const fletchFill = useTransform(morph, [0.3, 0.9], [VIOLET, INK]);
  const headOp = useTransform(morph, [0.5, 0.9], [0, 1]);

  // the badge grows in as the board becomes the logo
  const badge = useTransform(morph, [0.45, 1], [0, 1]);
  const badgeR = useTransform(badge, (b) => BADGE.r * b);
  const badgeGap = useTransform(badge, (b) => (BADGE.r + BADGE.gap) * b);

  // light on the metal
  const shade = useTransform(angle, (a) => crescent(BADGE.r, 8, a, -1));
  const lit = useTransform(angle, (a) => crescent(BADGE.r, 8, a, 1));
  const spec = useTransform(angle, (a) => specular(BADGE.r, a));
  const rimBadge = useTransform(angle, (a) => arc(BADGE.r - 1.5, a, 70));
  const rimDisc = useTransform(angle, (a) => arc(DISC.logo - 4, a, 54));
  const litOp = useTransform([badge, shine], ([m, s]: number[]) => m * (0.12 + s * 0.18));
  const specOp = useTransform([badge, shine], ([m, s]: number[]) => m * (0.45 + s * 0.5));
  const rimBadgeOp = useTransform([badge, shine], ([m, s]: number[]) => m * (0.2 + s * 0.6));
  const rimDiscOp = useTransform([badge, shine], ([m, s]: number[]) => m * s * 0.45);
  const shadeOp = useTransform(badge, (m) => m * 0.32);
  const glintX = useTransform(glint, (g) => g * BADGE.r * 1.7 - 4);
  const glintOp = useTransform(badge, (m) => m * 0.4);

  return (
    <svg viewBox="-100 -100 200 200" className={`overflow-visible ${className}`} role="img" aria-label="Sociops Media">
      <defs>
        <clipPath id={clip}>
          <circle r={BADGE.r} />
        </clipPath>
      </defs>

      {/* body */}
      <motion.circle r={disc} fill={INK} />
      <motion.path d={rimDisc} stroke={WHITE} strokeWidth="2.4" strokeLinecap="round" fill="none" style={{ opacity: rimDiscOp }} />
      <motion.circle r={face} fill={WHITE} />

      {/* target */}
      <motion.circle cx={tx} cy={ty} r={r0} fill="none" stroke={INK} strokeWidth={w0} />
      <motion.circle cx={tx} cy={ty} r={r1} fill="none" stroke={INK} strokeWidth={w1} />
      <motion.circle cx={tx} cy={ty} r={bull} style={{ fill: bullFill }} />

      {/* arrow */}
      <motion.g style={{ opacity: arrow }}>
        <motion.path d={halo} stroke={WHITE} strokeWidth={haloW} fill="none" />
        <motion.path d={shaft} stroke={INK} strokeWidth={shaftW} strokeLinecap="round" fill="none" />
        <motion.path d={head} fill={INK} style={{ opacity: headOp }} />
        <motion.path d={fletch} style={{ fill: fletchFill }} />
      </motion.g>

      {/* badge: a white gap that cuts the rings, then the metal purple dot */}
      <g transform={`translate(${BADGE.x} ${BADGE.y})`}>
        <motion.circle r={badgeGap} fill={WHITE} />
        <motion.circle r={badgeR} fill={VIOLET} />
        <motion.g clipPath={`url(#${clip})`} style={{ scale: badge }}>
          <motion.path d={shade} fill={INK} style={{ opacity: shadeOp }} />
          <motion.path d={lit} fill={WHITE} style={{ opacity: litOp }} />
          <motion.rect x={glintX} y={-BADGE.r * 1.6} width="7" height={BADGE.r * 3.2} fill={WHITE}
            style={{ rotate: 30, opacity: glintOp }} />
        </motion.g>
        <motion.g style={{ scale: badge }}>
          <motion.path d={spec} fill={WHITE} style={{ opacity: specOp }} />
          <motion.path d={rimBadge} stroke={WHITE} strokeWidth="1.8" strokeLinecap="round" fill="none" style={{ opacity: rimBadgeOp }} />
        </motion.g>
      </g>
    </svg>
  );
}
