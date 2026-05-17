"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

const reels = [
  { src: "/videos/party.mp4", label: "Wedding Party" },
  { src: "/videos/music.mp4", label: "Artist Reel" },
  { src: "/videos/corbett.mp4", label: "Jim Corbett Wedding" },
  { src: "/videos/decor.mp4", label: "Wedding Decor" },
  { src: "/videos/steal.mp4", label: "Wedding Ideas" },
  { src: "/videos/sangeet2.mp4", label: "Sangeet" },
  { src: "/videos/bts.mp4", label: "Behind the Scenes" },
  { src: "/videos/promise.mp4", label: "Wedding Moments" },
];

function ReelCard({ src, label }: { src: string; label: string }) {
  const [hovered, setHovered] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        flexShrink: 0,
        width: "200px",
        height: "340px",
        borderRadius: "16px",
        overflow: "hidden",
        position: "relative",
        border: "1px solid #1E1E35",
        cursor: "pointer",
        transition: "transform 0.3s ease",
        transform: hovered ? "scale(1.04)" : "scale(1)",
      }}
    >
      <video
        ref={videoRef}
        src={src}
        autoPlay
        muted
        loop
        playsInline
        style={{ width: "100%", height: "100%", objectFit: "cover" }}
      />
      <div style={{
        position: "absolute", bottom: 0, left: 0, right: 0,
        padding: "12px",
        background: "linear-gradient(to top, rgba(8,8,14,0.9) 0%, transparent 100%)",
        opacity: hovered ? 1 : 0,
        transition: "opacity 0.3s ease",
      }}>
        <span style={{ fontSize: "11px", fontWeight: "700", color: "#fff", letterSpacing: "0.04em" }}>{label}</span>
      </div>
    </div>
  );
}

export default function ReelStrip() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  const doubled = [...reels, ...reels];

  return (
    <section ref={ref} style={{ padding: "100px 0", overflow: "hidden", position: "relative" }}>
      <div style={{
        position: "absolute", top: "50%", left: "50%",
        transform: "translate(-50%,-50%)",
        width: "800px", height: "400px",
        background: "radial-gradient(ellipse, rgba(37,99,235,0.06) 0%, transparent 70%)",
        pointerEvents: "none",
      }} />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
        style={{
          textAlign: "center", marginBottom: "48px",
          padding: "0 max(24px, calc((100% - 1200px) / 2))",
        }}
      >
        <div style={{
          display: "inline-block",
          background: "rgba(37,99,235,0.1)",
          border: "1px solid rgba(37,99,235,0.25)",
          borderRadius: "100px",
          padding: "6px 16px",
          fontSize: "12px", fontWeight: "600",
          color: "#3B82F6", letterSpacing: "0.08em",
          textTransform: "uppercase" as const, marginBottom: "16px",
        }}>
          Content We Create
        </div>
        <h2 style={{
          fontSize: "clamp(28px, 4vw, 48px)",
          fontWeight: "800", letterSpacing: "-0.035em",
          lineHeight: "1.08",
        }}>
          Reels that{" "}
          <span className="gradient-text">stop the scroll</span>
        </h2>
      </motion.div>

      {/* Scrolling reel row */}
      <div style={{ overflow: "hidden" }}>
        <div style={{
          display: "flex",
          gap: "16px",
          animation: "marquee 35s linear infinite",
          width: "max-content",
          paddingLeft: "16px",
        }}>
          {doubled.map((r, i) => (
            <ReelCard key={i} src={r.src} label={r.label} />
          ))}
        </div>
      </div>
    </section>
  );
}
