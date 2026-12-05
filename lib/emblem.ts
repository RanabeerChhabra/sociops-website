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
/** purple metal facets: the face toward the light and the face away from it */
export const VIOLET_LIT = "#9A73F5";
export const VIOLET_SHADE = "#4A1A9E";

const mix = (a: number, b: number, m: number) => a + (b - a) * m;
const f = (n: number) => n.toFixed(2);

/*
  Logo (m = 1), redrawn from the original Sociops mark: a black target on a
  white face (no outline) with a thin purple arrow in the bullseye from the top
  right. The rings part around the arrow with rounded ends.
  Dartboard (m = 0): concentric rings centred on 0,0 with a purple bullseye.
*/
export const DISC = { dart: 92, logo: 90 }; // black body; in the logo it hides under the face
export const FACE = { dart: 80, logo: 94 };
export const TARGET = { x: -8, y: 8 }; // centre of the logo's target
/** target rings drawn as strokes: [dart r, dart width, logo r, logo width] */
export const TARGET_RINGS: [number, number, number, number][] = [
  [57, 14, 54, 12.5],
  [28.5, 13, 31, 12.5],
];
export const BULL = { dart: 11, logo: 12 };
const GAP = 5.5; // half-width of the clear space either side of the arrow (logo)

const arrowDeg = (m: number, q: number) => mix(90, -45, m) + q; // 90 = from below, -45 = from top right

/** Arrow stuck in the target. Tip is buried at the target centre. q = quiver in degrees. */
export function arrowGeometry(m: number, q = 0) {
  const deg = arrowDeg(m, q);
  const a = (deg * Math.PI) / 180;
  const ux = Math.cos(a), uy = Math.sin(a); // tip → nock
  const nx = -uy, ny = ux;
  const ox = TARGET.x * m, oy = TARGET.y * m;
  const len = mix(185, 88, m);
  const k = mix(1.087, 0.82, m); // fletching length scale
  const ks = mix(0.87, 0.5, m); // fletching width scale
  const P = (along: number, side: number) => `${f(ox + ux * along + nx * side)} ${f(oy + uy * along + ny * side)}`;
  const fl = (back: number, side: number) => P(len - back * k, side * ks);
  return {
    shaft: `M${P(mix(6, 10, m), 0)} L${P(len - 2, 0)}`,
    shaftWidth: mix(3.3, 3.6, m),
    fletch: `M${fl(2, 0)} L${fl(-10, -10)} L${fl(14, -10)} L${fl(26, 0)} L${fl(14, 10)} L${fl(-10, 10)} Z`,
    // arrowhead pointing into the bullseye (only in the logo; in the board it's buried)
    head: `M${P(1, 0)} L${P(15, -5.5)} L${P(12, 0)} L${P(15, 5.5)} Z`,
    /** head and fletching split along the shaft into two facets, for the metal look */
    facets: {
      headA: `M${P(1,0)} L${P(15,-5.5)} L${P(12,0)} Z`, headB: `M${P(1,0)} L${P(12,0)} L${P(15,5.5)} Z`,
      fletchA: `M${fl(2,0)} L${fl(-10,-10)} L${fl(14,-10)} L${fl(26,0)} Z`, fletchB: `M${fl(2,0)} L${fl(26,0)} L${fl(14,10)} L${fl(-10,10)} Z`,
    },
    /** a line along the shaft from `from` to `to`, shifted sideways by `side` */
    line: (from: number, to: number, side: number) => `M${P(from, side)} L${P(to, side)}`,
    nx, ny, len,
  };
}

/**
 * A target ring as an open arc that parts around the arrow, with round ends.
 * At m = 0 it is a closed ring; the opening grows smoothly with m.
 */
export function ringPath(m: number, q: number, rDart: number, wDart: number, rLogo: number, wLogo: number) {
  const r = mix(rDart, rLogo, m), w = mix(wDart, wLogo, m);
  const cx = TARGET.x * m, cy = TARGET.y * m;
  const open = Math.min(Math.max((m - 0.25) / 0.6, 0), 1); // opening eases in during the morph
  const half = open * (GAP + w / 2); // clear space + the round cap
  const d = Math.max(Math.asin(Math.min(half / r, 0.95)), 0.0004);
  const a0 = (arrowDeg(m, q) * Math.PI) / 180;
  const s0 = a0 + d, s1 = a0 + Math.PI * 2 - d;
  return {
    d: `M${f(cx + Math.cos(s0) * r)} ${f(cy + Math.sin(s0) * r)} A${f(r)} ${f(r)} 0 1 1 ${f(cx + Math.cos(s1) * r)} ${f(cy + Math.sin(s1) * r)}`,
    w,
  };
}

/** Which side of the arrow faces a light coming FROM `lightDeg`: -1 = facet A, 1 = facet B. */
export function litSide(m: number, q: number, lightDeg: number) {
  const g = arrowGeometry(m, q);
  const r = (lightDeg * Math.PI) / 180;
  return g.nx * Math.cos(r) + g.ny * Math.sin(r) >= 0 ? 1 : -1;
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
