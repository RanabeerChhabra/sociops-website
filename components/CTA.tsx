"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ArrowRight, Mail, Phone } from "lucide-react";

export default function CTA() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section
      style={{
        padding: "80px max(24px, calc((100% - 1200px) / 2)) 120px",
      }}
    >
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 40 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7 }}
        style={{
          background: "linear-gradient(135deg, rgba(124,58,237,0.15) 0%, rgba(37,99,235,0.15) 100%)",
          border: "1px solid rgba(124,58,237,0.3)",
          borderRadius: "28px",
          padding: "clamp(48px, 8vw, 80px) clamp(32px, 6vw, 80px)",
          textAlign: "center",
          position: "relative",
          overflow: "hidden",
          maxWidth: "1200px",
          margin: "0 auto",
        }}
      >
        {/* Background glow */}
        <div
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%,-50%)",
            width: "80%",
            height: "300px",
            background: "radial-gradient(ellipse, rgba(124,58,237,0.15) 0%, transparent 70%)",
            pointerEvents: "none",
          }}
        />
        {/* Top shimmer */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: "1px",
            background: "linear-gradient(90deg, transparent, rgba(124,58,237,0.6), rgba(37,99,235,0.6), transparent)",
          }}
        />

        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          style={{
            fontSize: "12px",
            fontWeight: "600",
            color: "#A855F7",
            letterSpacing: "0.12em",
            textTransform: "uppercase",
            marginBottom: "20px",
          }}
        >
          Ready to grow?
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.3 }}
          style={{
            fontSize: "clamp(32px, 5vw, 56px)",
            fontWeight: "900",
            letterSpacing: "-0.03em",
            lineHeight: "1.1",
            marginBottom: "20px",
          }}
        >
          Let&apos;s build something{" "}
          <span className="gradient-text">extraordinary.</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          style={{
            fontSize: "17px",
            color: "rgba(255,255,255,0.5)",
            maxWidth: "480px",
            margin: "0 auto 48px",
            lineHeight: "1.65",
          }}
        >
          Drop us a message and we&apos;ll get back to you within 24 hours.
          No commitment required.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          style={{
            display: "flex",
            gap: "16px",
            flexWrap: "wrap",
            justifyContent: "center",
            marginBottom: "40px",
          }}
        >
          <a
            href="mailto:sociopsmedia@gmail.com"
            className="btn-primary"
            style={{ fontSize: "15px" }}
          >
            <Mail size={16} />
            Email Us
            <ArrowRight size={16} />
          </a>
          <a
            href="tel:+919810144807"
            className="btn-outline"
            style={{ fontSize: "15px" }}
          >
            <Phone size={16} />
            Call Us
          </a>
        </motion.div>

        {/* Contact details */}
        <div
          style={{
            display: "flex",
            gap: "32px",
            justifyContent: "center",
            flexWrap: "wrap",
          }}
        >
          {[
            { label: "Email", value: "sociopsmedia@gmail.com" },
            { label: "Phone", value: "+91 98101 44807" },
            { label: "Website", value: "sociopsmedia.com" },
          ].map((c) => (
            <div key={c.label} style={{ textAlign: "center" }}>
              <div style={{ fontSize: "11px", color: "rgba(255,255,255,0.3)", letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: "4px" }}>
                {c.label}
              </div>
              <div style={{ fontSize: "13px", color: "rgba(255,255,255,0.6)", fontWeight: "500" }}>
                {c.value}
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
