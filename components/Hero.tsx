"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

// Mobile-check hook
function useIsMobile() {
  const [mobile, setMobile] = useState(false);
  useEffect(() => {
    const check = () => setMobile(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);
  return mobile;
}

const words = ["Dominate", "Convert", "Scale", "Win"];

const leftVideos = ["/videos/mehendi2.mp4", "/videos/promise.mp4", "/videos/haldi.mp4"];
const centerVideos = ["/videos/wedding.mp4", "/videos/vows.mp4", "/videos/sangeet.mp4"];
const rightVideos = ["/videos/kaistal.mp4", "/videos/corbett.mp4", "/videos/bts.mp4"];

function VideoColumn({ srcs, delay = 0 }: { srcs: string[]; delay?: number }) {
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => {
      const interval = setInterval(() => {
        setIdx((i) => (i + 1) % srcs.length);
      }, 8000);
      return () => clearInterval(interval);
    }, delay);
    return () => clearTimeout(timer);
  }, [srcs.length, delay]);

  return (
    <div style={{ position: "relative", overflow: "hidden", height: "100%" }}>
      <AnimatePresence mode="sync">
        <motion.video
          key={srcs[idx]}
          src={srcs[idx]}
          autoPlay
          muted
          loop={false}
          playsInline
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.2 }}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            display: "block",
            position: "absolute",
            inset: 0,
          }}
          onEnded={() => setIdx((i) => (i + 1) % srcs.length)}
        />
      </AnimatePresence>
    </div>
  );
}

export default function Hero() {
  const [wordIdx, setWordIdx] = useState(0);
  const wordRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const isMobile = useIsMobile();

  useEffect(() => {
    wordRef.current = setInterval(() => {
      setWordIdx((i) => (i + 1) % words.length);
    }, 2200);
    return () => { if (wordRef.current) clearInterval(wordRef.current); };
  }, []);

  return (
    <section style={{
      position: "relative",
      height: "100vh",
      minHeight: isMobile ? "600px" : "680px",
      overflow: "hidden",
      display: "grid",
      gridTemplateColumns: isMobile ? "1fr" : "1fr 1.5fr 1fr",
    }}>
      {/* Left video panel — hidden on mobile */}
      {!isMobile && (
        <div style={{ position: "relative", overflow: "hidden" }}>
          <VideoColumn srcs={leftVideos} delay={0} />
          <div style={{
            position: "absolute", inset: 0,
            background: "linear-gradient(to right, rgba(8,8,14,0.25) 0%, rgba(8,8,14,0.55) 100%)",
            zIndex: 1,
          }} />
        </div>
      )}

      {/* Center panel — video + text overlay */}
      <div style={{ position: "relative", overflow: "hidden" }}>
        <VideoColumn srcs={centerVideos} delay={2000} />
        <div style={{
          position: "absolute", inset: 0, zIndex: 1,
          background: isMobile
            ? "rgba(8,8,14,0.75)"
            : "linear-gradient(to bottom, rgba(8,8,14,0.72) 0%, rgba(8,8,14,0.58) 40%, rgba(8,8,14,0.82) 100%)",
        }} />
        <div style={{
          position: "absolute", inset: 0, zIndex: 2,
          display: "flex", flexDirection: "column",
          alignItems: "center", justifyContent: "center",
          padding: "40px 32px", textAlign: "center",
        }}>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            style={{
              display: "inline-flex", alignItems: "center", gap: "8px",
              background: "rgba(124,58,237,0.18)",
              border: "1px solid rgba(124,58,237,0.35)",
              borderRadius: "100px",
              padding: "6px 16px",
              fontSize: "11px", fontWeight: "700",
              color: "#A855F7", letterSpacing: "0.1em",
              textTransform: "uppercase" as const, marginBottom: "24px",
            }}
          >
            <span style={{ width: "6px", height: "6px", borderRadius: "50%", background: "#A855F7", display: "inline-block" }} />
            Global Digital Agency
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            style={{
              fontSize: "clamp(36px, 5.5vw, 80px)",
              fontWeight: "800",
              letterSpacing: "-0.04em",
              lineHeight: "1.0",
              marginBottom: "24px",
              color: "#ffffff",
            }}
          >
            Your Brand.<br />
            <AnimatePresence mode="wait">
              <motion.span
                key={wordIdx}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.4 }}
                className="gradient-text"
              >
                {words[wordIdx]}.
              </motion.span>
            </AnimatePresence>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            style={{
              fontSize: "clamp(13px, 1.6vw, 16px)",
              color: "rgba(255,255,255,0.65)",
              maxWidth: "340px",
              lineHeight: "1.65",
              marginBottom: "32px",
            }}
          >
            Social media, lead gen, web development & AI-powered campaigns — built to drive real, measurable growth.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 1.0 }}
            style={{ display: "flex", gap: "12px", flexWrap: "wrap", justifyContent: "center" }}
          >
            <Link href="/portfolio" className="btn-primary" style={{ fontSize: "14px", padding: "12px 28px" }}>
              View Our Work <ArrowRight size={15} />
            </Link>
            <Link href="/contact" className="btn-outline" style={{ fontSize: "14px", padding: "12px 28px" }}>
              Get Started
            </Link>
          </motion.div>
        </div>
      </div>

      {/* Right video panel — hidden on mobile */}
      {!isMobile && (
        <div style={{ position: "relative", overflow: "hidden" }}>
          <VideoColumn srcs={rightVideos} delay={4000} />
          <div style={{
            position: "absolute", inset: 0, zIndex: 1,
            background: "linear-gradient(to left, rgba(8,8,14,0.25) 0%, rgba(8,8,14,0.55) 100%)",
          }} />
        </div>
      )}

      {/* Bottom fade */}
      <div style={{
        position: "absolute", bottom: 0, left: 0, right: 0, height: "140px",
        background: "linear-gradient(to top, #08080E 0%, transparent 100%)",
        zIndex: 5, gridColumn: "1 / -1",
      }} />

      {/* Stats bar — centred across all three columns */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 1.2 }}
        style={{
          position: "absolute", bottom: "32px", left: 0, right: 0,
          display: "flex", justifyContent: "center",
          zIndex: 6,
          pointerEvents: "none",
        }}
      >
        <div style={{
          display: "flex", gap: "clamp(20px, 4vw, 48px)",
          background: "rgba(8,8,14,0.55)",
          backdropFilter: "blur(20px)",
          border: "1px solid rgba(255,255,255,0.08)",
          borderRadius: "100px",
          padding: "14px 36px",
          whiteSpace: "nowrap",
          pointerEvents: "auto",
        }}>
          {[
            { num: "50+", label: "Clients" },
            { num: "2×", label: "Avg Traffic" },
            { num: "3+", label: "Years Active" },
            { num: "10+", label: "Industries" },
          ].map((s) => (
            <div key={s.label} style={{ textAlign: "center" }}>
              <div style={{ fontSize: "20px", fontWeight: "800", letterSpacing: "-0.03em", color: "#fff" }}>{s.num}</div>
              <div style={{ fontSize: "10px", color: "rgba(255,255,255,0.4)", fontWeight: "600", letterSpacing: "0.06em", textTransform: "uppercase" as const }}>{s.label}</div>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
