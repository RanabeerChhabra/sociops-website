"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CTA from "@/components/CTA";
import CursorGlow from "@/components/CursorGlow";
import Link from "next/link";
import {
  TrendingUp, Globe, Share2, Search, Pen, Zap, Layers,
  CheckCircle, ArrowRight, Target, BarChart2, Rocket, RefreshCw,
} from "lucide-react";
import { useIsMobile } from "@/hooks/useIsMobile";

const services = [
  {
    icon: TrendingUp,
    title: "Lead Generation",
    subtitle: "Facebook & Google Ads",
    desc: "Stop guessing and start converting. We build laser-targeted paid campaigns on Facebook and Google that reach the right people at the right moment — and turn them into paying clients.",
    features: [
      "50+ guaranteed qualified leads per campaign",
      "Facebook & Instagram ad management",
      "Google Search & Display campaigns",
      "A/B testing and continuous optimisation",
      "Detailed performance reporting",
      "Retargeting and lookalike audiences",
    ],
    color: "#7C3AED",
    stat: "3×",
    statLabel: "avg. lead quality improvement",
    video: "/videos/party.mp4",
  },
  {
    icon: Globe,
    title: "Web Development",
    subtitle: "Design · Development · SEO",
    desc: "Your website is your best salesperson. We build modern, mobile-first websites that are fast, beautiful, and engineered to convert visitors into customers.",
    features: [
      "Custom website design and development",
      "Full on-page and technical SEO",
      "Mobile-responsive across all devices",
      "Backlink research and creation",
      "Speed and performance optimisation",
      "CMS setup for easy content management",
    ],
    color: "#2563EB",
    stat: "2×",
    statLabel: "avg. organic traffic growth",
    video: "/videos/decor.mp4",
  },
  {
    icon: Share2,
    title: "Social Media Management",
    subtitle: "Content · Strategy · Growth",
    desc: "From daily posts to viral reels, we run your social media like a brand that means business. Consistent, on-brand, and built to grow your audience month over month.",
    features: [
      "15–20 posts per month (platform-specific)",
      "5–10 reels and short-form videos",
      "Custom content calendar",
      "Community management and engagement",
      "Brand voice and aesthetic consistency",
      "Monthly analytics and growth reports",
    ],
    color: "#7C3AED",
    stat: "8,780+",
    statLabel: "followers grown for clients",
    video: "/videos/sangeet.mp4",
  },
  {
    icon: Search,
    title: "SEO & Google Ads",
    subtitle: "Organic Visibility · Paid Search",
    desc: "Rank higher, appear faster, dominate your niche. We combine long-term organic SEO strategy with high-performance Google Ads to put your brand in front of people actively searching for what you offer.",
    features: [
      "Keyword research and mapping",
      "On-page and off-page SEO",
      "Google Ads campaign setup",
      "Blog strategy and content planning",
      "Local SEO for India-based businesses",
      "Monthly ranking and traffic reports",
    ],
    color: "#2563EB",
    stat: "Top 3",
    statLabel: "Google rankings for clients",
    video: "/videos/corbett.mp4",
  },
  {
    icon: Pen,
    title: "Content Creation",
    subtitle: "Graphics · Copy · Creatives",
    desc: "Content that stops the scroll. We produce high-quality graphics, ad creatives, and brand copywriting that communicates your message clearly and compellingly.",
    features: [
      "Social media graphics and templates",
      "Ad creative design",
      "Brand copywriting",
      "Email marketing content",
      "Blog writing and SEO articles",
      "Event and campaign creatives",
    ],
    color: "#7C3AED",
    stat: "10×",
    statLabel: "more engagement vs generic content",
    video: "/videos/haldi.mp4",
  },
  {
    icon: Zap,
    title: "AI Marketing",
    subtitle: "Automation · Personalisation · Scale",
    desc: "The future of marketing is AI-powered. We help brands integrate intelligent automation, personalisation at scale, and data-driven campaign optimisation to outpace the competition.",
    features: [
      "AI-driven audience targeting",
      "Automated lead nurturing workflows",
      "Personalised content at scale",
      "Chatbot and AI assistant setup",
      "Predictive analytics integration",
      "Smart campaign optimisation",
    ],
    color: "#2563EB",
    stat: "40%",
    statLabel: "cost reduction vs manual campaigns",
    video: "/videos/music.mp4",
  },
  {
    icon: Layers,
    title: "UI/UX Design",
    subtitle: "Wireframes · Prototypes · Systems",
    desc: "Interfaces that feel intuitive and look stunning. From initial wireframes to polished Figma prototypes, we design experiences that users love and brands are proud of.",
    features: [
      "User research and persona mapping",
      "Wireframes and information architecture",
      "High-fidelity Figma prototypes",
      "Design system creation",
      "Usability testing and iteration",
      "Handoff-ready developer specs",
    ],
    color: "#7C3AED",
    stat: "35%",
    statLabel: "avg. conversion rate lift",
    video: "/videos/steal.mp4",
  },
];

