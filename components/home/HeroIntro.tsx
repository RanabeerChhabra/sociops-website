"use client";

import { useCallback, useEffect, useId, useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { animate, motion, useMotionValue, useTransform, type AnimationPlaybackControls, type MotionValue } from "framer-motion";
import { ArrowDown, ArrowRight, RotateCcw } from "lucide-react";
import Emblem from "@/components/home/Emblem";

/*
  Intro sequence
  aim    → a dark room: one dim lamp over the bow and the dartboard. The
           visitor pulls the arrow down and lets go (Space / Enter also shoots)
  fly    → string snaps, arrow flies up into the bullseye
  hit    → impact: the lights come on, board jolts, arrow quivers
  center → bow leaves; the board glides to the middle and morphs into the logo
  logo   → the purple metal catches the light
  burst  → past work flies out from behind the logo
  done   → logo moves up, headline + CTAs appear, navigation fades in
*/

type Phase = "init" | "aim" | "fly" | "hit" | "center" | "logo" | "burst" | "done";
const ORDER: Phase[] = ["init", "aim", "fly", "hit", "center", "logo", "burst", "done"];
const atLeast = (p: Phase, q: Phase) => ORDER.indexOf(p) >= ORDER.indexOf(q);

const ARROW = 170; // arrow length in scene units
const BOARD_R = 92; // dartboard radius in scene units
const NOCK = -12; // string rest position
const MAX_PULL = 92;
const SEEN_KEY = "sociops-intro-seen";

type Card =
  | { kind: "reel"; poster: string; name: string; tag: string }
  | { kind: "web"; name: string; tag: string; domain: string };

const CARDS: Card[] = [
  { kind: "reel", poster: "kaistal", name: "Kaistal Events", tag: "Reels" },
  { kind: "web", name: "Baraati Inc.", tag: "Website · 2× traffic", domain: "baraati-inc.com" },
  { kind: "reel", poster: "mehendi", name: "Wedding Curator", tag: "8,780+ followers" },
  { kind: "reel", poster: "sangeet", name: "Black Rider", tag: "Lead generation" },
  { kind: "web", name: "NRI Advisors", tag: "Corporate website", domain: "thenriadvisors.com" },
  { kind: "reel", poster: "promise", name: "Kaistal Events", tag: "Content" },
  { kind: "reel", poster: "haldi", name: "Shrine Events", tag: "Social media" },
  { kind: "reel", poster: "vows", name: "Riso Events", tag: "Social media" },
];

// final card positions, relative to screen centre (fractions of width / height)
const DESKTOP_SPOTS = [
  { x: -0.4, y: -0.2, r: -7 },
  { x: -0.33, y: 0.13, r: 5 },
  { x: -0.43, y: 0.36, r: -3 },
  { x: 0.41, y: -0.22, r: 7 },
  { x: 0.33, y: 0.11, r: -5 },
  { x: 0.44, y: 0.34, r: 4 },
  { x: -0.22, y: 0.47, r: -10 },
  { x: 0.23, y: 0.48, r: 9 },
];
const MOBILE_SPOTS = [
  { x: -0.38, y: 0.4, r: -14 },
  { x: -0.19, y: 0.37, r: -7 },
  { x: 0, y: 0.355, r: 0 },
  { x: 0.19, y: 0.37, r: 7 },
  { x: 0.38, y: 0.4, r: 14 },
];
const MOBILE_CARDS = [0, 2, 3, 5, 6]; // reels only on phones

function getLayout(W: number, H: number) {
  const mobile = W < 768;
  if (!mobile) {
    const s = Math.min(Math.max(Math.min(W / 1440, H / 860), 0.7), 1.1);
    return {
      W, H, mobile, s, angle: -90,
      bow: { x: W / 2, y: H * 0.8 },
      board: { x: W / 2, y: H * 0.27 },
      center: { x: W / 2, y: H * 0.47 },
      logoBig: 240 * s,
      logoFinal: { x: W / 2, y: Math.max(H * 0.19, 140), d: 108 },
      lamp: { x: W * 0.2, y: H * 0.1 },
    };
  }
  const s = Math.min(W / 430, 1) * 0.78;
  return {
    W, H, mobile, s, angle: -90,
    bow: { x: W / 2, y: H * 0.8 },
    board: { x: W / 2, y: H * 0.3 },
    center: { x: W / 2, y: H * 0.42 },
    logoBig: 180,
    logoFinal: { x: W / 2, y: Math.max(H * 0.15, 112), d: 76 },
    lamp: { x: W * 0.14, y: H * 0.07 },
  };
}

/*
  Light presets. Lights off screen above the page, plus ambient:
    key  (s*): a pair of low spots on the floor at the bottom corners, warm on
               the left and cool on its mirror image on the right, both tilted
               up at the board; sAy2 is where the second one aims
    room (l*): a broad overhead light that fills the whole page
  Positions are px; z is the height above the page. Nothing moves between
  presets: the lights only cross-fade, as real house lights do.
*/
type LightState = {
  amb: number;
  kd: number; lx: number; ly: number; lz: number; ax: number; ay: number; focus: number;
  sKd: number; sX: number; sY: number; sZ: number; sAx: number; sAy: number; sAy2: number; sF: number;
};
const keyPos = (l: ReturnType<typeof getLayout>) => ({
  sX: l.mobile ? l.W * 0.1 : -l.W * 0.05, sY: -l.H * 0.25, sZ: l.H * 0.95, sAx: l.center.x, sAy: l.center.y, sAy2: l.center.y, sF: 55,
});
const roomPos = (l: ReturnType<typeof getLayout>, cx = l.W / 2, cy = l.H * 0.4) => ({
  lx: l.W * 0.35 + (cx - l.W / 2) * 0.3, ly: -l.H * 0.35 + (cy - l.H * 0.4) * 0.1, lz: l.H * 1.2,
  ax: l.W * 0.5 + (cx - l.W / 2) * 0.25, ay: l.H * 0.6, focus: 1,
});
// the dark room before the shot: house lights off, two dim floor spots in the
// bottom corners tilted up at the board. The bow sits in their spill, just lit enough to see
const darkLight = (l: ReturnType<typeof getLayout>): LightState => ({
  amb: 0.02, kd: 0, sKd: 0.62, ...roomPos(l),
  sX: l.mobile ? -l.W * 0.1 : l.W * 0.06, sY: l.H * 1.06, sZ: l.H * (l.mobile ? 0.4 : 0.36),
  sAx: l.W / 2, sAy: l.board.y, sAy2: l.board.y, sF: 14,
});
// house lights up
const roomLight = (l: ReturnType<typeof getLayout>, cx?: number, cy?: number): LightState =>
  ({ amb: 0.75, kd: 0.32, sKd: 0, ...keyPos(l), ...roomPos(l, cx, cy) });

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

/* ── Vector pieces ─────────────────────────────────────────────────────── */

/**
 * The arrow on the bow, in the same purple metal as the logo: a round shaft
 * drawn as flat bands (bright ridge, base, dark underside), a faceted head
 * and feathers, and a glint that runs up the shaft now and then.
 */
function ArrowSvg({ glint = true }: { glint?: boolean }) {
  const tip = ARROW + 4, neck = ARROW - 20;
  return (
    <svg width={ARROW} height="30" viewBox={`0 -15 ${ARROW} 30`} className="block overflow-visible">
      {/* feathers: lit and shaded facets */}
      <path d="M4 0 L-10 -9 L16 -9 L30 0 Z" fill="#9A73F5" />
      <path d="M4 0 L30 0 L16 9 L-10 9 Z" fill="#4A1A9E" />
      <path d="M-10 -9 L16 -9 L17 -7.6 L-7.8 -7.6 Z" fill="#C4ABFF" />
      {/* nock */}
      <rect x="-14" y="-2.6" width="8" height="5.2" rx="1.4" fill="#2A0E66" />
      {/* shaft: base, bright ridge, dark underside */}
      <path d={`M-6 0 L${neck + 2} 0`} stroke="#6A2FD8" strokeWidth="4.4" strokeLinecap="round" />
      <path d={`M-4 -1.1 L${neck} -1.1`} stroke="#B897FF" strokeWidth="1.3" strokeLinecap="round" />
      <path d={`M-4 1.5 L${neck} 1.5`} stroke="#3B1285" strokeWidth="1.2" strokeLinecap="round" />
      {/* collar where the head is fixed */}
      <rect x={neck - 3} y="-3.2" width="5" height="6.4" rx="1" fill="#4A1A9E" />
      <rect x={neck - 3} y="-3.2" width="5" height="2.4" rx="1" fill="#B897FF" />
      {/* head: two facets with a bright edge */}
      <path d={`M${neck} -7.5 L${tip} 0 L${neck + 4} 0 Z`} fill="#9A73F5" />
      <path d={`M${neck + 4} 0 L${tip} 0 L${neck} 7.5 Z`} fill="#4A1A9E" />
      <path d={`M${neck} -7.5 L${tip} 0`} stroke="#E2D4FF" strokeWidth="1" strokeLinecap="round" />
      {glint && (
        <motion.rect
          y="-2.2" width="16" height="4.4" rx="2.2" fill="#FFFFFF"
          initial={{ x: -10, opacity: 0 }}
          animate={{ x: [-10, neck - 12], opacity: [0, 0.85, 0.85, 0] }}
          transition={{ duration: 1.1, ease: [0.45, 0, 0.2, 1], repeat: Infinity, repeatDelay: 2.4, delay: 1.8, opacity: { duration: 1.1, times: [0, 0.15, 0.8, 1], repeat: Infinity, repeatDelay: 2.4, delay: 1.8 } }}
        />
      )}
    </svg>
  );
}

function HeroCard({ card }: { card: Card }) {
  if (card.kind === "web") {
    return (
      <div className="w-[230px] overflow-hidden rounded-sm bg-white">
        <div className="flex items-center gap-1.5 bg-mist px-3 py-2">
          <span className="size-2 rounded-full bg-ink/15" />
          <span className="size-2 rounded-full bg-ink/15" />
          <span className="size-2 rounded-full bg-ink/15" />
          <span className="ml-2 truncate text-[10px] text-ink/45">{card.domain}</span>
        </div>
        <div className="px-4 pb-4 pt-3">
          <div className="h-1 w-8 rounded-full metal-violet" />
          <div className="mt-2.5 font-display text-lg font-semibold leading-none tracking-[-0.03em]">{card.name}</div>
          <div className="mt-2 h-1.5 w-4/5 rounded-none bg-ink/8" />
          <div className="mt-1.5 h-1.5 w-3/5 rounded-none bg-ink/8" />
          <div className="mt-3 text-[11px] font-semibold"><span className="text-metal">{card.tag}</span></div>
        </div>
      </div>
    );
  }
  return (
    <div className="w-[150px] rounded-sm bg-white p-1.5 max-md:w-[96px] max-md:p-1">
      <div className="relative aspect-[9/16] overflow-hidden rounded-[2px] bg-ink">
        <Image src={`/posters/${card.poster}.jpg`} alt={`${card.name} reel`} fill sizes="160px" className="object-cover" />
      </div>
      <div className="px-1 pb-0.5 pt-1.5 max-md:hidden">
        <div className="truncate text-[11px] font-bold">{card.name}</div>
        <div className="truncate text-[10px] text-ink/50">{card.tag}</div>
      </div>
    </div>
  );
}

type MV = MotionValue<number>;

/**
 * Real lighting for the whole page. Each pixel is lit the way a flat, matte
 * surface is lit by spotlights above it (Lambert's law, a spot's cos^n
 * falloff and cone, the same model as SVG feSpotLight), plus ambient light.
 * The result is multiplied over everything on screen. It is worked out in a
 * small canvas, since light is smooth, and scaled up: a few milliseconds of
 * script per change, with no filters for the browser to re-rasterise, so it
 * stays smooth while the lights animate. It is fixed to the viewport (the
 * lights belong to the room; the page scrolls under them).
 *
 * While the coloured lamps are on it is a true multiply. Once only white light
 * is left, multiplying by a grey is the same as laying black over the page at
 * the matching opacity, which browsers draw far more cheaply, so it switches to
 * that; the two give the identical picture at the switch.
 */
type LightMVs = Record<keyof LightState, MV>;
const KEY_A = [1, 0.961, 0.918]; // #FFF5EA warm
const KEY_B = [0.933, 0.949, 1]; // #EEF2FF cool
const KEY_CONE = Math.cos((62 * Math.PI) / 180);
function PageLight({ W, H, res: baseRes, light }: { W: number; H: number; res: number; light: LightMVs }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  // light is smooth, so a slow device can work it out on a coarser grid
  // without a visible difference: start coarser on low-core devices and
  // coarsen further if a frame of lighting takes too long
  const [res, setRes] = useState(() =>
    typeof navigator !== "undefined" && (navigator.hardwareConcurrency || 8) <= 4 ? baseRes + 2 : baseRes);
  const w = Math.max(1, Math.ceil(W / res)), h = Math.max(1, Math.ceil(H / res));

  useEffect(() => {
    const el = canvas.current; if (!el) return;
    const ctx = el.getContext("2d"); if (!ctx) return;
    const img = ctx.createImageData(w, h);
    const px = img.data;
    const v = (k: keyof LightState) => light[k].get();
    let raf = 0;

    // one spotlight's contribution at every pixel, added into acc (r, g, b per pixel)
    const addSpot = (acc: Float32Array, x0: number, y0: number, z0: number, ax: number, ay: number,
      exp: number, kd: number, col: number[], cone: number) => {
      if (kd <= 0.0005) return;
      // spot axis, from the lamp to where it points (on the page, z = 0)
      let sx = ax - x0, sy = ay - y0, sz = -z0;
      const sl = Math.hypot(sx, sy, sz) || 1; sx /= sl; sy /= sl; sz /= sl;
      const smooth = 0.02; // soften the cone edge
      for (let j = 0, i = 0; j < h; j++) {
        const y = (j + 0.5) * res;
        const ly = y0 - y, ly2 = ly * ly, z2 = z0 * z0;
        for (let k = 0; k < w; k++, i += 3) {
          const lx = x0 - (k + 0.5) * res;
          const inv = 1 / Math.sqrt(lx * lx + ly2 + z2);
          const nDotL = z0 * inv; // surface faces straight up
          if (nDotL <= 0) continue;
          // angle between the beam axis and the direction to this point
          const cosA = -(lx * sx + ly * sy + z0 * sz) * inv;
          if (cosA <= cone) continue;
          let f = Math.pow(cosA, exp);
          if (cosA < cone + smooth) f *= (cosA - cone) / smooth;
          const e = kd * nDotL * f;
          acc[i] += e * col[0]; acc[i + 1] += e * col[1]; acc[i + 2] += e * col[2];
        }
      }
    };

    const acc = new Float32Array(w * h * 3);
    let slow = 0;
    const draw = () => {
      raf = 0;
      const t0 = performance.now();
      const amb = v("amb"), kd = v("kd"), sKd = v("sKd");
      const off = amb >= 0.999 && kd <= 0.001 && sKd <= 0.001;
      el.style.display = off ? "none" : "block";
      if (off) return;
      const tinted = sKd > 0.001;
      el.style.mixBlendMode = tinted ? "multiply" : "normal";
      acc.fill(Math.min(Math.max(amb, 0), 1));
      // room light: broad, white, no cone
      addSpot(acc, v("lx"), v("ly"), v("lz"), v("ax"), v("ay"), v("focus"), kd, [1, 1, 1], -1);
      // the two key spots: the second is the first one's mirror image
      addSpot(acc, v("sX"), v("sY"), v("sZ"), v("sAx"), v("sAy"), v("sF"), sKd, KEY_A, KEY_CONE);
      addSpot(acc, W - v("sX"), v("sY"), v("sZ"), W - v("sAx"), v("sAy2"), v("sF"), sKd, KEY_B, KEY_CONE);
      if (tinted) {
        for (let i = 0, o = 0; i < acc.length; i += 3, o += 4) {
          px[o] = Math.min(acc[i], 1) * 255;
          px[o + 1] = Math.min(acc[i + 1], 1) * 255;
          px[o + 2] = Math.min(acc[i + 2], 1) * 255;
          px[o + 3] = 255;
        }
      } else {
        // white light only: black at (1 - light) opacity
        for (let i = 0, o = 0; i < acc.length; i += 3, o += 4) {
          px[o] = px[o + 1] = px[o + 2] = 0;
          px[o + 3] = (1 - Math.min(acc[i], 1)) * 255;
        }
      }
      ctx.putImageData(img, 0, 0);
      // three slow frames in a row (over 7 ms of lighting): use a coarser grid
      slow = performance.now() - t0 > 7 ? slow + 1 : 0;
      if (slow >= 3 && res < 10) setRes((r) => Math.min(r + 2, 10));
    };
    const schedule = () => { if (!raf) raf = requestAnimationFrame(draw); };
    draw();
    const subs = Object.values(light).map((m) => m.on("change", schedule));
    return () => { subs.forEach((u) => u()); if (raf) cancelAnimationFrame(raf); };
  }, [light, w, h, W, res]);

  return (
    <canvas
      ref={canvas}
      aria-hidden
      width={w}
      height={h}
      className="pointer-events-none fixed left-0 top-0 z-[60]"
      style={{ width: w * res, height: h * res, display: "none" }}
    />
  );
}

/**
 * The two spot beams, seen through a little haze in the dark room: a faint
 * shaft from each lamp down to the pool it lights. They fade with the spots.
 */
function SpotBeams({ W, H, light, sKd }: { W: number; H: number; light: LightState; sKd: MV }) {
  const id = `beam-${useId().replace(/:/g, "")}`;
  const opacity = useTransform(sKd, (k) => Math.min(Math.max(k / 0.62, 0), 1));
  const beam = (sx: number, ax: number, ay: number) => {
    const sy = light.sY;
    const dx = ax - sx, dy = ay - sy, len = Math.hypot(dx, dy);
    const ux = dx / len, uy = dy / len, nx = -uy, ny = ux;
    // narrow at the lamp, as wide as the pool where it lands
    const r0 = 8, r1 = Math.hypot(len, light.sZ) * 0.17;
    const ex = sx + ux * len, ey = sy + uy * len;
    return {
      points: [
        [sx + nx * r0, sy + ny * r0], [ex + nx * r1, ey + ny * r1],
        [ex - nx * r1, ey - ny * r1], [sx - nx * r0, sy - ny * r0],
      ].map((q) => q.map((n) => n.toFixed(1)).join(",")).join(" "),
      x1: sx, y1: sy, x2: ex, y2: ey,
    };
  };
  const a = beam(light.sX, light.sAx, light.sAy), b = beam(W - light.sX, W - light.sAx, light.sAy2);
  return (
    <motion.svg
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 z-[61]"
      width={W} height={H} viewBox={`0 0 ${W} ${H}`}
      style={{ opacity, mixBlendMode: "screen", willChange: "opacity" }}
    >
      <defs>
        {[["a", a, "#FFF5EA"], ["b", b, "#EEF2FF"]].map(([k, g, c]) => {
          const q = g as typeof a;
          return (
            <linearGradient key={k as string} id={`${id}-${k}`} gradientUnits="userSpaceOnUse" x1={q.x1} y1={q.y1} x2={q.x2} y2={q.y2}>
              <stop offset="0" stopColor={c as string} stopOpacity="0.16" />
              <stop offset="0.6" stopColor={c as string} stopOpacity="0.05" />
              <stop offset="1" stopColor={c as string} stopOpacity="0" />
            </linearGradient>
          );
        })}
        <filter id={`${id}-blur`} x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="16" />
        </filter>
      </defs>
      <g filter={`url(#${id}-blur)`}>
        <polygon points={a.points} fill={`url(#${id}-a)`} />
        <polygon points={b.points} fill={`url(#${id}-b)`} />
      </g>
    </motion.svg>
  );
}

/**
 * A soft shadow cast away from the light, as a real object would. The shadow
 * is painted once; when the light moves it only slides (a transform), so it
 * costs almost nothing to animate.
 */
function LitShadow({ x, y, lx, ly, lz, lift = 30, children }: {
  x: number; y: number; lx: MV; ly: MV; lz: MV; lift?: number; children: React.ReactNode;
}) {
  const dx = useTransform([lx, lz], ([a, c]: number[]) => ((x - a) * lift) / c);
  const dy = useTransform([ly, lz], ([b, c]: number[]) => ((y - b) * lift) / c + 4);
  return (
    <div className="relative isolate">
      <motion.div
        aria-hidden
        className="absolute inset-x-4 inset-y-5 -z-10 rounded-xl bg-ink/20 shadow-[0_0_36px_14px_rgba(11,11,15,0.2)]"
        style={{ x: dx, y: dy, willChange: "transform" }}
      />
      <div className="shadow-[0_1px_3px_rgba(11,11,15,0.18)]">{children}</div>
    </div>
  );
}

/* ── Main component ───────────────────────────────────────────────────── */

const EASE_OUT: [number, number, number, number] = [0.16, 1, 0.3, 1];
const EASE_IN_OUT: [number, number, number, number] = [0.45, 0, 0.2, 1];

type Layout = ReturnType<typeof getLayout>;

export default function HeroIntro() {
  const rootRef = useRef<HTMLElement>(null);
  // the visible screen (above any browser toolbars); everything is laid out in it
  const screenRef = useRef<HTMLDivElement>(null);
  // the full screen height, including the strip behind a floating toolbar
  // (iPhone Safari): the room light has to darken that strip too
  const [fullH, setFullH] = useState(0);
  const [size, setSize] = useState<{ W: number; H: number } | null>(null);
  const [phase, setPhase] = useState<Phase>("init");
  const [dragging, setDragging] = useState(false);

  const run = useRef(0); // increments to cancel an in-flight sequence
  const controls = useRef<AnimationPlaybackControls[]>([]);
  const released = useRef(false);
  const dragStart = useRef<{ x: number; y: number } | null>(null);
  const pullFollow = useRef<AnimationPlaybackControls | null>(null);
  const L_ref = useRef<Layout | null>(null);
  const phaseRef = useRef<Phase>("init");
  useEffect(() => { phaseRef.current = phase; }, [phase]);

  // bow + flying arrow
  const pull = useMotionValue(0);
  const arrowX = useMotionValue(NOCK);
  const shooterOpacity = useMotionValue(1);
  const shooterDrop = useMotionValue(0);
  const flyOpacity = useMotionValue(1);
  // the emblem (dartboard → logo)
  const emX = useMotionValue(0);
  const emY = useMotionValue(0);
  const emD = useMotionValue(0);
  const emScale = useMotionValue(1);
  // the emblem is drawn at one size (the board's) and scaled, so resizing it never relays out the page
  const emBase = useMotionValue(1);
  const emS = useTransform([emD, emScale, emBase], ([d, k, b]: number[]) => (d / b) * k);
  const emAppear = useMotionValue(0);
  const morph = useMotionValue(0);
  const quiver = useMotionValue(0);
  const stuck = useMotionValue(0);
  // lighting (see PageLight)
  const amb = useMotionValue(1);
  const kd = useMotionValue(0);
  const lx = useMotionValue(0);
  const ly = useMotionValue(0);
  const lz = useMotionValue(1000);
  const ax = useMotionValue(0);
  const ay = useMotionValue(0);
  const focus = useMotionValue(1);
  const sKd = useMotionValue(0);
  const sX = useMotionValue(0);
  const sY = useMotionValue(0);
  const sZ = useMotionValue(800);
  const sAx = useMotionValue(0);
  const sAy = useMotionValue(0);
  const sAy2 = useMotionValue(0);
  const sF = useMotionValue(55);
  const glint = useMotionValue(-1.4);
  const shine = useMotionValue(0.55);
  // the metal arrow faces wherever the light is, weighted by each light's strength
  const lightAngle = useTransform([lx, ly, kd, sX, sY, sKd, emX, emY], ([a, b, k, c, d, s, x, y]: number[]) => {
    const r1 = Math.hypot(a - x, b - y) || 1, r2 = Math.hypot(c - x, d - y) || 1;
    const vx = (k * (a - x)) / r1 + (s * 3 * (c - x)) / r2, vy = (k * (b - y)) / r1 + (s * 3 * (d - y)) / r2;
    return (Math.atan2(vy, vx) * 180) / Math.PI;
  });
  // the dartboard casts a shadow; once it becomes the printed logo it has none
  const boardShadow = useTransform([emX, emY, lx, ly, lz, morph], ([x, y, a, b, c, m]: number[]) => {
    const o = 0.4 * Math.max(0, 1 - m * 1.6);
    if (o <= 0.002) return "none";
    const d = emBase.get(), lift = d * 0.12;
    const dx = ((x - a) * lift) / c, dy = ((y - b) * lift) / c + d * 0.04;
    return `${dx.toFixed(1)}px ${dy.toFixed(1)}px ${(d * 0.26).toFixed(1)}px -${(d * 0.06).toFixed(1)}px rgb(11 11 15 / ${o.toFixed(2)})`;
  });
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const LIGHT = useMemo(() => ({ amb, kd, lx, ly, lz, ax, ay, focus, sKd, sX, sY, sZ, sAx, sAy, sAy2, sF }), []);
  const setLight = useCallback((t: LightState) => {
    (Object.keys(t) as (keyof LightState)[]).forEach((key) => LIGHT[key].set(t[key]));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const tweenLight = useCallback((t: LightState, opts: Parameters<typeof animate>[2]) =>
    (Object.keys(t) as (keyof LightState)[]).map((key) => animate(LIGHT[key], t[key], opts as never)),
    // eslint-disable-next-line react-hooks/exhaustive-deps
  []);

  const limb = useTransform(pull, (p) => {
    const tx = -12 + p * 0.1;
    const ty = 118 - p * 0.08;
    return `M ${tx} ${-ty} Q 52 0 ${tx} ${ty}`;
  });
  const string = useTransform(pull, (p) => {
    const tx = -12 + p * 0.1;
    const ty = 118 - p * 0.08;
    return `M ${tx} ${-ty} L ${NOCK - p} 0 L ${tx} ${ty}`;
  });

  const L = size ? getLayout(size.W, size.H) : null;
  const emBox = L ? BOARD_R * 2 * L.s : 1;

  // keep the arrow on the string while it's being drawn
  useEffect(() => pull.on("change", (v) => { if (!released.current) arrowX.set(NOCK - v); }), [pull, arrowX]);

  const track = useCallback((c: AnimationPlaybackControls) => { controls.current.push(c); return c; }, []);
  const stopAll = useCallback(() => {
    run.current++;
    controls.current.forEach((c) => c.stop());
    controls.current = [];
  }, []);

  const finish = useCallback((instant = false) => {
    const lay = L_ref.current; if (!lay) return;
    stopAll();
    setPhase("done");
    setDragging(false);
    const to = (mv: MotionValue<number>, v: number, o: { duration?: number } = {}) => {
      if (instant) mv.set(v);
      else if (Math.abs(mv.get() - v) > 0.5 || mv.isAnimating()) animate(mv, v, { duration: 1.1, ease: EASE_OUT, ...o });
    };
    to(shooterOpacity, 0, { duration: 0.4 });
    to(emAppear, 1, { duration: 0.4 });
    to(emScale, 1, { duration: 0.4 });
    to(stuck, 1, { duration: 0.4 });
    to(quiver, 0, { duration: 0.3 });
    to(morph, 1, { duration: 0.8 });
    to(emX, lay.logoFinal.x);
    to(emY, lay.logoFinal.y);
    to(emD, lay.logoFinal.d);
    to(shine, 0.55);
    if (instant) setLight(roomLight(lay));
    else tweenLight(roomLight(lay), { duration: 1.2, ease: EASE_OUT });
    try { sessionStorage.setItem(SEEN_KEY, "1"); } catch {}
    document.documentElement.style.overflow = "";
    window.dispatchEvent(new Event("sociops:intro-done"));
  }, [emAppear, emD, emScale, emX, emY, morph, quiver, setLight, shine, shooterOpacity, stopAll, stuck, tweenLight]);

  // after the hit, one continuous move: the house lights fade up as the lamps go
  // down, the board shudders, turns into the logo and glides up into place as one
  // motion while the work drifts out from behind it. Every step overlaps the next.
  const afterHit = useCallback(async (id: number) => {
    const lay = L_ref.current!;
    const ok = () => run.current === id;
    const t0 = performance.now();
    const at = async (sec: number) => { const w = t0 + sec * 1000 - performance.now(); if (w > 0) await sleep(w); return ok(); };
    setPhase("hit");
    const room = roomLight(lay);
    // lights: a smooth cross-fade, quick at first and settling gently
    const LIGHTS_UP: [number, number, number, number] = [0.22, 0.65, 0.3, 1];
    track(animate(sKd, 0, { duration: 0.7, ease: [0.3, 0, 0.3, 1] }));
    track(animate(amb, room.amb, { duration: 1.1, ease: LIGHTS_UP }));
    track(animate(kd, room.kd, { duration: 1.1, ease: LIGHTS_UP }));
    // the impact: real damped springs, so the shudder dies away naturally
    track(animate(emScale, 1, { type: "spring", velocity: -1.1, stiffness: 520, damping: 20 }));
    track(animate(quiver, 0, { type: "spring", velocity: -110, stiffness: 380, damping: 9, restDelta: 0.01 }));
    // the bow sinks away
    track(animate(shooterOpacity, 0, { duration: 0.9, delay: 0.25, ease: EASE_IN_OUT }));
    track(animate(shooterDrop, 90, { duration: 1.1, delay: 0.25, ease: EASE_IN_OUT }));

    if (!(await at(0.35))) return;
    setPhase("center");
    // the board becomes the logo while it glides up and shrinks into place, all in one motion
    const GLIDE: [number, number, number, number] = [0.6, 0, 0.3, 1];
    track(animate(morph, 1, { duration: 1.5, ease: EASE_IN_OUT }));
    track(animate(emD, lay.logoFinal.d, { duration: 2, delay: 0.1, ease: GLIDE }));
    track(animate(emX, lay.logoFinal.x, { duration: 2, delay: 0.1, ease: GLIDE }));
    track(animate(emY, lay.logoFinal.y, { duration: 2, delay: 0.1, ease: GLIDE }));

    if (!(await at(1.3))) return;
    // the purple metal catches the light
    setPhase("logo");
    track(animate(shine, 1, { duration: 0.8, ease: EASE_IN_OUT }));
    glint.set(-1.4);
    track(animate(glint, 1.4, { duration: 1.3, ease: EASE_IN_OUT }));

    if (!(await at(1.5))) return;
    // the work drifts out from behind the rising logo
    setPhase("burst");

    if (!(await at(2.5))) return;
    finish();
  }, [amb, emD, emScale, emX, emY, finish, glint, kd, morph, quiver, sKd, shine, shooterDrop, shooterOpacity, track]);

  const release = useCallback(async () => {
    if (released.current) return;
    const lay = L_ref.current; if (!lay) return;
    const id = run.current;
    released.current = true;
    controls.current.forEach((c) => c.stop());
    setDragging(false);
    setPhase("fly");
    const distance = Math.hypot(lay.board.x - lay.bow.x, lay.board.y - lay.bow.y) / lay.s;
    track(animate(pull, 0, { type: "spring", stiffness: 600, damping: 16 }));
    await track(animate(arrowX, distance - ARROW - 2, { duration: 0.46, ease: [0.3, 0.1, 0.7, 0.75] }));
    if (run.current !== id) return;
    flyOpacity.set(0);
    stuck.set(1);
    afterHit(id);
  }, [afterHit, arrowX, flyOpacity, pull, stuck, track]);

  // keyboard shot (Space / Enter): draw smoothly, hold a beat, let go
  const autoDraw = useCallback(async () => {
    const id = run.current;
    await track(animate(pull, MAX_PULL, { duration: 1.2, ease: EASE_IN_OUT }));
    if (run.current !== id) return;
    await sleep(220);
    if (run.current !== id) return;
    release();
  }, [pull, release, track]);

  const start = useCallback(() => {
    const lay = L_ref.current; if (!lay) return;
    stopAll();
    released.current = false;
    pull.set(0); arrowX.set(NOCK); flyOpacity.set(1);
    quiver.set(0); stuck.set(0); morph.set(0);
    emX.set(lay.board.x); emY.set(lay.board.y); emD.set(BOARD_R * 2 * lay.s);
    // the room starts dark; the lamp over the bow warms up
    const dark = darkLight(lay);
    setLight({ ...dark, sKd: 0 }); glint.set(-1.4); shine.set(0.55);
    track(animate(sKd, dark.sKd, { duration: 1.6, ease: EASE_IN_OUT }));
    shooterOpacity.set(0); shooterDrop.set(70); emAppear.set(0); emScale.set(0.92);
    track(animate(shooterOpacity, 1, { duration: 1.2, delay: 0.3, ease: EASE_OUT }));
    track(animate(shooterDrop, 0, { duration: 1.4, delay: 0.3, ease: EASE_OUT }));
    track(animate(emAppear, 1, { duration: 1.2, delay: 0.5, ease: EASE_OUT }));
    track(animate(emScale, 1, { duration: 1.4, delay: 0.5, ease: EASE_OUT }));
    setPhase("aim");
    document.documentElement.style.overflow = "hidden";
    window.scrollTo({ top: 0 });
    window.dispatchEvent(new Event("sociops:intro-start"));
  }, [arrowX, emAppear, emD, emScale, emX, emY, flyOpacity, glint, morph, pull, quiver, sKd, setLight, shine, shooterDrop, shooterOpacity, stopAll, stuck, track]);

  useEffect(() => {
    const el = rootRef.current; if (!el) return;
    const ro = new ResizeObserver(([e]) => setFullH(e.contentRect.height));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // measure, then decide whether to play; keep the emblem in place on resize
  useEffect(() => {
    const el = screenRef.current; if (!el) return;
    let first = true;
    const ro = new ResizeObserver(([e]) => {
      const W = e.contentRect.width, H = e.contentRect.height;
      const lay = getLayout(W, H);
      L_ref.current = lay;
      emBase.set(BOARD_R * 2 * lay.s);
      setSize({ W, H });
      if (first) {
        first = false;
        let seen = false;
        try { seen = sessionStorage.getItem(SEEN_KEY) === "1"; } catch {}
        const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        // arriving with a link to a section (e.g. /#services) goes straight there
        const deepLink = window.location.hash.length > 1;
        if (seen || reduced || deepLink) finish(true);
        else start();
      } else if (phaseRef.current === "done") {
        emX.set(lay.logoFinal.x); emY.set(lay.logoFinal.y); emD.set(lay.logoFinal.d);
        setLight(roomLight(lay));
      } else if (phaseRef.current === "aim") {
        emX.set(lay.board.x); emY.set(lay.board.y); emD.set(BOARD_R * 2 * lay.s);
        setLight(darkLight(lay));
      }
    });
    ro.observe(el);
    return () => {
      ro.disconnect();
      document.documentElement.style.overflow = "";
    };
  }, [emBase, emD, emX, emY, finish, setLight, start]);

  // Space / Enter shoots while aiming; Escape or scrolling skips the intro
  useEffect(() => {
    if (phase === "done" || phase === "init") return;
    const skip = (e: Event) => {
      if (e instanceof KeyboardEvent) {
        if ((e.key === " " || e.key === "Enter") && phase === "aim" && !released.current && !dragStart.current) {
          e.preventDefault();
          controls.current.forEach((c) => c.stop());
          autoDraw();
          return;
        }
        if (!["Escape", "ArrowDown", "PageDown"].includes(e.key)) return;
      }
      finish();
    };
    window.addEventListener("wheel", skip, { passive: true });
    window.addEventListener("keydown", skip);
    return () => { window.removeEventListener("wheel", skip); window.removeEventListener("keydown", skip); };
  }, [phase, finish, autoDraw]);

  // while waiting for the visitor, the arrow twitches back now and then to show it can be pulled
  useEffect(() => {
    if (phase !== "aim" || dragging) return;
    const nudge = () => {
      if (released.current || dragStart.current) return;
      track(animate(pull, [0, 20, 0], { duration: 1.6, times: [0, 0.45, 1], ease: EASE_IN_OUT }));
    };
    const first = setTimeout(nudge, 2600);
    const t = setInterval(nudge, 4200);
    return () => { clearTimeout(first); clearInterval(t); };
  }, [phase, dragging, pull, track]);

  // once settled, the metal catches the light every few seconds
  useEffect(() => {
    if (phase !== "done") return;
    const sweep = () => { glint.set(-1.4); animate(glint, 1.4, { duration: 1.2, ease: EASE_IN_OUT }); };
    const first = setTimeout(sweep, 1400);
    const t = setInterval(sweep, 6000);
    return () => { clearTimeout(first); clearInterval(t); };
  }, [phase, glint]);

  /* pointer: pull down & release */
  const onDown = (e: React.PointerEvent) => {
    if (phase !== "aim" || released.current) return;
    controls.current.forEach((c) => c.stop());
    shooterOpacity.set(1); shooterDrop.set(0); emAppear.set(1); emScale.set(1);
    dragStart.current = { x: e.clientX, y: e.clientY };
    setDragging(true);
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
  };
  const onMove = (e: React.PointerEvent) => {
    if (phase === "done" && L && e.pointerType === "mouse") {
      const rect = rootRef.current!.getBoundingClientRect();
      const t = roomPos(L, e.clientX - rect.left, e.clientY - rect.top);
      for (const key of ["lx", "ly", "ax"] as const) animate(LIGHT[key], t[key], { type: "spring", stiffness: 30, damping: 20 });
      return;
    }
    if (!dragStart.current || released.current || !L) return;
    const d = e.clientY - dragStart.current.y;
    const any = Math.hypot(e.clientX - dragStart.current.x, e.clientY - dragStart.current.y);
    // a little resistance as the bow nears full draw
    const raw = Math.max(0, Math.max(d, any * 0.6) * 0.9);
    pullFollow.current?.stop();
    pullFollow.current = animate(pull, MAX_PULL * Math.tanh(raw / 80), { type: "spring", stiffness: 900, damping: 60, mass: 0.5 });
  };
  const onUp = () => {
    if (!dragStart.current) return;
    dragStart.current = null;
    pullFollow.current?.stop();
    if (pull.get() > 22) release();
    else {
      // not drawn far enough: the string eases back
      setDragging(false);
      track(animate(pull, 0, { type: "spring", stiffness: 260, damping: 22 }));
    }
  };

  const spots = L?.mobile ? MOBILE_SPOTS : DESKTOP_SPOTS;
  const cardList = L?.mobile ? MOBILE_CARDS.map((i) => CARDS[i]) : CARDS;
  const cardScale = L ? (L.mobile ? 1 : Math.min(Math.max(L.s, 0.8), 1.08)) : 1;
  const done = phase === "done";
  const showShooter = !atLeast(phase, "logo");

  return (
    <section
      ref={rootRef}
      className={`relative h-[100lvh] min-h-[620px] select-none overflow-hidden bg-white ${
        phase === "aim" ? (dragging ? "cursor-grabbing" : "cursor-grab") : ""
      }`}
      onPointerDown={onDown}
      onPointerMove={onMove}
      onPointerUp={onUp}
      onPointerCancel={onUp}
      style={{ touchAction: phase === "aim" ? "none" : "auto" }}
      aria-label="Sociops Media introduction"
    >
      {/* the visible screen, measured for the layout; the section itself runs on
          under a floating browser toolbar so the next section never shows there */}
      <div ref={screenRef} aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-[100svh] min-h-[620px]" />
      {phase === "init" && <div aria-hidden className="fixed inset-x-0 top-0 z-[60] h-[100lvh] bg-[#0d0d0f]" />}
      {L && (
        <>
          {/* ── Shooter: bow at the bottom + flying arrow ───────────── */}
          {showShooter && (
            // drawn above the room lighting: the bow sits right by the floor lamps, so it is the brightest thing in the dark
            <motion.div
              className="pointer-events-none absolute left-0 top-0 z-[62]"
              style={{ x: L.bow.x, y: L.bow.y, opacity: shooterOpacity }}
            >
              <motion.div style={{ y: shooterDrop }}>
                <div style={{ transform: `rotate(${L.angle}deg) scale(${L.s})`, transformOrigin: "0 0" }}>
                  <svg width="140" height="270" viewBox="-70 -135 140 270" className="absolute -left-[70px] -top-[135px] overflow-visible drop-shadow-[0_10px_14px_rgba(11,11,15,0.28)]">
                    {/* the string catches the lamp light */}
                    <motion.path d={string} stroke="#D9D9E3" strokeWidth="1.4" fill="none" opacity="0.75" />
                    {/* limbs: dark gunmetal with a lit edge on the side facing the floor lamps */}
                    <motion.path d={limb} stroke="#14141B" strokeWidth="8" fill="none" strokeLinecap="round" />
                    <motion.path d={limb} stroke="#8E8EA0" strokeWidth="2" fill="none" strokeLinecap="round" opacity="0.8" transform="translate(-2.6 0)" />
                    <rect x="11" y="-24" width="17" height="48" rx="6" fill="#6A2FD8" />
                    <path d="M17 -24 h5 a6 6 0 0 1 6 6 v36 a6 6 0 0 1 -6 6 h-5 Z" fill="#4A1A9E" />
                    <rect x="13" y="-21" width="3" height="42" rx="1.5" fill="#9A73F5" />
                  </svg>
                  <motion.div className="absolute -top-[13px] left-0" style={{ x: arrowX, opacity: flyOpacity }}>
                    <div style={{ filter: "drop-shadow(3px 0 2px rgb(11 11 15 / 0.35)) drop-shadow(16px 0 10px rgb(11 11 15 / 0.32))" }}>
                      <ArrowSvg />
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            </motion.div>
          )}

          {/* ── Room lights: dark until the arrow hits ─────────────────── */}
          <PageLight W={size!.W} H={Math.max(size!.H, fullH)} res={L.mobile ? 3 : 4} light={LIGHT} />
          {!done && <SpotBeams W={size!.W} H={Math.max(size!.H, fullH)} light={darkLight(L)} sKd={sKd} />}

          {/* impact ring */}
          {(phase === "hit" || phase === "center") && (
            <motion.div
              className="pointer-events-none absolute z-20 rounded-full metal-ring"
              style={{ left: L.board.x, top: L.board.y, width: BOARD_R * 2 * L.s, height: BOARD_R * 2 * L.s, marginLeft: -BOARD_R * L.s, marginTop: -BOARD_R * L.s }}
              initial={{ scale: 0.4, opacity: 0.9 }}
              animate={{ scale: 1.8, opacity: 0 }}
              transition={{ duration: 0.8, ease: EASE_OUT }}
            />
          )}

          {/* pull hint */}
          {phase === "aim" && !dragging && (
            <motion.p
              className="pointer-events-none absolute left-1/2 z-[70] -translate-x-1/2 whitespace-nowrap text-center text-sm font-medium text-white/80"
              style={{ top: L.bow.y + 128 * L.s }}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.6, duration: 1, ease: EASE_OUT }}
            >
              Pull the arrow down, then let go
            </motion.p>
          )}

          {/* ── Work cards glide out from behind the logo ───────────────── */}
          {phase !== "init" &&
            cardList.map((card, i) => {
              const spot = spots[i];
              const W = size!.W, H = size!.H;
              const out = atLeast(phase, "burst");
              const home = { x: L.logoFinal.x, y: L.logoFinal.y + 10, scale: 0.45, opacity: 0, rotate: 0 };
              return (
                <motion.div
                  key={`${card.name}-${i}`}
                  className={`absolute left-0 top-0 z-10 hover:z-[12] ${out ? "" : "pointer-events-none"}`}
                  style={{ willChange: "transform, opacity" }}
                  initial={home}
                  animate={out ? { x: W / 2 + spot.x * W, y: H / 2 + spot.y * H, scale: cardScale, opacity: 1, rotate: spot.r } : home}
                  transition={out
                    ? { duration: 2, ease: [0.2, 0.9, 0.3, 1], delay: i * 0.06, opacity: { duration: 0.9, delay: 0.1 + i * 0.06, ease: [0.3, 0, 0.3, 1] } }
                    : { duration: 0 }}
                >
                  <Link
                    href="/portfolio"
                    className="group block -translate-x-1/2 -translate-y-1/2"
                    aria-label={`${card.name}: see our work`}
                    tabIndex={done ? 0 : -1}
                  >
                    {/* a slow bob, run by the browser's compositor (CSS), not per-frame script */}
                    <div
                      className={out ? "card-float" : ""}
                      style={{ "--tilt": `${i % 2 ? 1.2 : -1.2}deg`, animationDuration: `${5.5 + (i % 3) * 0.9}s`, animationDelay: `${1.6 + i * 0.35}s` } as React.CSSProperties}
                    >
                      <motion.div
                        whileHover={{ scale: 1.08 }}
                        whileTap={{ scale: 1.02 }}
                        transition={{ type: "spring", stiffness: 260, damping: 22 }}
                      >
                        <LitShadow x={W / 2 + spot.x * W} y={H / 2 + spot.y * H} lx={lx} ly={ly} lz={lz}>
                          <HeroCard card={card} />
                        </LitShadow>
                      </motion.div>
                    </div>
                  </Link>
                </motion.div>
              );
            })}

          {/* ── Emblem: dartboard that becomes the logo ─────────────────── */}
          <motion.div className="pointer-events-none absolute left-0 top-0 z-20" style={{ x: emX, y: emY }}>
            <motion.div
              className="absolute"
              style={{ width: emBox, height: emBox, left: -emBox / 2, top: -emBox / 2, scale: emS, opacity: emAppear, willChange: "transform" }}
            >
              <motion.div className="absolute inset-0 rounded-full" style={{ boxShadow: boardShadow }} />
              <Emblem morph={morph} angle={lightAngle} glint={glint} shine={shine} quiver={quiver} arrow={stuck}
                className="absolute inset-0 h-full w-full" />
            </motion.div>
          </motion.div>

          {/* ── Headline ─────────────────────────────────────────────── */}
          {done && (
            <div
              className="absolute inset-x-0 z-30 mx-auto flex max-w-[980px] flex-col items-center px-5 text-center"
              style={{ top: L.logoFinal.y + L.logoFinal.d / 2 + (L.mobile ? 14 : 22) }}
            >
              <h1 className="text-[2.3rem] leading-[0.98] sm:text-6xl lg:text-[4.75rem]">
                {["With Sociops, marketing", "isn’t a shot in the dark."].map((line, li) => (
                  <span key={line} className="block overflow-hidden pb-[0.12em]">
                    <motion.span
                      className={`block ${li ? "text-metal text-metal-loop" : ""}`}
                      initial={{ y: "110%" }}
                      animate={{ y: 0 }}
                      transition={{ delay: 0.05 + li * 0.12, duration: 1.3, ease: EASE_OUT }}
                    >
                      {line}
                    </motion.span>
                  </span>
                ))}
              </h1>
              <motion.p
                initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4, duration: 1.1, ease: EASE_OUT }}
                className="mt-4 max-w-lg text-base leading-relaxed text-ink/60 sm:text-lg"
              >
                Social media, performance ads, content and websites, planned and run by one team to bring you customers, not just likes.
              </motion.p>
              <motion.div
                initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.55, duration: 1.1, ease: EASE_OUT }}
                className="mt-7 flex w-full flex-row justify-center gap-2.5 sm:w-auto sm:gap-3"
              >
                <Link href="/contact" className="group btn-shape inline-flex flex-1 items-center justify-center gap-2 whitespace-nowrap metal-violet px-5 py-4 text-sm font-medium text-white shadow-[0_12px_28px_-10px_rgba(106,47,216,0.7)] transition duration-500 ease-out hover:-translate-y-0.5 hover:shadow-[0_18px_36px_-12px_rgba(106,47,216,0.8)] sm:flex-none sm:px-8 sm:text-[15px]">
                  <span className="sm:hidden">Free growth plan</span>
                  <span className="hidden sm:inline">Get a free growth plan</span>
                  <ArrowRight className="size-4 transition-transform duration-500 group-hover:translate-x-1" />
                </Link>
                <Link href="/portfolio" className="btn-shape inline-flex flex-1 items-center justify-center whitespace-nowrap bg-ink px-5 py-4 text-sm font-medium text-white shadow-[0_12px_28px_-10px_rgba(11,11,15,0.7)] transition duration-500 ease-out hover:-translate-y-0.5 sm:flex-none sm:px-8 sm:text-[15px]">
                  See our work
                </Link>
              </motion.div>
            </div>
          )}

          {/* controls */}
          {!done && phase !== "init" && (
            <motion.button
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6, duration: 0.8 }}
              onPointerDown={(e) => e.stopPropagation()}
              onClick={() => finish()}
              className={`absolute right-5 top-5 z-[70] text-sm font-medium transition ${atLeast(phase, "hit") ? "text-ink/50 hover:text-ink" : "text-white/55 hover:text-white"}`}
            >
              Skip intro
            </motion.button>
          )}
          {done && (
            <motion.button
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.4, duration: 0.8 }}
              onClick={start}
              className="absolute bottom-7 left-7 z-40 hidden items-center gap-2 text-sm font-medium text-ink/45 transition hover:text-ink md:inline-flex"
            >
              <RotateCcw className="size-3.5" /> Replay
            </motion.button>
          )}
          {done && !L.mobile && (
            <motion.a
              href="#services"
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.5, duration: 0.8 }}
              className="absolute bottom-7 left-1/2 z-40 hidden -translate-x-1/2 flex-col items-center gap-1 text-sm font-medium text-ink/45 transition hover:text-ink lg:flex"
            >
              Scroll to explore
              <motion.span animate={{ y: [0, 5, 0] }} transition={{ repeat: Infinity, duration: 2.2, ease: "easeInOut" }}>
                <ArrowDown className="size-4" />
              </motion.span>
            </motion.a>
          )}
        </>
      )}
    </section>
  );
}
