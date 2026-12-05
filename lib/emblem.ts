/*
  Geometry for the Sociops emblem, shared by the static logo (nav, footer)
  and the animated intro, where the dartboard morphs into the logo.

  Coordinates: viewBox -100 -100 200 200, centre at 0,0.
  `m` is the morph: 0 = plain dartboard, 1 = Sociops logo.
  Everything is drawn in flat colour: no gradients, no blur.
*/

export const INK = "#0B0B0F";
export const WHITE = "#FFFFFF";
export const VIOLET = "#6A2FD8";

const mix = (a: number, b: number, m: number) => a + (b - a) * m;
const f = (n: number) => n.toFixed(2);

/** Rings, outermost first: [dartboard radius, logo radius, colour] */
export const RINGS: [number, number, string][] = [
  [92, 96, INK],
  [80, 82, WHITE],
  [64, 64, INK],
  [50, 54, WHITE],
  [35, 44, INK],
  [22, 36, WHITE],
];
export const CORE_DART = 11;
export const CORE_LOGO = 30;
export const coreR = (m: number) => mix(CORE_DART, CORE_LOGO, m);

/** Arrow stuck in the centre. Tip is buried at 0,0. q = quiver in degrees. */
export function arrowGeometry(m: number, q = 0) {
  const deg = mix(90, -45, m) + q; // 90 = coming from below, -45 = logo (from top right)
  const a = (deg * Math.PI) / 180;
  const ux = Math.cos(a), uy = Math.sin(a); // tip → nock
  const nx = -uy, ny = ux;
  const len = mix(185, 86, m);
  const k = mix(1.087, 0.8, m); // fletching scale
  const P = (along: number, side: number) => `${f(ux * along + nx * side)} ${f(uy * along + ny * side)}`;
  // fletching, in arrow-local units measured back from the nock (matches the flying arrow)
  const fl = (back: number, side: number) => P(len - back * k, side * k);
  return {
    shaft: `M${P(6, 0)} L${P(len - 2, 0)}`,
    shaftWidth: mix(4.9, 7.5, m),
    halo: `M${P(CORE_LOGO, 0)} L${P(len + 9 * k, 0)}`,
    haloWidth: mix(0, 17, m),
    fletch: `M${fl(2, 0)} L${fl(-10, -10)} L${fl(14, -10)} L${fl(26, 0)} L${fl(14, 10)} L${fl(-10, 10)} Z`,
  };
}

const sweep = (x1: number, y1: number, vx: number, vy: number, x2: number, y2: number) =>
  (vx - x1) * (y2 - vy) - (vy - y1) * (x2 - vx) > 0 ? 1 : 0;

/**
 * A crescent on a disc of radius R: the part of the disc not covered by the
 * same disc shifted by d. side = 1 faces the light, side = -1 faces away.
 */
export function crescent(R: number, d: number, lightDeg: number, side: 1 | -1) {
  const a = (lightDeg * Math.PI) / 180;
  const lx = Math.cos(a) * side, ly = Math.sin(a) * side;
  const cx = -lx * d, cy = -ly * d;
  const mx = cx / 2, my = cy / 2;
  const h = Math.sqrt(Math.max(R * R - (d / 2) * (d / 2), 0));
  const nx = -ly, ny = lx;
  const p1x = mx + nx * h, p1y = my + ny * h;
  const p2x = mx - nx * h, p2y = my - ny * h;
  const vAx = lx * R, vAy = ly * R; // far edge of the disc
  const vBx = cx + lx * R, vBy = cy + ly * R; // inner edge
  const sA = sweep(p1x, p1y, vAx, vAy, p2x, p2y);
  const sB = sweep(p2x, p2y, vBx, vBy, p1x, p1y);
  return `M${f(p1x)} ${f(p1y)} A${f(R)} ${f(R)} 0 1 ${sA} ${f(p2x)} ${f(p2y)} A${f(R)} ${f(R)} 0 0 ${sB} ${f(p1x)} ${f(p1y)} Z`;
}

/** An arc of radius r centred on angle `deg`, spanning `span` degrees. */
export function arc(r: number, deg: number, span: number) {
  const a1 = ((deg - span / 2) * Math.PI) / 180;
  const a2 = ((deg + span / 2) * Math.PI) / 180;
  return `M${f(Math.cos(a1) * r)} ${f(Math.sin(a1) * r)} A${f(r)} ${f(r)} 0 ${span > 180 ? 1 : 0} 1 ${f(Math.cos(a2) * r)} ${f(Math.sin(a2) * r)}`;
}

/** A small specular highlight: an ellipse sitting on the lit side, lying along the rim. */
export function specular(R: number, lightDeg: number) {
  const a = (lightDeg * Math.PI) / 180;
  const cx = Math.cos(a) * R * 0.6, cy = Math.sin(a) * R * 0.6;
  const rx = R * 0.3, ry = R * 0.11;
  const t = a + Math.PI / 2; // tangent
  const x1 = cx + Math.cos(t) * rx, y1 = cy + Math.sin(t) * rx;
  const x2 = cx - Math.cos(t) * rx, y2 = cy - Math.sin(t) * rx;
  const rot = (t * 180) / Math.PI;
  return `M${f(x1)} ${f(y1)} A${f(rx)} ${f(ry)} ${f(rot)} 1 1 ${f(x2)} ${f(y2)} A${f(rx)} ${f(ry)} ${f(rot)} 1 1 ${f(x1)} ${f(y1)} Z`;
}

export const plusPath = (arm: number) => `M0 ${-arm} V${arm} M${-arm} 0 H${arm}`;