const steps = [
  {
    icon: Target,
    num: "01",
    title: "Discovery & Strategy",
    desc: "We deep-dive into your brand, audience, and competitors to map a clear, data-backed strategy before a single creative is made.",
    color: "#7C3AED",
  },
  {
    icon: Pen,
    num: "02",
    title: "Creative Execution",
    desc: "Our team builds every asset — ads, content, websites, copy — with precision, speed, and an obsession for quality.",
    color: "#2563EB",
  },
  {
    icon: Rocket,
    num: "03",
    title: "Launch & Amplify",
    desc: "We go live across your chosen channels and monitor performance in real-time, making instant adjustments to maximise early results.",
    color: "#7C3AED",
  },
  {
    icon: RefreshCw,
    num: "04",
    title: "Optimise & Scale",
    desc: "Every month we analyse, report, and double down on what's working — compounding your growth over time.",
    color: "#2563EB",
  },
];

function ServiceCard({ s, i }: { s: typeof services[0]; i: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const isMobile = useIsMobile();
  const Icon = s.icon;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: 0.05 }}
      style={{
        background: "#0F0F1A",
        border: "1px solid #1E1E35",
        borderRadius: "24px",
        overflow: "hidden",
        display: "grid",
        gridTemplateColumns: isMobile ? "1fr" : (i % 2 === 0 ? "1fr 340px" : "340px 1fr"),
        position: "relative",
      }}
    >
      {/* Top accent */}
      <div style={{
        position: "absolute", top: 0, left: 0, right: 0, height: "2px",
        background: `linear-gradient(90deg, ${s.color}, transparent)`,
        zIndex: 2,
      }} />

      {/* Mobile video panel (top) */}
      {isMobile && (
        <div style={{ position: "relative", height: "200px", overflow: "hidden", order: 0 }}>
          <video
            src={s.video}
            autoPlay muted loop playsInline
            style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
          />
          <div style={{ position: "absolute", inset: 0, background: `linear-gradient(to bottom, transparent 40%, #0F0F1A 100%)` }} />
        </div>
      )}

      {/* Content block */}
      <div style={{ padding: isMobile ? "24px 20px 28px" : "48px", display: "flex", flexDirection: "column", gap: "24px", order: isMobile ? 1 : (i % 2 === 0 ? 0 : 1) }}>
        {/* Icon + subtitle */}
        <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
          <div style={{
            width: "48px", height: "48px",
            background: `${s.color}18`, borderRadius: "14px",
            display: "flex", alignItems: "center", justifyContent: "center",
            border: `1px solid ${s.color}30`, flexShrink: 0,
          }}>
            <Icon size={20} style={{ color: s.color }} />
          </div>
          <div>
            <p style={{ fontSize: "10px", color: s.color, fontWeight: "700", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "3px" }}>{s.subtitle}</p>
            <h3 style={{ fontSize: "22px", fontWeight: "800", letterSpacing: "-0.025em" }}>{s.title}</h3>
          </div>
        </div>

        <p style={{ fontSize: "14px", color: "rgba(255,255,255,0.52)", lineHeight: "1.78" }}>{s.desc}</p>

        {/* Features */}
        <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
          {s.features.map((f) => (
            <div key={f} style={{ display: "flex", alignItems: "flex-start", gap: "10px" }}>
              <CheckCircle size={14} style={{ color: s.color, marginTop: "2px", flexShrink: 0 }} />
              <span style={{ fontSize: "13px", color: "rgba(255,255,255,0.6)", lineHeight: "1.5" }}>{f}</span>
            </div>
          ))}
        </div>

        {/* Stat + CTA */}
        <div style={{ marginTop: "auto", paddingTop: "24px", borderTop: "1px solid #1E1E35", display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "12px" }}>
          <div>
            <div style={{
              fontSize: "28px", fontWeight: "800", letterSpacing: "-0.04em",
              background: `linear-gradient(135deg, ${s.color}, ${s.color}80)`,
              WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
            }}>{s.stat}</div>
            <div style={{ fontSize: "11px", color: "rgba(255,255,255,0.35)", fontWeight: "500" }}>{s.statLabel}</div>
          </div>
          <Link href="/contact" className="btn-outline" style={{ fontSize: "13px", padding: "10px 22px" }}>
            Get Started <ArrowRight size={13} />
          </Link>
        </div>
      </div>

      {/* Desktop video panel */}
      {!isMobile && (
        <div style={{ position: "relative", overflow: "hidden", minHeight: "340px", order: i % 2 === 0 ? 1 : 0 }}>
          <video
            src={s.video}
            autoPlay muted loop playsInline
            style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
          />
          <div style={{
            position: "absolute", inset: 0,
            background: i % 2 === 0
              ? `linear-gradient(to right, ${s.color}20 0%, transparent 60%)`
              : `linear-gradient(to left, ${s.color}20 0%, transparent 60%)`,
          }} />
          <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: "80px", background: "linear-gradient(to bottom, #0F0F1A 0%, transparent 100%)" }} />
          <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: "80px", background: "linear-gradient(to top, #0F0F1A 0%, transparent 100%)" }} />
        </div>
      )}
    </motion.div>
  );
}

