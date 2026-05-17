"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const testimonials = [
  { quote: "Working with Sociops Media helped Classique Events elevate its digital presence with modern branding and a premium online experience.", name: "Team Classique Events", company: "Classique Events" },
  { quote: "The team at Sociops Media understood the luxury wedding space perfectly and delivered creatives that truly resonated with our audience.", name: "Management", company: "Baraati Inc." },
  { quote: "Our website and branding finally reflected the quality of our products thanks to the incredible work done by Sociops Media.", name: "Founder", company: "La Mia Bakery" },
  { quote: "Professional, efficient, and highly creative — Sociops Media delivered beyond expectations for PBO Plus Consulting.", name: "Team", company: "PBO Plus Consulting" },
  { quote: "The branding direction and social media strategy created by Sociops Media gave our company a far stronger identity online.", name: "Team", company: "Over and Above" },
  { quote: "Their team brought elegance and sophistication into every design element they created for us.", name: "Management", company: "Amaranta" },
  { quote: "Fast turnaround, strong communication, and outstanding execution — working with Sociops Media was a seamless experience.", name: "Team", company: "Osaaez" },
  { quote: "The digital campaigns and creatives designed by Sociops Media significantly improved our online engagement.", name: "Marketing Team", company: "Blu Saalz" },
  { quote: "Sociops Media created a website experience that perfectly represented the professionalism of NRI Advisors.", name: "Leadership Team", company: "NRI Advisors" },
  { quote: "Creative, detail-oriented, and incredibly easy to work with. Their team consistently exceeded expectations.", name: "Team", company: "Bling It On" },
  { quote: "The website and digital assets developed for House of Games perfectly captured the fun and energy of our brand.", name: "Founder", company: "House of Games" },
  { quote: "Sociops Media understood our vision immediately and transformed it into a premium digital identity.", name: "Team", company: "Vaadhaiyan" },
  { quote: "Their creativity and execution quality rival agencies much larger in scale.", name: "Management", company: "Kaistal Events" },
  { quote: "Every deliverable was handled with professionalism and precision. We truly valued the experience of working with Sociops Media.", name: "Team", company: "Riso Events" },
  { quote: "The branding and social media direction provided by Sociops Media helped us stand out in a competitive market.", name: "Team", company: "Petal Drop Weddings" },
  { quote: "Their team consistently brought fresh, innovative ideas while still understanding our brand identity perfectly.", name: "Team", company: "Classique Events" },
  { quote: "Working with Sociops Media felt more like collaborating with an in-house creative team than an external agency.", name: "Team", company: "Over and Above" },
  { quote: "From website development to digital strategy, the entire process was smooth, professional, and results-driven.", name: "Team", company: "PBO Plus Consulting" },
  { quote: "The quality of visuals and branding delivered by Sociops Media added tremendous value to our online presence.", name: "Management", company: "Blu Saalz" },
  { quote: "Their ability to combine modern aesthetics with strategic branding made a huge difference for our company.", name: "Team", company: "Petal Drop Weddings" },
];

const colors = ["#7C3AED", "#2563EB", "#7C3AED", "#2563EB", "#7C3AED"];

function TestimonialCard({ t, color }: { t: typeof testimonials[0]; color: string }) {
  return (
    <div style={{
      flexShrink: 0,
      width: "360px",
      background: "#0F0F1A",
      border: "1px solid #1E1E35",
      borderRadius: "20px",
      padding: "28px",
      display: "flex",
      flexDirection: "column",
      gap: "16px",
      position: "relative",
      overflow: "hidden",
    }}>
      <div style={{
        position: "absolute", top: 0, left: 0, right: 0, height: "2px",
        background: `linear-gradient(90deg, ${color}, transparent)`,
      }} />
      <p style={{
        fontSize: "14px",
        lineHeight: "1.72",
        color: "rgba(255,255,255,0.65)",
        fontStyle: "italic",
        flex: 1,
      }}>
        &ldquo;{t.quote}&rdquo;
      </p>
      <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
        <div style={{
          width: "38px", height: "38px",
          borderRadius: "50%",
          background: `linear-gradient(135deg, ${color}, ${color}70)`,
          display: "flex", alignItems: "center", justifyContent: "center",
          fontWeight: "700", fontSize: "15px", flexShrink: 0,
        }}>
          {t.company[0]}
        </div>
        <div>
          <div style={{ fontWeight: "700", fontSize: "13px" }}>{t.name}</div>
          <div style={{ fontSize: "11px", color: color, fontWeight: "600" }}>{t.company}</div>
        </div>
      </div>
    </div>
  );
}

function MarqueeRow({ items, reverse }: { items: typeof testimonials; reverse?: boolean }) {
  const doubled = [...items, ...items];
  return (
    <div style={{ overflow: "hidden", width: "100%" }}>
      <div style={{
        display: "flex",
        gap: "20px",
        animation: `marquee${reverse ? "Reverse" : ""} 40s linear infinite`,
        width: "max-content",
      }}>
        {doubled.map((t, i) => (
          <TestimonialCard key={i} t={t} color={colors[i % colors.length]} />
        ))}
      </div>
    </div>
  );
}

export default function Testimonials() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  const row1 = testimonials.slice(0, 10);
  const row2 = testimonials.slice(10, 20);

  return (
    <section style={{ padding: "120px 0", position: "relative", overflow: "hidden" }}>
      <style>{`
        @keyframes marqueeReverse {
          0% { transform: translateX(-50%); }
          100% { transform: translateX(0); }
        }
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>

      {/* Background glow */}
      <div style={{
        position: "absolute", top: "50%", left: "50%",
        transform: "translate(-50%,-50%)",
        width: "700px", height: "400px",
        background: "radial-gradient(ellipse, rgba(124,58,237,0.07) 0%, transparent 70%)",
        pointerEvents: "none",
      }} />

      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
        style={{ textAlign: "center", marginBottom: "64px", padding: "0 max(24px, calc((100% - 1200px) / 2))" }}
      >
        <div style={{
          display: "inline-block",
          background: "rgba(124,58,237,0.1)",
          border: "1px solid rgba(124,58,237,0.25)",
          borderRadius: "100px",
          padding: "6px 16px",
          fontSize: "12px",
          fontWeight: "600",
          color: "#A855F7",
          letterSpacing: "0.08em",
          textTransform: "uppercase",
          marginBottom: "20px",
        }}>
          Client Love
        </div>
        <h2 style={{
          fontSize: "clamp(32px, 5vw, 52px)",
          fontWeight: "800",
          letterSpacing: "-0.03em",
          lineHeight: "1.1",
          marginBottom: "16px",
        }}>
          What our clients{" "}
          <span className="gradient-text">actually say</span>
        </h2>
        <p style={{
          color: "rgba(255,255,255,0.45)",
          fontSize: "16px",
          maxWidth: "460px",
          margin: "0 auto",
          lineHeight: "1.65",
        }}>
          No fluff. Real feedback from 20+ business owners who saw real results.
        </p>
      </motion.div>

      <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
        <MarqueeRow items={row1} />
        <MarqueeRow items={row2} reverse />
      </div>
    </section>
  );
}
