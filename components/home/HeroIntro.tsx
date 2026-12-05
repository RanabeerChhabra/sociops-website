"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { animate, motion, useMotionValue, useSpring, useTransform, type AnimationPlaybackControls, type MotionValue } from "framer-motion";
import { ArrowRight, RotateCcw } from "lucide-react";
import Emblem from "@/components/home/Emblem";

/*
  Intro sequence
  aim    → blank page, bow at the bottom, dartboard above. Pull down to draw (or it auto-draws)
  fly    → string snaps, arrow flies up into the bullseye
  hit    → impact: board jolts, arrow quivers, purple ring pulses
  center → bow leaves; the board glides to the middle and morphs into the logo
  logo   → a spotlight clicks on and the purple metal catches it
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
      mobile, s, angle: -90,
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
    mobile, s, angle: -90,
    bow: { x: W / 2, y: H * 0.8 },
    board: { x: W / 2, y: H * 0.3 },
    center: { x: W / 2, y: H * 0.42 },
    logoBig: 180,
    logoFinal: { x: W / 2, y: Math.max(H * 0.15, 112), d: 76 },
    lamp: { x: W * 0.14, y: H * 0.07 },
  };
}

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

/* ── Vector pieces ─────────────────────────────────────────────────────── */

function ArrowSvg() {
  return (
    <svg width={ARROW} height="26" viewBox={`0 -13 ${ARROW} 26`} className="block overflow-visible">
      {/* fletching */}
      <path d="M2 0 L-10 -10 L14 -10 L26 0 L14 10 L-10 10 Z" fill="#6A2FD8" />
      <path d="M2 0 L26 0" stroke="#FFFFFF" strokeWidth="1.5" opacity="0.5" />
      {/* shaft */}
      <path d={`M0 0 L${ARROW - 14} 0`} stroke="#0B0B0F" strokeWidth="4.5" strokeLinecap="round" />
      {/* head */}
      <path d={`M${ARROW - 20} -8 L${ARROW + 2} 0 L${ARROW - 20} 8 Z`} fill="#0B0B0F" />
    </svg>
  );
}

function HeroCard({ card }: { card: Card }) {
  if (card.kind === "web") {
    return (
      <div className="w-[230px] overflow-hidden rounded-2xl bg-white shadow-lift ring-1 ring-ink/8 transition-shadow duration-500 group-hover:shadow-[0_2px_4px_rgb(11_11_15/0.08),0_40px_70px_-24px_rgb(11_11_15/0.5)]">
        <div className="flex items-center gap-1.5 border-b border-ink/8 px-3 py-2">
          <span className="size-2 rounded-full bg-ink/15" />
          <span className="size-2 rounded-full bg-ink/15" />
          <span className="size-2 rounded-full bg-ink/15" />
          <span className="ml-2 truncate text-[10px] text-ink/45">{card.domain}</span>
        </div>
        <div className="px-4 pb-4 pt-3">
          <div className="h-1 w-8 rounded-full bg-violet" />
          <div className="mt-2.5 font-display text-lg font-extrabold leading-none tracking-tight">{card.name}</div>
          <div className="mt-2 h-1.5 w-4/5 rounded-full bg-ink/8" />
          <div className="mt-1.5 h-1.5 w-3/5 rounded-full bg-ink/8" />
          <div className="mt-3 text-[11px] font-semibold text-violet">{card.tag}</div>
        </div>
      </div>
    );
  }
  return (
    <div className="w-[150px] rounded-2xl bg-white p-1.5 shadow-lift ring-1 ring-ink/8 transition-shadow duration-500 group-hover:shadow-[0_2px_4px_rgb(11_11_15/0.08),0_40px_70px_-24px_rgb(11_11_15/0.5)] max-md:w-[96px] max-md:p-1">
      <div className="relative aspect-[9/16] overflow-hidden rounded-xl bg-ink">
        <Image src={`/posters/${card.poster}.jpg`} alt={`${card.name} reel`} fill sizes="160px" className="object-cover" />
      </div>
      <div className="px-1 pb-0.5 pt-1.5 max-md:hidden">
        <div className="truncate text-[11px] font-bold">{card.name}</div>
        <div className="truncate text-[10px] text-ink/50">{card.tag}</div>
      </div>
    </div>
  );
}

