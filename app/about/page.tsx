"use client";

import { motion, useInView, animate } from "framer-motion";
import { useEffect, useRef } from "react";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CTA from "@/components/CTA";
import CursorGlow from "@/components/CursorGlow";
import Link from "next/link";
import { Target, Lightbulb, Users, TrendingUp, ArrowRight, Globe, Zap, Heart } from "lucide-react";
import { useIsMobile } from "@/hooks/useIsMobile";

const values = [
  { icon: Target, title: "Results First", desc: "Every decision tied to one question: does this drive measurable growth for the client?", color: "#7C3AED" },
  { icon: Lightbulb, title: "Creative Strategy", desc: "Data-driven thinking meets genuine creative instinct — that's where great campaigns live.", color: "#2563EB" },
  { icon: Users, title: "Long-Term Partnership", desc: "We don't do one-off projects. We invest in your brand's success as if it were our own.", color: "#7C3AED" },
  { icon: TrendingUp, title: "Constant Growth", desc: "Staying ahead means never getting comfortable. We test, learn, and evolve every month.", color: "#2563EB" },
  { icon: Globe, title: "Global Thinking", desc: "We build brands without borders — from India to the UAE, UK, US and beyond.", color: "#7C3AED" },
  { icon: Zap, title: "Speed & Precision", desc: "Fast execution without cutting corners. Quality at startup pace.", color: "#2563EB" },
];

const industries = [
  "Wedding & Events", "Consulting & Advisory", "E-commerce", "Entertainment",
  "Education & Tech", "Food & Beverage", "Real Estate", "Fashion & Lifestyle",
  "Social Impact", "Startups & SaaS", "Manufacturing", "Health & Wellness",
];

const stats = [
  { value: 50, suffix: "+", label: "Clients Served", sub: "Across India & globally", color: "#7C3AED" },
  { value: 2023, suffix: "", label: "Founded", sub: "And growing every year", color: "#2563EB" },
  { value: 10, suffix: "+", label: "Industries", sub: "From weddings to SaaS", color: "#2563EB" },
  { value: 2, suffix: "×", label: "Avg Traffic Growth", sub: "Per client, within 6 months", color: "#7C3AED" },
];

const milestones = [
  { year: "2023", title: "Founded", desc: "Sociops Media launches with a focus on Indian brands and weddings." },
  { year: "2023", title: "First 10 Clients", desc: "Delivered websites, social media management, and ad campaigns." },
  { year: "2024", title: "International Expansion", desc: "First global clients from UAE, UK, and the US onboarded." },
  { year: "2024", title: "50+ Brands", desc: "Crossed 50 brand transformations across 10+ industries." },
  { year: "2025", title: "AI Integration", desc: "Launched AI-powered marketing services and automation workflows." },
];

function CountUp({ to, suffix, color, inView }: { to: number; suffix: string; color: string; inView: boolean }) {
  const nodeRef = useRef<HTMLSpanElement>(null);
  const hasRun = useRef(false);

  useEffect(() => {
    if (!inView || hasRun.current || !nodeRef.current) return;
    hasRun.current = true;
    const node = nodeRef.current;
    const controls = animate(0, to, {
      duration: 2.2,
      ease: [0.16, 1, 0.3, 1],
      onUpdate(v) {
        node.textContent = Math.round(v) + suffix;
      },
    });
    return () => controls.stop();
  }, [inView, to, suffix]);

  return (
    <span ref={nodeRef} style={{
      fontSize: "clamp(36px, 5vw, 56px)", fontWeight: "800", letterSpacing: "-0.04em",
      background: `linear-gradient(135deg, ${color}, ${color}90)`,
      WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
    }}>
      0{suffix}
    </span>
  );
}

