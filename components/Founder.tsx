"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Image from "next/image";

const expertise = ["Digital Strategy", "Brand Building", "Lead Generation", "Web Development", "Social Media", "AI Marketing"];

export default function Founder() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section ref={ref} style={{ padding: "0 max(24px, calc((100% - 1200px) / 2)) 120px", position: "relative" }}>
      {/* Background glow */}
      <div style={{
        position: "absolute", top: "50%", left: "50%",
        transform: "translate(-50%,-50%)",
        width: "700px", height: "500px",
        background: "radial-gradient(ellipse, rgba(124,58,237,0.07) 0%, transparent 70%)",
        pointerEvents: "none",
      }} />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
        style={{ textAlign: "center", marginBottom: "56px" }}
      >
        <div className="tag-pill" style={{ display: "inline-flex" }}>The Founder</div>
        <h2 style={{
          fontSize: "clamp(32px, 5vw, 52px)",
          fontWeight: "800", letterSpacing: "-0.035em", lineHeight: "1.08",
        }}>
          Meet the person{" "}
          <span className="gradient-text">behind the work</span>
        </h2>
      </motion.div>

      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.15 }}
          style={{
            background: "#0F0F1A",
            border: "1px solid #1E1E35",
            borderRadius: "24px",
            overflow: "hidden",
            display: "grid",
            gridTemplateColumns: "420px 1fr",
            position: "relative",
          }}
        >
          {/* Top accent line */}
          <div style={{
            position: "absolute", top: 0, left: 0, right: 0, height: "2px",
            background: "linear-gradient(90deg, #7C3AED, #2563EB, transparent)",
            zIndex: 1,
          }} />

          {/* Photo side */}
          <div style={{ position: "relative", minHeight: "520px", overflow: "hidden" }}>
            <Image
              src="/images/ranabeer.jpg"
              alt="Ranabeer Chhabra"
              fill
              style={{ objectFit: "cover", objectPosition: "top center" }}
            />
            {/* Gradient overlay on right side */}
            <div style={{
              position: "absolute", inset: 0,
              background: "linear-gradient(to right, transparent 60%, #0F0F1A 100%)",
            }} />
            {/* Bottom overlay */}
            <div style={{
              position: "absolute", bottom: 0, left: 0, right: 0, height: "120px",
              background: "linear-gradient(to top, #0F0F1A 0%, transparent 100%)",
            }} />

            {/* Social icons on photo */}
            <div style={{
              position: "absolute", bottom: "28px", left: "28px",
              display: "flex", gap: "10px", zIndex: 2,
            }}>
              {[
                { label: "IN", href: "https://www.linkedin.com/in/ranabeerchhabra/", title: "LinkedIn" },
                { label: "IG", href: "https://www.instagram.com/ranabeer_c/", title: "Instagram" },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={s.title}
                  style={{
                    width: "40px", height: "40px",
                    background: "rgba(15,15,26,0.85)",
                    backdropFilter: "blur(12px)",
                    border: "1px solid rgba(124,58,237,0.35)",
                    borderRadius: "10px",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: "11px", fontWeight: "800",
                    color: "#A855F7", textDecoration: "none",
                    letterSpacing: "0.02em",
                    transition: "all 0.2s",
                  }}
                >
                  {s.label}
                </a>
              ))}
            </div>
          </div>

          {/* Content side */}
          <div style={{ padding: "52px 52px 48px", display: "flex", flexDirection: "column", justifyContent: "center" }}>
            <div style={{
              fontSize: "11px", fontWeight: "700", color: "#A855F7",
              letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "12px",
            }}>
              Founder & CEO
            </div>

            <h3 style={{
              fontSize: "clamp(28px, 3.5vw, 44px)",
              fontWeight: "800", letterSpacing: "-0.04em",
              lineHeight: "1.05", marginBottom: "20px",
            }}>
              Ranabeer Chhabra
            </h3>

            <p style={{
              fontSize: "15px", color: "rgba(255,255,255,0.55)",
              lineHeight: "1.78", marginBottom: "16px", maxWidth: "480px",
            }}>
              Ranabeer founded Sociops Media with a clear conviction — most agencies optimise for looking good, not delivering results. He flipped that.
            </p>
            <p style={{
              fontSize: "15px", color: "rgba(255,255,255,0.55)",
              lineHeight: "1.78", marginBottom: "32px", maxWidth: "480px",
            }}>
              With deep expertise in digital psychology, modern marketing, and brand-building, he&apos;s led 50+ brand transformations across India and internationally — from luxury weddings to Series-A startups to global consulting firms.
            </p>

            {/* Expertise tags */}
            <div style={{ marginBottom: "32px" }}>
              <div style={{ fontSize: "11px", fontWeight: "700", color: "rgba(255,255,255,0.3)", letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: "14px" }}>
                Expertise
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                {expertise.map((e) => (
                  <span key={e} style={{
                    fontSize: "12px", fontWeight: "600",
                    color: "rgba(255,255,255,0.6)",
                    background: "rgba(255,255,255,0.05)",
                    border: "1px solid rgba(255,255,255,0.1)",
                    borderRadius: "8px",
                    padding: "5px 12px",
                  }}>
                    {e}
                  </span>
                ))}
              </div>
            </div>

            {/* Stats row */}
            <div style={{ display: "flex", gap: "40px", paddingTop: "28px", borderTop: "1px solid #1E1E35" }}>
              {[
                { num: "50+", label: "Brands Built" },
                { num: "3+", label: "Years Running" },
                { num: "10+", label: "Industries" },
              ].map((s) => (
                <div key={s.label}>
                  <div style={{
                    fontSize: "28px", fontWeight: "800", letterSpacing: "-0.04em",
                    background: "linear-gradient(135deg, #A855F7, #3B82F6)",
                    WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
                  }}>
                    {s.num}
                  </div>
                  <div style={{ fontSize: "11px", color: "rgba(255,255,255,0.35)", fontWeight: "600", letterSpacing: "0.04em", textTransform: "uppercase" }}>
                    {s.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
