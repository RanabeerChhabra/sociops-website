"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ExternalLink, ArrowRight } from "lucide-react";
import Link from "next/link";

const projects = [
  {
    title: "Baraati Inc.",
    category: "Web Development",
    result: "2× Traffic Growth",
    desc: "Full website, SEO & copywriting for one of India's most recognised wedding planners.",
    tag: "Wedding & Events",
    color: "#7C3AED",
    link: "https://www.baraati-inc.com/",
  },
  {
    title: "NRI Advisors",
    category: "Web Development",
    result: "Global Reach",
    desc: "Corporate website for India's largest NRI advisory firm, built for a global audience.",
    tag: "Consulting",
    color: "#2563EB",
    link: "https://thenriadvisors.com/",
  },
  {
    title: "House of Games",
    category: "Web Dev + Social Media",
    result: "Brand Launch",
    desc: "Website, complete digital identity and Instagram strategy for an experiential gaming brand.",
    tag: "Entertainment",
    color: "#7C3AED",
    link: null,
  },
  {
    title: "Osaiz International",
    category: "Website + Lead Gen",
    result: "High-ROI Campaigns",
    desc: "Website, multi-channel ad campaigns & landing page for a premium online handbag brand.",
    tag: "E-commerce",
    color: "#2563EB",
    link: null,
  },
  {
    title: "PBO Plus Consulting",
    category: "Web Development",
    result: "Professional Identity",
    desc: "Clean, trust-focused website for a manufacturing-focused consulting firm since 2008.",
    tag: "Consulting",
    color: "#7C3AED",
    link: "https://pboplus.com/",
  },
  {
    title: "Petal Drop Weddings",
    category: "Web Development",
    result: "Luxury Brand Online",
    desc: "Elegant website for a premium destination wedding planner featuring venues across India.",
    tag: "Wedding & Events",
    color: "#2563EB",
    link: "https://www.petaldropevents.com/",
  },
];

function ProjectCard({ project, index }: { project: typeof projects[0]; index: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.55, delay: (index % 3) * 0.1 }}
      style={{
        background: "#0F0F1A",
        border: "1px solid #1E1E35",
        borderRadius: "20px",
        padding: "30px",
        display: "flex",
        flexDirection: "column",
        gap: "14px",
        position: "relative",
        overflow: "hidden",
        cursor: project.link ? "pointer" : "default",
      }}
      whileHover={{
        y: -5,
        borderColor: project.color + "50",
        boxShadow: `0 24px 60px ${project.color}18`,
        transition: { duration: 0.25 },
      }}
      onClick={() => project.link && window.open(project.link, "_blank")}
    >
      <div style={{
        position: "absolute", top: 0, left: 0, right: 0, height: "2px",
        background: `linear-gradient(90deg, ${project.color}, transparent)`,
      }} />

      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
        <span style={{
          fontSize: "10px", fontWeight: "700",
          color: project.color,
          background: `${project.color}14`,
          border: `1px solid ${project.color}28`,
          borderRadius: "100px",
          padding: "3px 10px",
          letterSpacing: "0.06em",
          textTransform: "uppercase" as const,
        }}>
          {project.tag}
        </span>
        <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
          <span style={{
            fontSize: "11px", fontWeight: "700", color: "#A855F7",
            background: "rgba(168,85,247,0.1)",
            borderRadius: "100px", padding: "3px 10px",
          }}>
            {project.result}
          </span>
          {project.link && (
            <ExternalLink size={13} style={{ color: "rgba(255,255,255,0.3)", flexShrink: 0 }} />
          )}
        </div>
      </div>

      <div>
        <h3 style={{ fontSize: "19px", fontWeight: "700", letterSpacing: "-0.025em", marginBottom: "3px" }}>
          {project.title}
        </h3>
        <p style={{ fontSize: "11px", color: "rgba(255,255,255,0.3)", fontWeight: "600", letterSpacing: "0.04em" }}>
          {project.category}
        </p>
      </div>

      <p style={{ fontSize: "13px", color: "rgba(255,255,255,0.48)", lineHeight: "1.68", flex: 1 }}>
        {project.desc}
      </p>
    </motion.div>
  );
}

export default function Portfolio() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section id="portfolio" style={{ padding: "120px max(24px, calc((100% - 1200px) / 2))", position: "relative" }}>
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
        style={{ textAlign: "center", marginBottom: "64px" }}
      >
        <div className="tag-pill" style={{ display: "inline-flex", color: "#3B82F6", background: "rgba(37,99,235,0.1)", borderColor: "rgba(37,99,235,0.25)" }}>
          Our Work
        </div>
        <h2 style={{
          fontSize: "clamp(32px, 5vw, 54px)",
          fontWeight: "700",
          letterSpacing: "-0.035em",
          lineHeight: "1.08",
          marginBottom: "16px",
        }}>
          Work that{" "}
          <span className="gradient-text">speaks for itself</span>
        </h2>
        <p style={{ color: "rgba(255,255,255,0.42)", fontSize: "16px", maxWidth: "440px", margin: "0 auto", lineHeight: "1.7" }}>
          Real brands. Real results. Click any card with a link to see the live site.
        </p>
      </motion.div>

      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(340px, 1fr))",
        gap: "20px",
        maxWidth: "1200px",
        margin: "0 auto 48px",
      }}>
        {projects.map((p, i) => <ProjectCard key={p.title} project={p} index={i} />)}
      </div>

      <div style={{ textAlign: "center" }}>
        <Link href="/portfolio" className="btn-outline">
          See All 15 Projects
          <ArrowRight size={15} />
        </Link>
      </div>
    </section>
  );
}
