"use client";

import { motion, useTransform, type MotionValue } from "framer-motion";
import { arc, arrowGeometry, BULL, DISC, FACE, INK, TARGET, TARGET_RINGS, VIOLET, WHITE } from "@/lib/emblem";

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
  const face = useMix(morph, FACE.dart, FACE.logo);
  const tx = useMix(morph, 0, TARGET.x);
  const ty = useMix(morph, 0, TARGET.y);
  const r0 = useMix(morph, TARGET_RINGS[0][0], TARGET_RINGS[0][2]);
  const w0 = useMix(morph, TARGET_RINGS[0][1], TARGET_RINGS[0][3]);
  const r1 = useMix(morph, TARGET_RINGS[1][0], TARGET_RINGS[1][2]);
  const w1 = useMix(morph, TARGET_RINGS[1][1], TARGET_RINGS[1][3]);
  const bull = useMix(morph, BULL.dart, BULL.logo);
  const bullFill = useTransform(morph, [0.2, 0.8], [VIOLET, INK]);

  // arrow: black shaft + purple feathers in the board, all purple metal in the logo
  const geo = useTransform([morph, quiver], ([m, q]: number[]) => arrowGeometry(m, q));
  const shaft = useTransform(geo, (g) => g.shaft);
  const shaftW = useTransform(geo, (g) => g.shaftWidth);
  const halo = useTransform(geo, (g) => g.halo);
  const haloW = useTransform(geo, (g) => g.haloWidth);
  const fletch = useTransform(geo, (g) => g.fletch);
  const head = useTransform(geo, (g) => g.head);
  const shaftColor = useTransform(morph, [0.3, 0.9], [INK, VIOLET]);
  const headOp = useTransform(morph, [0.5, 0.9], [0, 1]);
  const metal = useTransform(morph, [0.6, 1], [0, 1]);

  // highlight on the lit side of the shaft
  const hl = useTransform([morph, quiver, angle], ([m, q, a]: number[]) => {
    const g = arrowGeometry(m, q);
    const r = (a * Math.PI) / 180;
    const side = g.nx * Math.cos(r) + g.ny * Math.sin(r) >= 0 ? 1 : -1;
    return g.line(18, g.len - 4, side * g.shaftWidth * 0.24);
  });
  const hlW = useTransform(geo, (g) => g.shaftWidth * 0.26);
  const hlOp = useTransform([metal, shine], ([m, s]: number[]) => m * (0.25 + s * 0.45));
  // glint sliding along the shaft
  const gl = useTransform([morph, quiver, glint], ([m, q, v]: number[]) => {
    const g = arrowGeometry(m, q);
    const t = (v + 1.4) / 2.8;
    const at = 14 + t * (g.len - 14);
    return g.line(Math.max(at - 7, 14), Math.min(at + 7, g.len), 0);
  });
  const glOp = useTransform([metal, glint], ([m, v]: number[]) => (Math.abs(v) < 1.15 ? m * 0.75 : 0));
  const rimDisc = useTransform(angle, (a) => arc(DISC.logo - 4, a, 54));
  const rimDiscOp = useTransform([metal, shine], ([m, s]: number[]) => m * s * 0.45);

  return (
    <svg viewBox="-100 -100 200 200" className={`overflow-visible ${className}`} role="img" aria-label="Sociops Media">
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
        <motion.path d={shaft} strokeWidth={shaftW} strokeLinecap="round" fill="none" style={{ stroke: shaftColor }} />
        <motion.path d={head} fill={VIOLET} style={{ opacity: headOp }} />
        <motion.path d={fletch} fill={VIOLET} />
        <motion.path d={hl} stroke={WHITE} strokeWidth={hlW} strokeLinecap="round" fill="none" style={{ opacity: hlOp }} />
        <motion.path d={gl} stroke={WHITE} strokeWidth={shaftW} strokeLinecap="round" fill="none" style={{ opacity: glOp }} />
      </motion.g>
    </svg>
  );
}
