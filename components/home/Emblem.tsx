"use client";

import { motion, useTransform, type MotionValue } from "framer-motion";
import { arrowGeometry, BULL, DISC, FACE, INK, litSide, ringPath, TARGET, TARGET_RINGS, VIOLET, VIOLET_LIT, VIOLET_SHADE, WHITE } from "@/lib/emblem";

function useMix(m: MotionValue<number>, a: number, b: number) {
  return useTransform(m, (v) => a + (b - a) * v);
}

/**
 * The animated Sociops emblem. One vector that is a plain dartboard at
 * morph = 0 and the Sociops logo at morph = 1, so the board turns into the
 * logo without a cut. The arrow is flat purple metal: a crisp highlight runs
 * along the side of the shaft that faces the light (`angle`, degrees the
 * light comes FROM), and a glint slides along it now and then.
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
  const disc = useMix(morph, DISC.dart, DISC.logo);
  const discOp = useTransform(morph, [0.35, 0.8], [1, 0]);
  const face = useMix(morph, FACE.dart, FACE.logo);
  const faceOp = useTransform(morph, [0.55, 1], [1, 0]); // the board's white face dissolves into the page
  const tx = useMix(morph, 0, TARGET.x);
  const ty = useMix(morph, 0, TARGET.y);
  const ring0 = useTransform([morph, quiver], ([m, q]: number[]) => ringPath(m, q, ...TARGET_RINGS[0]));
  const ring1 = useTransform([morph, quiver], ([m, q]: number[]) => ringPath(m, q, ...TARGET_RINGS[1]));
  const d0 = useTransform(ring0, (r) => r.d);
  const w0 = useTransform(ring0, (r) => r.w);
  const d1 = useTransform(ring1, (r) => r.d);
  const w1 = useTransform(ring1, (r) => r.w);
  const bull = useMix(morph, BULL.dart, BULL.logo);
  const bullFill = useTransform(morph, [0.2, 0.8], [VIOLET, INK]);

  // arrow: black shaft + purple feathers in the board, all purple metal in the logo
  const geo = useTransform([morph, quiver], ([m, q]: number[]) => arrowGeometry(m, q));
  const shaft = useTransform(geo, (g) => g.shaft);
  const shaftW = useTransform(geo, (g) => g.shaftWidth);
  const headA = useTransform(geo, (g) => g.facets.headA);
  const headB = useTransform(geo, (g) => g.facets.headB);
  const fletchA = useTransform(geo, (g) => g.facets.fletchA);
  const fletchB = useTransform(geo, (g) => g.facets.fletchB);
  // flat metal facets: the face toward the light is bright, the other dark
  const side = useTransform([morph, quiver, angle], ([m, q, a]: number[]) => litSide(m, q, a));
  const fillA = useTransform(side, (v) => (v < 0 ? VIOLET_LIT : VIOLET_SHADE));
  const fillB = useTransform(side, (v) => (v < 0 ? VIOLET_SHADE : VIOLET_LIT));
  const shaftColor = useTransform(morph, [0.3, 0.9], [INK, VIOLET]);
  const headOp = useTransform(morph, [0.5, 0.9], [0, 1]);
  const metal = useTransform(morph, [0.6, 1], [0, 1]);

  // highlight on the lit side of the shaft
  const hl = useTransform([morph, quiver, angle], ([m, q, a]: number[]) => {
    const g = arrowGeometry(m, q);
    const r = (a * Math.PI) / 180;
    const side = g.nx * Math.cos(r) + g.ny * Math.sin(r) >= 0 ? 1 : -1;
    return g.line(14, g.len - 3, side * g.shaftWidth * 0.25);
  });
  const hlW = useTransform(geo, (g) => g.shaftWidth * 0.5);
  const hlOp = useTransform([metal, shine], ([m, s]: number[]) => m * (0.75 + s * 0.25));
  // glint sliding along the shaft
  const gl = useTransform([morph, quiver, glint], ([m, q, v]: number[]) => {
    const g = arrowGeometry(m, q);
    const t = (v + 1.4) / 2.8;
    const at = 14 + t * (g.len - 14);
    return g.line(Math.max(at - 9, 3), Math.min(at + 9, g.len), 0);
  });
  const glOp = useTransform([metal, glint], ([m, v]: number[]) => (Math.abs(v) < 1.15 ? m * 0.9 : 0));

  return (
    <svg viewBox="-100 -100 200 200" className={`overflow-visible ${className}`} role="img" aria-label="Sociops Media">
      {/* body */}
      <motion.circle r={disc} fill={INK} style={{ opacity: discOp }} />
      <motion.circle r={face} fill={WHITE} style={{ opacity: faceOp }} />

      {/* target */}
      <motion.path d={d0} fill="none" stroke={INK} strokeWidth={w0} strokeLinecap="round" />
      <motion.path d={d1} fill="none" stroke={INK} strokeWidth={w1} strokeLinecap="round" />
      <motion.circle cx={tx} cy={ty} r={bull} style={{ fill: bullFill }} />

      {/* arrow */}
      <motion.g style={{ opacity: arrow }}>
        <motion.path d={shaft} strokeWidth={shaftW} strokeLinecap="round" fill="none" style={{ stroke: shaftColor }} />
        <motion.path d={hl} stroke={VIOLET_LIT} strokeWidth={hlW} strokeLinecap="round" fill="none" style={{ opacity: hlOp }} />
        <motion.g style={{ opacity: headOp }}>
          <motion.path d={headA} style={{ fill: fillA }} />
          <motion.path d={headB} style={{ fill: fillB }} />
        </motion.g>
        <motion.path d={fletchA} style={{ fill: fillA }} />
        <motion.path d={fletchB} style={{ fill: fillB }} />
        <motion.path d={gl} stroke={WHITE} strokeWidth={shaftW} strokeLinecap="round" fill="none" style={{ opacity: glOp }} />
      </motion.g>
    </svg>
  );
}
