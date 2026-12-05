"use client";

import { motion } from "framer-motion";
import { TrendingUp, Users, Target } from "lucide-react";
import { Button, Container, Eyebrow } from "@/components/ui";
import AutoVideo from "@/components/AutoVideo";
import { stats } from "@/lib/content";

const ease = [0.22, 1, 0.36, 1] as const;

const chips = [
  { icon: TrendingUp, value: "2× traffic", label: "Baraati Inc.", pos: "left-[-8%] top-[14%]" },
  { icon: Users, value: "8,780+ followers", label: "Wedding Curator", pos: "right-[-6%] top-[46%]" },
  { icon: Target, value: "50+ leads", label: "per campaign", pos: "left-[10%] -bottom-[4%]" },
];

export default function Hero() {
  return (
    <section className="ink-glow relative overflow-hidden pt-28 text-white sm:pt-36 lg:pt-40">
      {/* subtle grid texture */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            "linear-gradient(rgb(255 255 255 / 0.6) 1px, transparent 1px), linear-gradient(90deg, rgb(255 255 255 / 0.6) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
          maskImage: "radial-gradient(ellipse 70% 60% at 50% 30%, black, transparent)",
        }}
      />

      <Container className="relative grid items-center gap-14 pb-16 lg:grid-cols-[1.05fr_1fr] lg:gap-10 lg:pb-24">
        {/* Copy */}
        <div>
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease }}>
            <Eyebrow dark>Digital marketing agency<span className="hidden sm:inline"> · New Delhi</span></Eyebrow>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease }}
            className="mt-6 text-[2.6rem] font-extrabold leading-[1.02] tracking-tight sm:text-6xl lg:text-[4.4rem]"
          >
            Marketing that turns attention into <span className="text-gradient-light">growth.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease }}
            className="mt-6 max-w-xl text-lg leading-relaxed text-white/70"
          >
            We plan, create and run your entire digital marketing: social media, performance ads, content and
            websites. More of the right people find you, trust you and buy from you.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3, ease }}
            className="mt-9 flex flex-col gap-3 sm:flex-row"
          >
            <Button href="/contact" arrow>Get a free growth plan</Button>
            <Button href="/portfolio" variant="ghost-dark">See our work</Button>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="mt-6 text-sm text-white/45"
          >
            We reply within 24 hours · No commitment required
          </motion.p>
        </div>

        {/* Visual: reel collage with result chips */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.2, ease }}
          className="relative mx-auto w-full max-w-[520px]"
        >
          <div className="grid grid-cols-3 items-center gap-3 sm:gap-4">
            <div className="aspect-[9/16] overflow-hidden rounded-2xl ring-1 ring-white/15 sm:rounded-3xl">
              <AutoVideo name="mehendi" label="Mehendi reel" />
            </div>
            <div className="aspect-[9/16] -translate-y-6 scale-110 overflow-hidden rounded-2xl shadow-2xl shadow-violet/30 ring-1 ring-white/20 sm:rounded-3xl">
              <AutoVideo name="kaistal" label="Destination wedding reel" />
            </div>
            <div className="aspect-[9/16] overflow-hidden rounded-2xl ring-1 ring-white/15 sm:rounded-3xl">
              <AutoVideo name="promise" label="Portrait reel" />
            </div>
          </div>

          {chips.map((c, i) => (
            <motion.div
              key={c.value}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 + i * 0.15, duration: 0.5 }}
              className={`absolute ${c.pos} hidden items-center gap-3 rounded-2xl bg-white px-4 py-3 text-ink shadow-xl shadow-ink/30 sm:flex`}
            >
              <span className="grid size-9 place-items-center rounded-xl brand-gradient text-white">
                <c.icon className="size-4" />
              </span>
              <span className="leading-tight">
                <span className="block font-display text-[15px] font-bold">{c.value}</span>
                <span className="block text-xs text-ink/55">{c.label}</span>
              </span>
            </motion.div>
          ))}
        </motion.div>
      </Container>

      {/* Stats strip */}
      <div className="relative border-t border-white/10 bg-white/[0.03] backdrop-blur">
        <Container className="grid grid-cols-2 divide-white/10 lg:grid-cols-4 lg:divide-x">
          {stats.map((s) => (
            <div key={s.label} className="px-2 py-7 lg:px-8">
              <div className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">{s.value}</div>
              <div className="mt-1 text-sm text-white/55">{s.label}</div>
            </div>
          ))}
        </Container>
      </div>
    </section>
  );
}