export default function ServicesPage() {
  const processRef = useRef(null);
  const processInView = useInView(processRef, { once: true, margin: "-80px" });

  return (
    <>
      <CursorGlow />
      <Navbar />
      <main style={{ paddingTop: "100px" }}>

        {/* ── Hero ── */}
        <section style={{ padding: "80px max(24px, calc((100% - 1200px) / 2)) 100px", position: "relative", overflow: "hidden" }}>
          <div style={{
            position: "absolute", top: "-60px", right: "5%",
            width: "600px", height: "500px",
            background: "radial-gradient(circle, rgba(37,99,235,0.13) 0%, transparent 70%)",
            pointerEvents: "none",
          }} />
          <div style={{
            position: "absolute", top: "40%", left: "-5%",
            width: "400px", height: "400px",
            background: "radial-gradient(circle, rgba(124,58,237,0.08) 0%, transparent 70%)",
            pointerEvents: "none",
          }} />

          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <div className="tag-pill" style={{ display: "inline-flex", color: "#3B82F6", background: "rgba(37,99,235,0.1)", borderColor: "rgba(37,99,235,0.25)" }}>
              Our Services
            </div>
            <h1 style={{
              fontSize: "clamp(40px, 7vw, 76px)",
              fontWeight: "800", letterSpacing: "-0.04em", lineHeight: "1.03",
              marginBottom: "24px", maxWidth: "800px",
            }}>
              Everything your brand needs to{" "}
              <span className="gradient-text">dominate globally.</span>
            </h1>
            <p style={{ fontSize: "18px", color: "rgba(255,255,255,0.48)", lineHeight: "1.72", maxWidth: "560px", marginBottom: "44px" }}>
              From first click to loyal customer — we own the entire digital journey.
              Every service is built to deliver results you can actually measure.
            </p>

            {/* Stats row */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              style={{ display: "flex", gap: "40px", flexWrap: "wrap" }}
            >
              {[
                { num: "50+", label: "Brands served" },
                { num: "10+", label: "Industries" },
                { num: "7", label: "Core services" },
                { num: "3+", label: "Years running" },
              ].map((s) => (
                <div key={s.label} style={{ borderLeft: "2px solid rgba(124,58,237,0.4)", paddingLeft: "20px" }}>
                  <div style={{ fontSize: "32px", fontWeight: "800", letterSpacing: "-0.04em", background: "linear-gradient(135deg, #A855F7, #3B82F6)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
                    {s.num}
                  </div>
                  <div style={{ fontSize: "12px", color: "rgba(255,255,255,0.4)", fontWeight: "600", textTransform: "uppercase", letterSpacing: "0.06em" }}>
                    {s.label}
                  </div>
                </div>
              ))}
            </motion.div>
          </motion.div>
        </section>

        {/* ── How We Work ── */}
        <section style={{ padding: "0 max(24px, calc((100% - 1200px) / 2)) 100px" }}>
          <motion.div
            ref={processRef}
            initial={{ opacity: 0, y: 20 }}
            animate={processInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            style={{ textAlign: "center", marginBottom: "56px" }}
          >
            <div className="tag-pill" style={{ display: "inline-flex" }}>Our Process</div>
            <h2 style={{ fontSize: "clamp(28px, 4vw, 48px)", fontWeight: "800", letterSpacing: "-0.035em", lineHeight: "1.1" }}>
              How we turn strategy into{" "}
              <span className="gradient-text">real results</span>
            </h2>
          </motion.div>

          <div style={{ maxWidth: "1200px", margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "24px" }}>
            {steps.map((step, i) => {
              const Icon = step.icon;
              return (
                <motion.div
                  key={step.num}
                  initial={{ opacity: 0, y: 30 }}
                  animate={processInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: i * 0.1 }}
                  style={{
                    background: "#0F0F1A",
                    border: "1px solid #1E1E35",
                    borderRadius: "20px",
                    padding: "32px 28px",
                    position: "relative",
                    overflow: "hidden",
                  }}
                >
                  <div style={{
                    position: "absolute", top: 0, left: 0, right: 0, height: "2px",
                    background: `linear-gradient(90deg, ${step.color}, transparent)`,
                  }} />
                  <div style={{
                    position: "absolute", top: "20px", right: "24px",
                    fontSize: "48px", fontWeight: "900", letterSpacing: "-0.04em",
                    color: `${step.color}10`,
                  }}>
                    {step.num}
                  </div>
                  <div style={{
                    width: "44px", height: "44px",
                    background: `${step.color}15`, borderRadius: "12px",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    border: `1px solid ${step.color}30`,
                    marginBottom: "20px",
                  }}>
                    <Icon size={20} style={{ color: step.color }} />
                  </div>
                  <div style={{ fontSize: "11px", color: step.color, fontWeight: "700", letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: "8px" }}>
                    Step {step.num}
                  </div>
                  <h3 style={{ fontSize: "18px", fontWeight: "700", letterSpacing: "-0.02em", marginBottom: "12px" }}>
                    {step.title}
                  </h3>
                  <p style={{ fontSize: "13px", color: "rgba(255,255,255,0.48)", lineHeight: "1.72" }}>
                    {step.desc}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </section>

        {/* ── Services with video panels ── */}
        <section style={{ padding: "0 max(24px, calc((100% - 1200px) / 2)) 100px" }}>
          <div style={{ maxWidth: "1200px", margin: "0 auto", display: "flex", flexDirection: "column", gap: "28px" }}>
            {services.map((s, i) => <ServiceCard key={s.title} s={s} i={i} />)}
          </div>
        </section>

        {/* ── Full-service CTA strip ── */}
        <section style={{ padding: "0 max(24px, calc((100% - 1200px) / 2)) 80px" }}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            style={{
              maxWidth: "1200px", margin: "0 auto",
              background: "linear-gradient(135deg, rgba(124,58,237,0.15) 0%, rgba(37,99,235,0.15) 100%)",
              border: "1px solid rgba(124,58,237,0.3)",
              borderRadius: "24px",
              padding: "52px 60px",
              display: "flex", alignItems: "center", justifyContent: "space-between",
              gap: "32px", flexWrap: "wrap",
              position: "relative", overflow: "hidden",
            }}
          >
            <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: "1px", background: "linear-gradient(90deg, transparent, rgba(124,58,237,0.6), rgba(37,99,235,0.6), transparent)" }} />
            <div>
              <div style={{ fontSize: "12px", fontWeight: "700", color: "#A855F7", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "10px" }}>
                🌍 Not sure which service you need?
              </div>
              <h3 style={{ fontSize: "clamp(22px, 3vw, 32px)", fontWeight: "800", letterSpacing: "-0.03em" }}>
                Let&apos;s build a custom package for you.
              </h3>
              <p style={{ fontSize: "15px", color: "rgba(255,255,255,0.5)", marginTop: "8px" }}>
                Most of our clients run 2–3 services together for maximum impact.
              </p>
            </div>
            <Link href="/contact" className="btn-primary" style={{ whiteSpace: "nowrap", flexShrink: 0 }}>
              Talk to Us <ArrowRight size={15} />
            </Link>
          </motion.div>
        </section>

        <CTA />
      </main>
      <Footer />
    </>
  );
}
