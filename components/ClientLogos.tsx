"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const clients = [
  "Baraati Inc",
  "Classique Events",
  "La Mia Bakery",
  "NRI Advisors",
  "House of Games",
  "PBO Consulting",
  "Osaiz International",
  "Blu Saalz",
  "Amaranta",
  "Over & Above",
  "Bling It On",
  "Vaadhaiyan",
  "Kaistal Events",
  "Riso Event",
  "Petal Drop Weddings",
  "Wedding Curator",
  "Black Rider Production",
  "Bersh Studio",
  "PLOT",
  "weevr",
];

export default function ClientLogos() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  const doubled = [...clients, ...clients];

  return (
    <section
      style={{
        padding: "80px 0",
        position: "relative",
        overflow: "hidden",
        borderTop: "1px solid #1E1E35",
        borderBottom: "1px solid #1E1E35",
      }}
    >
      {/* Fades on edges */}
      <div
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          bottom: 0,
          width: "180px",
          background: "linear-gradient(90deg, #08080E, transparent)",
          zIndex: 10,
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "absolute",
          right: 0,
          top: 0,
          bottom: 0,
          width: "180px",
          background: "linear-gradient(270deg, #08080E, transparent)",
          zIndex: 10,
          pointerEvents: "none",
        }}
      />

      <motion.div
        ref={ref}
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : {}}
        transition={{ duration: 0.8 }}
      >
        <p
          style={{
            textAlign: "center",
            fontSize: "12px",
            fontWeight: "600",
            color: "rgba(255,255,255,0.25)",
            letterSpacing: "0.12em",
            textTransform: "uppercase",
            marginBottom: "36px",
          }}
        >
          Trusted by 50+ brands globally
        </p>

        {/* Marquee track */}
        <div style={{ overflow: "hidden" }}>
          <div
            className="animate-marquee"
            style={{
              display: "flex",
              gap: "0",
              width: "max-content",
            }}
          >
            {doubled.map((name, i) => (
              <div
                key={i}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  padding: "0 40px",
                  whiteSpace: "nowrap",
                  fontSize: "14px",
                  fontWeight: "600",
                  color: "rgba(255,255,255,0.35)",
                  letterSpacing: "0.03em",
                  gap: "40px",
                }}
              >
                {name}
                <span
                  style={{
                    width: "4px",
                    height: "4px",
                    borderRadius: "50%",
                    background: "rgba(124,58,237,0.5)",
                    display: "inline-block",
                    marginLeft: "40px",
                  }}
                />
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