function AnimatedStats() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <div ref={ref} style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(140px, 1fr))", gap: "16px" }}>
      {stats.map((s, i) => (
        <motion.div
          key={s.label}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: i * 0.1 }}
          style={{
            background: "#0F0F1A",
            border: "1px solid #1E1E35",
            borderRadius: "20px",
            padding: "28px 24px",
            position: "relative",
            overflow: "hidden",
          }}
        >
          <div style={{
            position: "absolute", top: 0, left: 0, right: 0, height: "2px",
            background: `linear-gradient(90deg, ${s.color}, transparent)`,
          }} />
          <div style={{
            position: "absolute", top: 0, right: 0,
            width: "100px", height: "100px",
            background: `radial-gradient(circle at top right, ${s.color}20, transparent 70%)`,
            pointerEvents: "none",
          }} />
          <CountUp to={s.value} suffix={s.suffix} color={s.color} inView={inView} />
          <div style={{ fontSize: "13px", fontWeight: "700", color: "rgba(255,255,255,0.75)", marginTop: "6px", marginBottom: "4px" }}>
            {s.label}
          </div>
          <div style={{ fontSize: "11px", color: "rgba(255,255,255,0.35)", fontWeight: "500" }}>
            {s.sub}
          </div>
        </motion.div>
      ))}
    </div>
  );
}