function Spotlight({ lamp, target, radius, beam, lampIn, W, H, k = 1 }: {
  lamp: { x: number; y: number };
  target: { x: number; y: number };
  radius: number;
  beam: ReturnType<typeof useMotionValue<number>>;
  lampIn: ReturnType<typeof useMotionValue<number>>;
  W: number;
  H: number;
  k?: number; // lamp size factor
}) {
  const dx = target.x - lamp.x, dy = target.y - lamp.y;
  const len = Math.hypot(dx, dy);
  const ux = dx / len, uy = dy / len; // beam direction
  const nx = -uy, ny = ux; // perpendicular
  const lens = 26 * k;
  const deg = (Math.atan2(dy, dx) * 180) / Math.PI;
  const P = (x: number, y: number) => `${x.toFixed(1)},${y.toFixed(1)}`;
  const cone = (l: number, r: number) => [
    P(lamp.x + nx * l + ux * 56 * k, lamp.y + ny * l + uy * 56 * k),
    P(target.x + nx * r, target.y + ny * r),
    P(target.x - nx * r, target.y - ny * r),
    P(lamp.x - nx * l + ux * 56 * k, lamp.y - ny * l + uy * 56 * k),
  ].join(" ");
  return (
    <>
      {/* beam + pool of light: flat translucent bands, crisp edges */}
      <motion.svg className="pointer-events-none absolute inset-0 z-[16]" width={W} height={H} style={{ opacity: beam }} aria-hidden>
        <polygon points={cone(lens, radius)} fill="#FFFFFF" opacity="0.07" />
        <polygon points={cone(lens * 0.6, radius * 0.72)} fill="#FFFFFF" opacity="0.05" />
        <circle cx={target.x} cy={target.y} r={radius} fill="#FFFFFF" opacity="0.09" />
        <circle cx={target.x} cy={target.y} r={radius * 0.84} fill="#FFFFFF" opacity="0.07" />
      </motion.svg>
      {/* the lamp itself */}
      <motion.div className="pointer-events-none absolute left-0 top-0 z-[17]" style={{ x: lamp.x, y: lamp.y, opacity: lampIn }} aria-hidden>
        <svg width={216 * k} height={216 * k} viewBox="-60 -60 120 120" style={{ left: -108 * k, top: -108 * k }} className="absolute overflow-visible drop-shadow-[0_10px_16px_rgba(0,0,0,0.55)]">
          <g transform={`rotate(${deg})`}>
            {/* yoke */}
            <path d="M-6 -26 C-30 -26 -30 26 -6 26" stroke="#2A2A30" strokeWidth="5" fill="none" />
            {/* body */}
            <rect x="-26" y="-17" width="52" height="34" rx="8" fill="#16161B" stroke="#33333B" strokeWidth="1.5" />
            <rect x="-20" y="-17" width="4" height="34" fill="#2A2A30" />
            <rect x="-10" y="-17" width="4" height="34" fill="#2A2A30" />
            {/* barn door + lens */}
            <rect x="24" y="-21" width="8" height="42" rx="3" fill="#16161B" />
            <motion.ellipse cx="31" cy="0" rx="4" ry="15" fill="#FFFFFF" style={{ opacity: beam }} />
            {/* metal purple trim catches the light */}
            <rect x="0" y="-17" width="6" height="34" fill="#6A2FD8" />
            <rect x="0" y="-17" width="6" height="5" fill="#FFFFFF" opacity="0.35" />
          </g>
          <circle r="5" fill="#33333B" />
        </svg>
      </motion.div>
    </>
  );
}

/* ── Main component ───────────────────────────────────────────────────── */

const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];
const EASE_IN_OUT: [number, number, number, number] = [0.65, 0, 0.35, 1];

type Layout = ReturnType<typeof getLayout>;

