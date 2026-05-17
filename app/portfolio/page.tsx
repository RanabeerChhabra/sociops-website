"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CTA from "@/components/CTA";
import CursorGlow from "@/components/CursorGlow";
import { ExternalLink } from "lucide-react";
import { useIsMobile } from "@/hooks/useIsMobile";

const allProjects = [
  {
    title: "Baraati Inc.",
    category: "Web Development",
    industry: "Wedding & Events",
    result: "2× Traffic Growth",
    desc: "Full website design, development, SEO & copywriting for one of India's most recognised wedding planning companies — Taj Exotica, Oberoi Udaipur and more.",
    services: ["Web Dev", "SEO", "Copywriting"],
    color: "#7C3AED",
    filter: "web",
    link: "https://www.baraati-inc.com/",
  },
  {
    title: "NRI Advisors",
    category: "Web Development",
    industry: "Consulting",
    result: "Global Reach",
    desc: "Professional corporate website for one of India's largest NRI advisory firms, designed to serve a global client audience.",
    services: ["Web Dev", "UI/UX", "SEO"],
    color: "#2563EB",
    filter: "web",
    link: "https://thenriadvisors.com/",
  },
  {
    title: "House of Games",
    category: "Web Dev + Social Media",
    industry: "Entertainment",
    result: "Brand Launch",
    desc: "Complete website, digital identity and Instagram strategy for an entertainment brand offering carnival, party and sports games.",
    services: ["Web Dev", "Social Media", "Branding"],
    color: "#7C3AED",
    filter: "web",
    link: null,
  },
  {
    title: "Osaiz International",
    category: "Website + Lead Gen",
    industry: "E-commerce",
    result: "High-ROI Campaigns",
    desc: "Website, multi-channel Facebook & Google campaigns plus a high-converting landing page for a premium online handbag brand.",
    services: ["Web Dev", "Lead Gen", "Ad Creative"],
    color: "#2563EB",
    filter: "web",
    link: null,
  },
  {
    title: "PBO Plus Consulting",
    category: "Web Development",
    industry: "Consulting",
    result: "Professional Identity",
    desc: "Results-focused website for a manufacturing consulting firm — 'Turn Operational Challenges Into Sustainable Growth.'",
    services: ["Web Dev", "UI/UX"],
    color: "#7C3AED",
    filter: "web",
    link: "https://pboplus.com/",
  },
  {
    title: "Petal Drop Weddings",
    category: "Web Development",
    industry: "Wedding & Events",
    result: "Luxury Brand Online",
    desc: "Elegant website for a premium destination wedding planner — venue consultation, artist management, decor and more.",
    services: ["Web Dev", "UI/UX"],
    color: "#2563EB",
    filter: "web",
    link: "https://www.petaldropevents.com/",
  },
  {
    title: "La Mia Bakery",
    category: "Web Development",
    industry: "Food & Beverage",
    result: "Brand Online",
    desc: "Warm, artisan website for a premium bakery brand, combining storytelling with a clean, appetising user experience.",
    services: ["Web Dev", "Copywriting"],
    color: "#7C3AED",
    filter: "web",
    link: "https://www.bakerylamia.com/",
  },
  {
    title: "Classique Events",
    category: "Web Development",
    industry: "Wedding & Events",
    result: "Premium Presence",
    desc: "High-end website for a premium event company — showcasing their portfolio, services and memorable event experiences.",
    services: ["Web Dev", "UI/UX"],
    color: "#2563EB",
    filter: "web",
    link: "https://www.instagram.com/classiqueevents_/",
  },
  {
    title: "PLOT",
    category: "Web Development",
    industry: "Tech / SaaS",
    result: "Clean Launch",
    desc: "Minimal, high-performance platform website designed to communicate complex features with simple, clear UX.",
    services: ["Web Dev", "UI/UX"],
    color: "#7C3AED",
    filter: "web",
    link: null,
  },
  {
    title: "Shrine Events",
    category: "Social Media Marketing",
    industry: "Wedding & Events",
    result: "Brand Presence",
    desc: "Social media management and content strategy for Shrine Events India — elegant storytelling across platforms.",
    services: ["Social Media", "Content"],
    color: "#2563EB",
    filter: "social",
    link: "https://www.instagram.com/shrineeventsindia/",
  },
  {
    title: "Wedding Curator",
    category: "Social Media Management",
    industry: "Wedding & Events",
    result: "8,780+ Followers",
    desc: "Instagram management and content strategy for a luxury destination wedding planner and designer.",
    services: ["Social Media", "Content"],
    color: "#7C3AED",
    filter: "social",
    link: null,
  },
  {
    title: "Black Rider Production",
    category: "Lead Gen + Content",
    industry: "Events",
    result: "Qualified Leads",
    desc: "Lead generation campaigns and content creation for one of India's biggest event management and production companies.",
    services: ["Lead Gen", "Content"],
    color: "#2563EB",
    filter: "ads",
    link: null,
  },
  {
    title: "Riso Events",
    category: "Social Media Marketing",
    industry: "Wedding & Events",
    result: "Audience Growth",
    desc: "Social media strategy, content creation and community management for a growing events and wedding brand.",
    services: ["Social Media", "Content"],
    color: "#7C3AED",
    filter: "social",
    link: "https://www.instagram.com/riso_events/",
  },
  {
    title: "Vaadhaiyan Events",
    category: "Social Media Marketing",
    industry: "Wedding & Events",
    result: "Brand Building",
    desc: "Full social media management and content strategy for a vibrant Indian events company celebrating life's milestones.",
    services: ["Social Media", "Content"],
    color: "#2563EB",
    filter: "social",
    link: null,
  },
  {
    title: "Kaistal Events",
    category: "Social Media Marketing",
    industry: "Wedding & Events",
    result: "Digital Presence",
    desc: "Social media marketing and content creation helping Kaistal Events grow their online presence and reach.",
    services: ["Social Media", "Content"],
    color: "#7C3AED",
    filter: "social",
    link: "https://www.instagram.com/kaistal_events_/",
  },
];