export default function About() {
  const heroRef = useRef(null);
  const heroInView = useInView(heroRef, { once: true });
  const isMobile = useIsMobile();

  return (
    <>
      <CursorGlow />
      <Navbar />
      <main style={{ paddingTop: "100px" }}>

        {/* ── Split Hero ── */}
        <section style={{ padding: "60px max(24px, calc((100% - 1200px) / 2)) 80px", position: "relative", overflow: "hidden" }}>
          <div style={{
            position: "absolute", top: 0, right: "10%",
            width: "600px", height: "600px",
            background: "radial-gradient(circle, rgba(124,58,237,0.1) 0%, transparent 70%)",
            pointerEvents: "none",
          }} />
          <div style={{ maxWidth: "1200px", margin: "0 auto", display: "grid", gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr", gap: isMobile ? "40px" : "80px", alignItems: "center" }}>
            {/* Left — text */}
            <motion.div ref={heroRef} initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }}>
              <div className="tag-pill" style={{ display: "inline-flex" }}>About Us</div>
              <h1 style={{
                fontSize: "clamp(36px, 6vw, 68px)",
                fontWeight: "800", letterSpacing: "-0.04em", lineHeight: "1.04",
                marginBottom: "24px",
              }}>
                Built to help brands{" "}
                <span className="gradient-text">actually win</span> online.
              </h1>
              <p style={{ fontSize: "17px", color: "rgba(255,255,255,0.5)", lineHeight: "1.78", marginBottom: "36px" }}>
                Sociops Media was founded in 2023 with a clear mission: help ambitious brands build a powerful
                digital presence through strategy, creativity, and relentless execution — without borders.
              </p>
              <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
                <Link href="/contact" className="btn-primary">
                  Work With Us <ArrowRight size={15} />
                </Link>
                <Link href="/portfolio" className="btn-outline">
                  See Our Work
                </Link>
              </div>
            </motion.div>

            {/* Right — video grid (hidden on mobile to avoid overflow) */}
            {!isMobile && <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px", height: "460px" }}
            >
              {[
                { src: "/videos/vows.mp4", tall: true },
                { src: "/videos/steal.mp4", tall: false },
                { src: "/videos/decor.mp4", tall: false },
              ].map((v, i) => (
                <div
                  key={v.src}
                  style={{
                    borderRadius: "16px", overflow: "hidden",
                    border: "1px solid #1E1E35",
                    gridRow: i === 0 ? "1 / 3" : "auto",
                    position: "relative",
                  }}
                >
                  <video
                    src={v.src}
                    autoPlay muted loop playsInline
                    style={{ width: "100%", height: "100%", objectFit: "cover" }}
                  />
                  <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(8,8,14,0.5) 0%, transparent 60%)" }} />
                </div>
              ))}
            </motion.div>}
          </div>
        </section>

        {/* ── Story + Animated Stats ── */}
        <section style={{ padding: "0 max(24px, calc((100% - 1200px) / 2)) 100px" }}>
          <div style={{ maxWidth: "1200px", margin: "0 auto", display: "grid", gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr", gap: isMobile ? "40px" : "80px", alignItems: "center" }}>
            {/* Stats grid */}
            <AnimatedStats />

            {/* Story text */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.7 }}
            >
              <h2 style={{ fontSize: "clamp(26px, 3.5vw, 42px)", fontWeight: "800", letterSpacing: "-0.035em", lineHeight: "1.12", marginBottom: "24px" }}>
                The story behind{" "}
                <span className="gradient-text">Sociops Media</span>
              </h2>
              {[
                "Sociops Media was born from a simple observation: most digital agencies focus on looking good over delivering results. We decided to flip that.",
                "Since 2023, we've worked across 10+ industries — from luxury weddings and consulting firms to e-commerce brands and entertainment companies — with one constant: a relentless focus on outcomes.",
                "We operate at the intersection of creativity, technology, and business strategy. That's what makes us different — and why our clients keep growing with us year after year.",
              ].map((p, i) => (
                <p key={i} style={{ fontSize: "15px", color: "rgba(255,255,255,0.52)", lineHeight: "1.82", marginBottom: "16px" }}>
                  {p}
                </p>
              ))}
            </motion.div>
          </div>
        </section>

        {/* ── Founder card ── */}
        <section style={{ padding: "0 max(24px, calc((100% - 1200px) / 2)) 100px" }}>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.7 }}
            style={{
              maxWidth: "1200px", margin: "0 auto",
              background: "#0F0F1A", border: "1px solid #1E1E35", borderRadius: "24px",
              overflow: "hidden",
              display: "grid", gridTemplateColumns: isMobile ? "1fr" : "260px 1fr",
              position: "relative",
            }}
          >
            <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: "2px", background: "linear-gradient(90deg, #7C3AED, #2563EB, transparent)" }} />
            <div style={{ position: "absolute", top: 0, right: 0, width: "400px", height: "300px", background: "radial-gradient(circle at top right, rgba(124,58,237,0.07), transparent 70%)", pointerEvents: "none" }} />

            {/* Photo */}
            <div style={{ position: "relative", overflow: "hidden", minHeight: isMobile ? "240px" : "320px" }}>
              <Image
                src="/images/ranabeer.jpg"
                alt="Ranabeer Chhabra"
                fill
                style={{ objectFit: "cover", objectPosition: "top center" }}
              />
              <div style={{ position: "absolute", inset: 0, background: isMobile ? "linear-gradient(to bottom, transparent 55%, #0F0F1A 100%)" : "linear-gradient(to right, transparent 50%, #0F0F1A 100%)" }} />
              <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, #0F0F1A 0%, transparent 40%)" }} />
            </div>

            {/* Content */}
            <div style={{ padding: isMobile ? "24px 20px 32px" : "44px 48px", display: "flex", flexDirection: "column", justifyContent: "center" }}>
              <div style={{ fontSize: "11px", color: "#A855F7", fontWeight: "700", letterSpacing: "0.1em", textTransform: "uppercase" as const, marginBottom: "10px" }}>
                Founder & CEO
              </div>
              <h3 style={{ fontSize: "clamp(24px, 3vw, 38px)", fontWeight: "800", letterSpacing: "-0.03em", marginBottom: "16px" }}>
                Ranabeer Chhabra
              </h3>
              <p style={{ fontSize: "15px", color: "rgba(255,255,255,0.5)", lineHeight: "1.78", maxWidth: "520px", marginBottom: "24px" }}>
                Ranabeer founded Sociops Media with the vision of creating a new kind of agency — one that thinks like a business, moves like a startup, and delivers like a seasoned team. With deep expertise in digital psychology, modern marketing, and brand-building, he leads every project with a focus on real, measurable outcomes.
              </p>
              <div style={{ display: "flex", gap: "12px" }}>
                {[
                  { label: "LinkedIn", href: "https://www.linkedin.com/in/ranabeerchhabra/" },
                  { label: "Instagram", href: "https://www.instagram.com/ranabeer_c/" },
                ].map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      fontSize: "12px", fontWeight: "700", color: "#A855F7", textDecoration: "none",
                      background: "rgba(168,85,247,0.1)", border: "1px solid rgba(168,85,247,0.3)",
                      borderRadius: "100px", padding: "7px 16px",
                      transition: "all 0.2s",
                    }}
                  >
                    {s.label}
                  </a>
                ))}
              </div>
            </div>
          </motion.div>
        </section>

        {/* ── Timeline / Milestones ── */}
        <section style={{ padding: "0 max(24px, calc((100% - 1200px) / 2)) 100px" }}>
          <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              style={{ marginBottom: "48px", textAlign: "center" }}
            >
              <div className="tag-pill" style={{ display: "inline-flex" }}>Our Journey</div>
              <h2 style={{ fontSize: "clamp(28px, 4vw, 48px)", fontWeight: "800", letterSpacing: "-0.035em", lineHeight: "1.1" }}>
                Growing fast,{" "}
                <span className="gradient-text">on purpose</span>
              </h2>
            </motion.div>

            <div style={{ position: "relative" }}>
              {/* Centre line — desktop only */}
              {!isMobile && <div style={{
                position: "absolute", left: "50%", top: 0, bottom: 0,
                width: "1px", background: "linear-gradient(to bottom, transparent, #1E1E35 10%, #1E1E35 90%, transparent)",
                transform: "translateX(-50%)",
              }} />}

              {/* Left line — mobile only */}
              {isMobile && <div style={{
                position: "absolute", left: "20px", top: 0, bottom: 0,
                width: "1px", background: "linear-gradient(to bottom, transparent, #1E1E35 5%, #1E1E35 95%, transparent)",
              }} />}

              <div style={{ display: "flex", flexDirection: "column", gap: "32px" }}>
                {milestones.map((m, i) => (
                  isMobile ? (
                    /* Mobile: simple left-aligned list with dot */
                    <motion.div
                      key={m.title}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, margin: "-40px" }}
                      transition={{ duration: 0.5, delay: i * 0.05 }}
                      style={{ display: "flex", gap: "16px", alignItems: "flex-start", paddingLeft: "4px" }}
                    >
                      <div style={{ flexShrink: 0, marginTop: "20px", width: "12px", height: "12px", borderRadius: "50%", background: i % 2 === 0 ? "#7C3AED" : "#2563EB", boxShadow: `0 0 10px ${i % 2 === 0 ? "#7C3AED" : "#2563EB"}80`, zIndex: 1 }} />
                      <div style={{ background: "#0F0F1A", border: "1px solid #1E1E35", borderRadius: "16px", padding: "18px 20px", flex: 1 }}>
                        <div style={{ fontSize: "11px", color: i % 2 === 0 ? "#A855F7" : "#3B82F6", fontWeight: "700", letterSpacing: "0.08em", marginBottom: "6px" }}>{m.year}</div>
                        <h3 style={{ fontSize: "15px", fontWeight: "700", marginBottom: "6px" }}>{m.title}</h3>
                        <p style={{ fontSize: "13px", color: "rgba(255,255,255,0.45)", lineHeight: "1.6" }}>{m.desc}</p>
                      </div>
                    </motion.div>
                  ) : (
                    /* Desktop: alternating left/right */
                    <motion.div
                      key={m.title}
                      initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, margin: "-40px" }}
                      transition={{ duration: 0.6 }}
                      style={{ display: "grid", gridTemplateColumns: "1fr 40px 1fr", gap: "24px", alignItems: "center" }}
                    >
                      <div style={{ textAlign: "right", ...(i % 2 !== 0 ? { visibility: "hidden" } : {}) }}>
                        <div style={{ background: "#0F0F1A", border: "1px solid #1E1E35", borderRadius: "16px", padding: "20px 24px", display: "inline-block", textAlign: "left" }}>
                          <div style={{ fontSize: "11px", color: "#A855F7", fontWeight: "700", letterSpacing: "0.08em", marginBottom: "6px" }}>{m.year}</div>
                          <h3 style={{ fontSize: "16px", fontWeight: "700", marginBottom: "6px" }}>{m.title}</h3>
                          <p style={{ fontSize: "13px", color: "rgba(255,255,255,0.45)", lineHeight: "1.6" }}>{m.desc}</p>
                        </div>
                      </div>
                      <div style={{ display: "flex", justifyContent: "center" }}>
                        <div style={{ width: "12px", height: "12px", borderRadius: "50%", background: i % 2 === 0 ? "#7C3AED" : "#2563EB", boxShadow: `0 0 12px ${i % 2 === 0 ? "#7C3AED" : "#2563EB"}80`, flexShrink: 0 }} />
                      </div>
                      <div style={{ ...(i % 2 === 0 ? { visibility: "hidden" } : {}) }}>
                        <div style={{ background: "#0F0F1A", border: "1px solid #1E1E35", borderRadius: "16px", padding: "20px 24px", display: "inline-block" }}>
                          <div style={{ fontSize: "11px", color: "#3B82F6", fontWeight: "700", letterSpacing: "0.08em", marginBottom: "6px" }}>{m.year}</div>
                          <h3 style={{ fontSize: "16px", fontWeight: "700", marginBottom: "6px" }}>{m.title}</h3>
                          <p style={{ fontSize: "13px", color: "rgba(255,255,255,0.45)", lineHeight: "1.6" }}>{m.desc}</p>
                        </div>
                      </div>
                    </motion.div>
                  )
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── Values ── */}
        <section style={{ padding: "0 max(24px, calc((100% - 1200px) / 2)) 100px" }}>
          <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              style={{ marginBottom: "40px", textAlign: "center" }}
            >
              <div className="tag-pill" style={{ display: "inline-flex" }}>Our Values</div>
              <h2 style={{ fontSize: "clamp(28px, 4vw, 44px)", fontWeight: "800", letterSpacing: "-0.035em" }}>
                What we stand for
              </h2>
              <p style={{ fontSize: "15px", color: "rgba(255,255,255,0.4)", marginTop: "10px" }}>The principles that guide every decision we make.</p>
            </motion.div>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: "16px" }}>
              {values.map((v, i) => {
                const Icon = v.icon;
                return (
                  <motion.div
                    key={v.title}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-40px" }}
                    transition={{ duration: 0.5, delay: i * 0.07 }}
                    whileHover={{ y: -4, borderColor: v.color + "40", boxShadow: `0 16px 40px ${v.color}12`, transition: { duration: 0.2 } }}
                    style={{ background: "#0F0F1A", border: "1px solid #1E1E35", borderRadius: "20px", padding: "28px 24px", position: "relative", overflow: "hidden" }}
                  >
                    <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: "2px", background: `linear-gradient(90deg, ${v.color}, transparent)` }} />
                    <div style={{
                      width: "44px", height: "44px",
                      background: `${v.color}14`, borderRadius: "12px",
                      display: "flex", alignItems: "center", justifyContent: "center",
                      border: `1px solid ${v.color}25`,
                      marginBottom: "16px",
                    }}>
                      <Icon size={20} style={{ color: v.color }} />
                    </div>
                    <h3 style={{ fontSize: "16px", fontWeight: "700", marginBottom: "10px" }}>{v.title}</h3>
                    <p style={{ fontSize: "13px", color: "rgba(255,255,255,0.42)", lineHeight: "1.72" }}>{v.desc}</p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ── Reels ── */}
        <section style={{ padding: "0 max(24px, calc((100% - 1200px) / 2)) 100px" }}>
          <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              style={{ marginBottom: "32px" }}
            >
              <h2 style={{ fontSize: "clamp(24px, 3.5vw, 40px)", fontWeight: "800", letterSpacing: "-0.03em", marginBottom: "8px" }}>
                Our work, <span className="gradient-text">in motion</span>
              </h2>
              <p style={{ fontSize: "14px", color: "rgba(255,255,255,0.4)" }}>Real client reels — shot, edited, and delivered by Sociops Media.</p>
            </motion.div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))", gap: "16px" }}>
              {[
                { src: "/videos/haldi.mp4", label: "Haldi" },
                { src: "/videos/mehendi.mp4", label: "Mehendi" },
                { src: "/videos/sangeet.mp4", label: "Sangeet" },
                { src: "/videos/wedding.mp4", label: "Wedding" },
                { src: "/videos/promise.mp4", label: "Promise" },
                { src: "/videos/corbett.mp4", label: "Destination" },
              ].map((v, i) => (
                <motion.div
                  key={v.src}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.07 }}
                  whileHover={{ scale: 1.02, transition: { duration: 0.2 } }}
                  style={{
                    borderRadius: "16px", overflow: "hidden", height: "300px",
                    position: "relative", border: "1px solid #1E1E35", background: "#0F0F1A",
                  }}
                >
                  <video src={v.src} autoPlay muted loop playsInline style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                  <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, padding: "16px", background: "linear-gradient(to top, rgba(8,8,14,0.85) 0%, transparent 100%)" }}>
                    <span style={{ fontSize: "11px", fontWeight: "700", color: "rgba(255,255,255,0.8)", letterSpacing: "0.08em", textTransform: "uppercase" as const }}>{v.label}</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Industries ── */}
        <section style={{ padding: "0 max(24px, calc((100% - 1200px) / 2)) 100px" }}>
          <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              style={{ marginBottom: "32px" }}
            >
              <h2 style={{ fontSize: "clamp(28px, 4vw, 44px)", fontWeight: "800", letterSpacing: "-0.035em", marginBottom: "10px" }}>
                Industries we&apos;ve worked in
              </h2>
              <p style={{ fontSize: "15px", color: "rgba(255,255,255,0.4)" }}>No niche is too specialised. No market too complex.</p>
            </motion.div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
              {industries.map((ind, i) => (
                <motion.span
                  key={ind}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.35, delay: i * 0.04 }}
                  whileHover={{ borderColor: "rgba(124,58,237,0.5)", color: "rgba(255,255,255,0.85)" }}
                  style={{
                    background: "#0F0F1A", border: "1px solid #1E1E35",
                    borderRadius: "100px", padding: "10px 20px",
                    fontSize: "13px", fontWeight: "500",
                    color: "rgba(255,255,255,0.55)",
                    cursor: "default", transition: "all 0.2s",
                  }}
                >
                  {ind}
                </motion.span>
              ))}
            </div>
          </div>
        </section>

        {/* ── Global presence strip ── */}
        <section style={{ padding: "0 max(24px, calc((100% - 1200px) / 2)) 100px" }}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            style={{
              maxWidth: "1200px", margin: "0 auto",
              background: "linear-gradient(135deg, rgba(124,58,237,0.12) 0%, rgba(37,99,235,0.12) 100%)",
              border: "1px solid rgba(124,58,237,0.25)",
              borderRadius: "24px",
              padding: "52px 60px",
              display: "flex", alignItems: "center", justifyContent: "space-between",
              gap: "40px", flexWrap: "wrap",
              position: "relative", overflow: "hidden",
            }}
          >
            <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: "1px", background: "linear-gradient(90deg, transparent, rgba(124,58,237,0.6), rgba(37,99,235,0.6), transparent)" }} />
            <div>
              <div style={{ fontSize: "32px", marginBottom: "12px" }}>🌍</div>
              <h3 style={{ fontSize: "clamp(22px, 3vw, 32px)", fontWeight: "800", letterSpacing: "-0.03em", marginBottom: "12px" }}>
                Based in India. Working globally.
              </h3>
              <p style={{ fontSize: "15px", color: "rgba(255,255,255,0.5)", maxWidth: "480px", lineHeight: "1.72" }}>
                Our team operates from New Delhi but serves clients in the UAE, UK, US, Singapore, and beyond.
                Time zones are no barrier when results are the priority.
              </p>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              {["🇮🇳 India", "🇦🇪 UAE", "🇬🇧 United Kingdom", "🇺🇸 United States", "🌏 & More"].map((flag) => (
                <div key={flag} style={{
                  fontSize: "14px", fontWeight: "600",
                  color: "rgba(255,255,255,0.7)",
                  background: "rgba(255,255,255,0.05)",
                  border: "1px solid rgba(255,255,255,0.08)",
                  borderRadius: "100px",
                  padding: "8px 18px",
                }}>
                  {flag}
                </div>
              ))}
            </div>
          </motion.div>
        </section>

        <CTA />
      </main>
      <Footer />
    </>
  );
}