export default function HeroIntro() {
  const rootRef = useRef<HTMLElement>(null);
  const [size, setSize] = useState<{ W: number; H: number } | null>(null);
  const [phase, setPhase] = useState<Phase>("init");
  const [dragging, setDragging] = useState(false);

  const run = useRef(0); // increments to cancel an in-flight sequence
  const controls = useRef<AnimationPlaybackControls[]>([]);
  const released = useRef(false);
  const dragStart = useRef<{ x: number; y: number } | null>(null);
  const autoTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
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
  const emHalf = useTransform(emD, (d) => -d / 2);
  const emScale = useMotionValue(1);
  const emAppear = useMotionValue(0);
  const morph = useMotionValue(0);
  const quiver = useMotionValue(0);
  const stuck = useMotionValue(0);
  const boardShadow = useTransform(emD, (d) => `0 ${d * 0.12}px ${d * 0.26}px -${d * 0.06}px rgb(11 11 15 / 0.45)`);
  // lighting
  const dim = useMotionValue(0); // darkness over the page
  const beam = useMotionValue(0); // spotlight beam strength
  const lampIn = useMotionValue(0);
  const lightTarget = useMotionValue(-135); // where the light comes from (deg)
  const lightAngle = useSpring(lightTarget, { stiffness: 70, damping: 20 });
  const glint = useMotionValue(-1.4);
  const shine = useMotionValue(0.55);

  const aimLight = useCallback((deg: number) => {
    const cur = lightTarget.get();
    const delta = ((deg - cur + 540) % 360) - 180; // turn the short way round
    lightTarget.set(cur + delta);
  }, [lightTarget]);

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

  // keep the arrow on the string while it's being drawn
  useEffect(() => pull.on("change", (v) => { if (!released.current) arrowX.set(NOCK - v); }), [pull, arrowX]);

  const track = useCallback((c: AnimationPlaybackControls) => { controls.current.push(c); return c; }, []);
  const stopAll = useCallback(() => {
    run.current++;
    controls.current.forEach((c) => c.stop());
    controls.current = [];
    if (autoTimer.current) clearTimeout(autoTimer.current);
  }, []);

  const finish = useCallback((instant = false) => {
    const lay = L_ref.current; if (!lay) return;
    stopAll();
    setPhase("done");
    setDragging(false);
    const to = (mv: MotionValue<number>, v: number, o: { duration?: number } = {}) => {
      if (instant) mv.set(v);
      else animate(mv, v, { duration: 1.1, ease: EASE_OUT, ...o });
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
    to(dim, 0, { duration: 0.7 });
    to(beam, 0, { duration: 0.9 });
    to(lampIn, 0, { duration: 0.9 });
    to(shine, 0.55);
    lightTarget.set(-135);
    try { sessionStorage.setItem(SEEN_KEY, "1"); } catch {}
    document.documentElement.style.overflow = "";
    window.dispatchEvent(new Event("sociops:intro-done"));
  }, [beam, dim, emAppear, emD, emScale, emX, emY, lampIn, lightTarget, morph, quiver, shine, shooterOpacity, stopAll, stuck]);

  // after the hit: glide to centre while becoming the logo, light it, burst the work out
  const afterHit = useCallback(async (id: number) => {
    const lay = L_ref.current!;
    const ok = () => run.current === id;
    setPhase("hit");
    track(animate(emScale, [1, 0.94, 1.025, 1], { duration: 0.5, ease: "easeOut" }));
    track(animate(quiver, [0, -5, 4, -2.5, 1.5, -0.6, 0], { duration: 0.7, ease: "easeOut" }));
    await sleep(650); if (!ok()) return;

    setPhase("center");
    track(animate(shooterOpacity, 0, { duration: 0.5, ease: "easeOut" }));
    track(animate(shooterDrop, 60, { duration: 0.6, ease: EASE_IN_OUT }));
    track(animate(dim, 0.92, { duration: 0.9, ease: EASE_IN_OUT }));
    track(animate(emX, lay.center.x, { duration: 1.25, ease: EASE_IN_OUT }));
    track(animate(emY, lay.center.y, { duration: 1.25, ease: EASE_IN_OUT }));
    track(animate(emD, lay.logoBig, { duration: 1.25, ease: EASE_IN_OUT }));
    await track(animate(morph, 1, { duration: 1.1, delay: 0.15, ease: EASE_IN_OUT })); if (!ok()) return;

    // click: the spotlight comes on and the metal catches it
    setPhase("logo");
    const lampDeg = (Math.atan2(lay.lamp.y - lay.center.y, lay.lamp.x - lay.center.x) * 180) / Math.PI;
    aimLight(lampDeg);
    track(animate(lampIn, 1, { duration: 0.35, ease: "easeOut" }));
    track(animate(beam, [0, 1, 0.3, 0.85, 0.6, 1], { duration: 0.6, times: [0, 0.12, 0.28, 0.48, 0.7, 1] }));
    track(animate(shine, 1, { duration: 0.6 }));
    await sleep(500); if (!ok()) return;
    glint.set(-1.4);
    track(animate(glint, 1.4, { duration: 1, ease: EASE_IN_OUT }));
    await sleep(1150); if (!ok()) return;

    // the work glides out from behind the logo as the house lights come up
    setPhase("burst");
    track(animate(dim, 0, { duration: 1.4, ease: EASE_IN_OUT }));
    track(animate(beam, 0.3, { duration: 1.4, ease: EASE_IN_OUT }));
    await sleep(1300); if (!ok()) return;
    finish();
  }, [aimLight, beam, dim, emD, emScale, emX, emY, finish, glint, lampIn, morph, quiver, shine, shooterDrop, shooterOpacity, track]);

  const release = useCallback(async () => {
    if (released.current) return;
    const lay = L_ref.current; if (!lay) return;
    const id = run.current;
    released.current = true;
    if (autoTimer.current) clearTimeout(autoTimer.current);
    setDragging(false);
    setPhase("fly");
    const distance = Math.hypot(lay.board.x - lay.bow.x, lay.board.y - lay.bow.y) / lay.s;
    track(animate(pull, 0, { type: "spring", stiffness: 700, damping: 14 }));
    await track(animate(arrowX, distance - ARROW - 2, { duration: 0.4, ease: [0.5, 0, 0.9, 0.6] }));
    if (run.current !== id) return;
    flyOpacity.set(0);
    stuck.set(1);
    afterHit(id);
  }, [afterHit, arrowX, flyOpacity, pull, stuck, track]);

  const autoDraw = useCallback(async () => {
    const id = run.current;
    await track(animate(pull, MAX_PULL, { duration: 1.1, ease: EASE_IN_OUT }));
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
    dim.set(0); beam.set(0); lampIn.set(0); glint.set(-1.4); shine.set(0.55); lightTarget.set(-135);
    shooterOpacity.set(0); shooterDrop.set(70); emAppear.set(0); emScale.set(0.9);
    track(animate(shooterOpacity, 1, { duration: 0.9, ease: EASE_OUT }));
    track(animate(shooterDrop, 0, { duration: 1.1, ease: EASE_OUT }));
    track(animate(emAppear, 1, { duration: 0.9, delay: 0.25, ease: EASE_OUT }));
    track(animate(emScale, 1, { duration: 1.1, delay: 0.25, ease: EASE_OUT }));
    setPhase("aim");
    document.documentElement.style.overflow = "hidden";
    window.scrollTo({ top: 0 });
    window.dispatchEvent(new Event("sociops:intro-start"));
    autoTimer.current = setTimeout(() => { if (!dragStart.current) autoDraw(); }, 1900);
  }, [arrowX, autoDraw, beam, dim, emAppear, emD, emScale, emX, emY, flyOpacity, glint, lampIn, lightTarget, morph, pull, quiver, shine, shooterDrop, shooterOpacity, stopAll, stuck, track]);

  // measure, then decide whether to play; keep the emblem in place on resize
  useEffect(() => {
    const el = rootRef.current; if (!el) return;
    let first = true;
    const ro = new ResizeObserver(([e]) => {
      const W = e.contentRect.width, H = e.contentRect.height;
      const lay = getLayout(W, H);
      L_ref.current = lay;
      setSize({ W, H });
      if (first) {
        first = false;
        let seen = false;
        try { seen = sessionStorage.getItem(SEEN_KEY) === "1"; } catch {}
        const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        if (seen || reduced) finish(true);
        else start();
      } else if (phaseRef.current === "done") {
        emX.set(lay.logoFinal.x); emY.set(lay.logoFinal.y); emD.set(lay.logoFinal.d);
      } else if (phaseRef.current === "aim") {
        emX.set(lay.board.x); emY.set(lay.board.y); emD.set(BOARD_R * 2 * lay.s);
      }
    });
    ro.observe(el);
    return () => {
      ro.disconnect();
      document.documentElement.style.overflow = "";
      if (autoTimer.current) clearTimeout(autoTimer.current);
    };
  }, [emD, emX, emY, finish, start]);

  // scrolling or pressing a key during the intro skips it
  useEffect(() => {
    if (phase === "done" || phase === "init") return;
    const skip = (e: Event) => {
      if (e instanceof KeyboardEvent && !["Escape", " ", "ArrowDown", "PageDown", "Enter"].includes(e.key)) return;
      finish();
    };
    window.addEventListener("wheel", skip, { passive: true });
    window.addEventListener("keydown", skip);
    return () => { window.removeEventListener("wheel", skip); window.removeEventListener("keydown", skip); };
  }, [phase, finish]);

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
    if (autoTimer.current) clearTimeout(autoTimer.current);
    controls.current.forEach((c) => c.stop());
    shooterOpacity.set(1); shooterDrop.set(0); emAppear.set(1); emScale.set(1);
    dragStart.current = { x: e.clientX, y: e.clientY };
    setDragging(true);
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
  };
  const onMove = (e: React.PointerEvent) => {
    if (phase === "done" && L && e.pointerType === "mouse") {
      const rect = rootRef.current!.getBoundingClientRect();
      const dx = e.clientX - rect.left - emX.get();
      const dy = e.clientY - rect.top - emY.get();
      aimLight((Math.atan2(dy, dx) * 180) / Math.PI);
      return;
    }
    if (!dragStart.current || released.current || !L) return;
    const d = e.clientY - dragStart.current.y;
    const any = Math.hypot(e.clientX - dragStart.current.x, e.clientY - dragStart.current.y);
    pull.set(Math.min(MAX_PULL, Math.max(0, Math.max(d, any * 0.6) * 0.9)));
  };
  const onUp = () => {
    if (!dragStart.current) return;
    dragStart.current = null;
    if (pull.get() > 22) release();
    else autoDraw();
  };

  const spots = L?.mobile ? MOBILE_SPOTS : DESKTOP_SPOTS;
  const cardList = L?.mobile ? MOBILE_CARDS.map((i) => CARDS[i]) : CARDS;
  const cardScale = L ? (L.mobile ? 1 : Math.min(Math.max(L.s, 0.8), 1.08)) : 1;
  const done = phase === "done";
  const showShooter = !atLeast(phase, "logo");
  const k = L ? (L.mobile ? 0.6 : L.s) : 1;

  return (
    <section
      ref={rootRef}
      className={`relative h-[100svh] min-h-[620px] select-none overflow-hidden bg-white ${
        phase === "aim" ? (dragging ? "cursor-grabbing" : "cursor-grab") : ""
      }`}
      onPointerDown={onDown}
      onPointerMove={onMove}
      onPointerUp={onUp}
      onPointerCancel={onUp}
      style={{ touchAction: phase === "aim" ? "none" : "auto" }}
      aria-label="Sociops Media introduction"
    >
      {L && (
        <>
          {/* ── Shooter: bow at the bottom + flying arrow ───────────── */}
          {showShooter && (
            <motion.div
              className="pointer-events-none absolute left-0 top-0"
              style={{ x: L.bow.x, y: L.bow.y, opacity: shooterOpacity }}
            >
              <motion.div style={{ y: shooterDrop }}>
                <div style={{ transform: `rotate(${L.angle}deg) scale(${L.s})`, transformOrigin: "0 0" }}>
                  <svg width="140" height="270" viewBox="-70 -135 140 270" className="absolute -left-[70px] -top-[135px] overflow-visible drop-shadow-[0_10px_14px_rgba(11,11,15,0.28)]">
                    <motion.path d={string} stroke="#0B0B0F" strokeWidth="1.6" fill="none" opacity="0.7" />
                    <motion.path d={limb} stroke="#0B0B0F" strokeWidth="8" fill="none" strokeLinecap="round" />
                    <rect x="11" y="-24" width="17" height="48" rx="6" fill="#6A2FD8" />
                    <rect x="11" y="-24" width="17" height="4" rx="2" fill="#FFFFFF" opacity="0.3" />
                  </svg>
                  <motion.div className="absolute -top-[13px] left-0" style={{ x: arrowX, opacity: flyOpacity }}>
                    <div className="drop-shadow-[0_8px_8px_rgba(11,11,15,0.25)]"><ArrowSvg /></div>
                  </motion.div>
                </div>
              </motion.div>
            </motion.div>
          )}

          {/* ── House lights + spotlight ─────────────────────────────── */}
          <motion.div className="pointer-events-none absolute inset-0 z-[15] bg-ink" style={{ opacity: dim }} />
          <Spotlight lamp={L.lamp} target={L.center} radius={L.logoBig * 0.66} beam={beam} lampIn={lampIn} W={size!.W} H={size!.H} k={k} />

          {/* impact ring */}
          {phase === "hit" && (
            <motion.div
              className="pointer-events-none absolute z-20 rounded-full border-2 border-violet"
              style={{ left: L.board.x, top: L.board.y, width: BOARD_R * 2 * L.s, height: BOARD_R * 2 * L.s, marginLeft: -BOARD_R * L.s, marginTop: -BOARD_R * L.s }}
              initial={{ scale: 0.4, opacity: 0.9 }}
              animate={{ scale: 1.8, opacity: 0 }}
              transition={{ duration: 0.8, ease: EASE_OUT }}
            />
          )}

          {/* pull hint */}
          {phase === "aim" && !dragging && (
            <motion.p
              className="pointer-events-none absolute left-1/2 -translate-x-1/2 whitespace-nowrap text-center text-xs font-semibold uppercase tracking-[0.2em] text-ink/40"
              style={{ top: L.bow.y + 118 * L.s }}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9, duration: 0.8, ease: EASE_OUT }}
            >
              Pull down &amp; release
            </motion.p>
          )}

          {/* ── Work cards glide out from behind the logo ───────────────── */}
          {atLeast(phase, "burst") &&
            cardList.map((card, i) => {
              const spot = spots[i];
              const W = size!.W, H = size!.H;
              return (
                <motion.div
                  key={`${card.name}-${i}`}
                  className="absolute left-0 top-0 z-10 hover:z-[12]"
                  initial={{ x: L.center.x, y: L.center.y, scale: 0.3, opacity: 0, rotate: 0 }}
                  animate={{ x: W / 2 + spot.x * W, y: H / 2 + spot.y * H, scale: cardScale, opacity: 1, rotate: spot.r }}
                  transition={{ duration: 1.3, ease: [0.16, 1, 0.3, 1], delay: 0.05 + i * 0.07, opacity: { duration: 0.5, delay: 0.05 + i * 0.07 } }}
                >
                  <Link
                    href="/portfolio"
                    className="group block -translate-x-1/2 -translate-y-1/2"
                    aria-label={`${card.name}: see our work`}
                    tabIndex={done ? 0 : -1}
                  >
                    <motion.div
                      animate={{ y: [0, -12, 0], rotate: [0, i % 2 ? 1.2 : -1.2, 0] }}
                      transition={{ duration: 5.5 + (i % 3) * 0.9, repeat: Infinity, ease: "easeInOut", delay: 1.4 + i * 0.35 }}
                    >
                      <motion.div
                        whileHover={{ scale: 1.08 }}
                        whileTap={{ scale: 1.02 }}
                        transition={{ type: "spring", stiffness: 260, damping: 22 }}
                      >
                        <HeroCard card={card} />
                      </motion.div>
                    </motion.div>
                  </Link>
                </motion.div>
              );
            })}

          {/* ── Emblem: dartboard that becomes the logo ─────────────────── */}
          <motion.div className="pointer-events-none absolute left-0 top-0 z-20" style={{ x: emX, y: emY }}>
            <motion.div className="absolute" style={{ width: emD, height: emD, left: emHalf, top: emHalf, scale: emScale, opacity: emAppear }}>
              <motion.div className="absolute inset-0 rounded-full" style={{ boxShadow: boardShadow }} />
              <Emblem morph={morph} angle={lightAngle} glint={glint} shine={shine} quiver={quiver} arrow={stuck}
                className="absolute inset-0 h-full w-full" />
            </motion.div>
          </motion.div>

          {/* ── Headline ─────────────────────────────────────────────── */}
          {done && (
            <div
              className="absolute inset-x-0 z-30 mx-auto flex max-w-[720px] flex-col items-center px-5 text-center"
              style={{ top: L.logoFinal.y + L.logoFinal.d / 2 + (L.mobile ? 14 : 22) }}
            >
              <motion.p
                initial={{ opacity: 0, letterSpacing: "0.4em" }} animate={{ opacity: 1, letterSpacing: "0.24em" }}
                transition={{ delay: 0.2, duration: 1.2, ease: EASE_OUT }}
                className="font-display text-xs font-extrabold uppercase text-ink sm:text-sm"
              >
                Sociops <span className="text-violet">Media</span>
              </motion.p>
              <h1 className="mt-4 text-[2.4rem] font-extrabold leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl">
                {["Marketing that", "hits the target."].map((line, li) => (
                  <span key={line} className="block overflow-hidden pb-[0.08em]">
                    <motion.span
                      className={`block ${li ? "text-violet" : ""}`}
                      initial={{ y: "110%" }}
                      animate={{ y: 0 }}
                      transition={{ delay: 0.3 + li * 0.12, duration: 1, ease: EASE_OUT }}
                    >
                      {line}
                    </motion.span>
                  </span>
                ))}
              </h1>
              <motion.p
                initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6, duration: 0.9, ease: EASE_OUT }}
                className="mt-4 max-w-lg text-base leading-relaxed text-ink/60 sm:text-lg"
              >
                Social media, performance ads, content and websites, planned and run by one team to bring you customers, not just likes.
              </motion.p>
              <motion.div
                initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.75, duration: 0.9, ease: EASE_OUT }}
                className="mt-7 flex w-full flex-row justify-center gap-2.5 sm:w-auto sm:gap-3"
              >
                <Link href="/contact" className="group inline-flex flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-full metal-violet px-4 py-3.5 text-sm font-semibold text-white shadow-[0_12px_28px_-10px_rgba(106,47,216,0.7)] transition duration-500 ease-out hover:-translate-y-0.5 hover:shadow-[0_18px_36px_-12px_rgba(106,47,216,0.8)] sm:flex-none sm:px-7 sm:text-[15px]">
                  <span className="sm:hidden">Free growth plan</span>
                  <span className="hidden sm:inline">Get a free growth plan</span>
                  <ArrowRight className="size-4 transition-transform duration-500 group-hover:translate-x-1" />
                </Link>
                <Link href="/portfolio" className="inline-flex flex-1 items-center justify-center whitespace-nowrap rounded-full bg-ink px-4 py-3.5 text-sm font-semibold text-white shadow-[0_12px_28px_-10px_rgba(11,11,15,0.7)] transition duration-500 ease-out hover:-translate-y-0.5 sm:flex-none sm:px-7 sm:text-[15px]">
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
              className="absolute right-5 top-5 z-40 rounded-full bg-white px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-ink/60 shadow-card ring-1 ring-ink/8 transition hover:text-ink"
            >
              Skip intro
            </motion.button>
          )}
          {done && (
            <motion.button
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.4, duration: 0.8 }}
              onClick={start}
              className="absolute bottom-6 left-6 z-30 hidden items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-semibold text-ink/55 shadow-card ring-1 ring-ink/8 transition hover:text-ink md:inline-flex"
            >
              <RotateCcw className="size-3.5" /> Replay
            </motion.button>
          )}
          {done && !L.mobile && (
            <motion.a
              href="#what-we-do"
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.5, duration: 0.8 }}
              className="absolute bottom-7 left-1/2 z-30 hidden -translate-x-1/2 flex-col items-center gap-2 text-xs font-medium text-ink/45 lg:flex"
            >
              <span className="flex h-9 w-6 justify-center rounded-full border-2 border-ink/25 pt-1.5">
                <motion.span className="h-2 w-1 rounded-full bg-ink/40" animate={{ y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }} />
              </span>
              Scroll to explore
            </motion.a>
          )}
        </>
      )}
    </section>
  );
}