const filters = [
  { label: "All Projects", value: "all" },
  { label: "Web Development", value: "web" },
  { label: "Social Media", value: "social" },
  { label: "Lead Generation", value: "ads" },
];

export default function PortfolioPage() {
  const [active, setActive] = useState("all");
  const isMobile = useIsMobile();
  const filtered = active === "all" ? allProjects : allProjects.filter((p) => p.filter === active);

  return (
    <>
      <CursorGlow />
      <Navbar />
      <main style={{ paddingTop: "100px" }}>
        {/* Hero */}
        <section style={{
          padding: "80px max(24px, calc((100% - 1200px) / 2)) 80px",
          position: "relative", overflow: "hidden",
        }}>
          <div style={{
            position: "absolute", top: 0, left: "30%",
            width: "600px", height: "400px",
            background: "radial-gradient(circle, rgba(124,58,237,0.1) 0%, transparent 70%)",
            pointerEvents: "none",
          }} />
          <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "1fr auto", gap: "40px", alignItems: "center", maxWidth: "1200px", margin: "0 auto" }}>
            <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
              <div className="tag-pill" style={{ display: "inline-flex" }}>Portfolio</div>
              <h1 style={{
                fontSize: "clamp(40px, 7vw, 76px)",
                fontWeight: "800",
                letterSpacing: "-0.04em",
                lineHeight: "1.05",
                marginBottom: "24px",
              }}>
                Work that{" "}
                <span className="gradient-text">speaks for itself.</span>
              </h1>
              <p style={{ fontSize: "18px", color: "rgba(255,255,255,0.48)", lineHeight: "1.72" }}>
                15 projects across 10+ industries. Real brands, real results — click any card to visit the live site.
              </p>
            </motion.div>

            {/* Quick stats — hidden on mobile, shown inline on desktop */}
            {!isMobile && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.7, delay: 0.2 }}
                style={{ display: "flex", flexDirection: "column", gap: "12px", minWidth: "180px" }}
              >
                {[
                  { num: "15+", label: "Projects delivered", color: "#7C3AED" },
                  { num: "10+", label: "Industries served", color: "#2563EB" },
                  { num: "50+", label: "Happy clients", color: "#7C3AED" },
                ].map((s) => (
                  <div key={s.label} style={{
                    background: "#0F0F1A", border: "1px solid #1E1E35",
                    borderRadius: "14px", padding: "16px 20px",
                    position: "relative", overflow: "hidden",
                  }}>
                    <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: "2px", background: `linear-gradient(90deg, ${s.color}, transparent)` }} />
                    <div style={{ fontSize: "26px", fontWeight: "800", letterSpacing: "-0.04em", background: `linear-gradient(135deg, ${s.color}, ${s.color}80)`, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>{s.num}</div>
                    <div style={{ fontSize: "11px", color: "rgba(255,255,255,0.4)", fontWeight: "600" }}>{s.label}</div>
                  </div>
                ))}
              </motion.div>
            )}

            {/* Mobile stats row */}
            {isMobile && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}
              >
                {[
                  { num: "15+", label: "Projects", color: "#7C3AED" },
                  { num: "10+", label: "Industries", color: "#2563EB" },
                  { num: "50+", label: "Clients", color: "#7C3AED" },
                ].map((s) => (
                  <div key={s.label} style={{
                    background: "#0F0F1A", border: "1px solid #1E1E35",
                    borderRadius: "12px", padding: "12px 16px",
                    position: "relative", overflow: "hidden", flex: "1 1 80px",
                  }}>
                    <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: "2px", background: `linear-gradient(90deg, ${s.color}, transparent)` }} />
                    <div style={{ fontSize: "22px", fontWeight: "800", letterSpacing: "-0.04em", background: `linear-gradient(135deg, ${s.color}, ${s.color}80)`, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>{s.num}</div>
                    <div style={{ fontSize: "10px", color: "rgba(255,255,255,0.4)", fontWeight: "600" }}>{s.label}</div>
                  </div>
                ))}
              </motion.div>
            )}
          </div>
        </section>

        {/* Reel strip */}
        <section style={{ padding: "0 max(24px, calc((100% - 1200px) / 2)) 60px" }}>
          <div style={{
            maxWidth: "1200px", margin: "0 auto",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))",
            gap: "12px",
          }}>
            {[
              { src: "/videos/kaistal.mp4", label: "Kaistal Events" },
              { src: "/videos/bts.mp4", label: "Behind the Scenes" },
              { src: "/videos/music.mp4", label: "Live Music" },
              { src: "/videos/mehendi2.mp4", label: "Mehendi Night" },
            ].map((v, i) => (
              <motion.div
                key={v.src}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                style={{
                  height: "280px",
                  borderRadius: "14px",
                  overflow: "hidden",
                  position: "relative",
                  border: "1px solid #1E1E35",
                  background: "#0F0F1A",
                }}
              >
                <video
                  src={v.src}
                  autoPlay
                  muted
                  loop
                  playsInline
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
                <div style={{
                  position: "absolute", bottom: 0, left: 0, right: 0,
                  padding: "12px 14px",
                  background: "linear-gradient(to top, rgba(8,8,14,0.85) 0%, transparent 100%)",
                }}>
                  <span style={{ fontSize: "11px", fontWeight: "700", color: "rgba(255,255,255,0.7)", letterSpacing: "0.08em", textTransform: "uppercase" }}>{v.label}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Filter */}
        <section style={{ padding: "0 max(24px, calc((100% - 1200px) / 2)) 48px" }}>
          <div style={{ maxWidth: "1200px", margin: "0 auto", display: "flex", gap: "10px", flexWrap: "wrap" }}>
            {filters.map((f) => (
              <button
                key={f.value}
                onClick={() => setActive(f.value)}
                style={{
                  background: active === f.value ? "linear-gradient(135deg, #7C3AED, #2563EB)" : "#0F0F1A",
                  border: active === f.value ? "none" : "1px solid #1E1E35",
                  borderRadius: "100px",
                  padding: "10px 22px",
                  fontSize: "13px",
                  fontWeight: "600",
                  color: active === f.value ? "white" : "rgba(255,255,255,0.48)",
                  cursor: "pointer",
                  transition: "all 0.25s ease",
                }}
              >
                {f.label}
                {f.value === "all" && (
                  <span style={{
                    marginLeft: "8px",
                    background: "rgba(255,255,255,0.15)",
                    borderRadius: "100px",
                    padding: "1px 7px",
                    fontSize: "11px",
                  }}>
                    {allProjects.length}
                  </span>
                )}
              </button>
            ))}
          </div>
        </section>

        {/* Grid */}
        <section style={{ padding: "0 max(24px, calc((100% - 1200px) / 2)) 100px" }}>
          <div style={{
            maxWidth: "1200px", margin: "0 auto",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(340px, 1fr))",
            gap: "20px",
          }}>
            <AnimatePresence mode="popLayout">
              {filtered.map((p, i) => (
                <motion.div
                  key={p.title}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.35, delay: i * 0.03 }}
                  style={{
                    background: "#0F0F1A",
                    border: "1px solid #1E1E35",
                    borderRadius: "20px",
                    padding: "30px",
                    display: "flex", flexDirection: "column", gap: "14px",
                    position: "relative", overflow: "hidden",
                    cursor: p.link ? "pointer" : "default",
                  }}
                  whileHover={{
                    y: -4,
                    borderColor: p.color + "50",
                    boxShadow: `0 20px 50px ${p.color}16`,
                    transition: { duration: 0.22 },
                  }}
                  onClick={() => p.link && window.open(p.link, "_blank")}
                >
                  <div style={{
                    position: "absolute", top: 0, left: 0, right: 0, height: "2px",
                    background: `linear-gradient(90deg, ${p.color}, transparent)`,
                  }} />

                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                    <span style={{
                      fontSize: "10px", fontWeight: "700",
                      color: p.color,
                      background: `${p.color}14`,
                      border: `1px solid ${p.color}28`,
                      borderRadius: "100px",
                      padding: "3px 10px",
                      letterSpacing: "0.06em",
                      textTransform: "uppercase" as const,
                    }}>
                      {p.industry}
                    </span>
                    <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                      <span style={{
                        fontSize: "11px", fontWeight: "700", color: "#A855F7",
                        background: "rgba(168,85,247,0.1)",
                        borderRadius: "100px", padding: "3px 10px",
                      }}>
                        {p.result}
                      </span>
                      {p.link && <ExternalLink size={13} style={{ color: "rgba(255,255,255,0.3)" }} />}
                    </div>
                  </div>

                  <div>
                    <h3 style={{ fontSize: "19px", fontWeight: "700", letterSpacing: "-0.025em", marginBottom: "3px" }}>
                      {p.title}
                    </h3>
                    <p style={{ fontSize: "11px", color: "rgba(255,255,255,0.3)", fontWeight: "600", letterSpacing: "0.04em" }}>
                      {p.category}
                    </p>
                  </div>

                  <p style={{ fontSize: "13px", color: "rgba(255,255,255,0.48)", lineHeight: "1.68", flex: 1 }}>
                    {p.desc}
                  </p>

                  <div style={{ display: "flex", gap: "6px", flexWrap: "wrap" }}>
                    {p.services.map((s) => (
                      <span key={s} style={{
                        fontSize: "11px", color: "rgba(255,255,255,0.3)",
                        background: "#1A1A2E",
                        border: "1px solid #1E1E35",
                        borderRadius: "6px",
                        padding: "3px 9px", fontWeight: "500",
                      }}>
                        {s}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </section>

        <CTA />
      </main>
      <Footer />
    </>
  );
}
