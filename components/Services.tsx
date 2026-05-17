"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";
import { TrendingUp, Globe, Share2, Search, Pen, Zap, Layers } from "lucide-react";

const services = [
  {
    icon: TrendingUp,
    title: "Lead Generation",
    desc: "Laser-targeted Facebook & Google campaigns that deliver qualified leads — not just impressions. 50+ guaranteed leads per month.",
    stat: "50+ leads/mo",
    color: "#7C3AED",
    img: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&q=80",
  },
  {
    icon: Globe,
    title: "Web Development",
    desc: "Fast, modern websites built to convert. Full SEO, backlink strategy, and mobile-first design — built for the best in the business.",
    stat: "2× avg traffic",
    color: "#2563EB",
    img: "https://images.unsplash.com/photo-1547658719-da2b51169166?w=600&q=80",
  },
  {
    icon: Share2,
    title: "Social Media Management",
    desc: "Full ownership of your brand's social presence — posts, reels, community management, and growth strategy all in one.",
    stat: "20 posts/mo",
    color: "#7C3AED",
    img: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=600&q=80",
  },
  {
    icon: Search,
    title: "SEO & Google Ads",
    desc: "Rank higher, appear faster, dominate your market. Long-term organic visibility paired with high-performance paid search.",
    stat: "Top rankings",
    color: "#2563EB",
    img: "https://images.unsplash.com/photo-1562577309-4932fdd64cd1?w=600&q=80",
  },
  {
    icon: Pen,
    title: "Content Creation",
    desc: "Reels, graphics, ad creatives, and copywriting that stops the scroll and starts real conversations about your brand.",
    stat: "10 reels/mo",
    color: "#7C3AED",
    img: "https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=600&q=80",
  },
  {
    icon: Zap,
    title: "AI Marketing",
    desc: "Intelligent automation, personalisation at scale, and data-driven optimisation to outpace the competition.",
    stat: "AI-powered",
    color: "#2563EB",
    img: "https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=600&q=80",
  },
  {
    icon: Layers,
    title: "UI/UX Design",
    desc: "Wireframes, design systems, and Figma prototypes that turn complex user journeys into beautiful, intuitive experiences.",
    stat: "Pixel perfect",
    color: "#7C3AED",
    img: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=600&q=80",
  },
];

function ServiceCard({ service, index }: { service: typeof services[0]; index: number }) {
  const Icon = service.icon;
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.55, delay: (index % 4) * 0.09 }}
      style={{
        borderRadius: "20px",
        overflow: "hidden",
        position: "relative",
        height: "320px",
        cursor: "default",
      }}
      whileHover={{ scale: 1.02, transition: { duration: 0.25 } }}
    >
      {/* Background image */}
      <Image
        src={service.img}
        alt={service.title}
        fill
        style={{ objectFit: "cover" }}
        unoptimized
      />

      {/* Dark overlay */}
      <div style={{
        position: "absolute", inset: 0,
        background: `linear-gradient(to top, rgba(8,8,14,0.97) 0%, rgba(8,8,14,0.6) 50%, rgba(8,8,14,0.3) 100%)`,
      }} />

      {/* Colour tint */}
      <div style={{
        position: "absolute", inset: 0,
        background: `linear-gradient(135deg, ${service.color}18 0%, transparent 60%)`,
      }} />

      {/* Content */}
      <div style={{
        position: "absolute", inset: 0,
        padding: "28px",
        display: "flex", flexDirection: "column", justifyContent: "flex-end",
        gap: "10px",
      }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "4px" }}>
          <div style={{
            width: "42px", height: "42px",
            background: `${service.color}22`,
            border: `1px solid ${service.color}40`,
            borderRadius: "12px",
            display: "flex", alignItems: "center", justifyContent: "center",
            backdropFilter: "blur(8px)",
          }}>
            <Icon size={18} style={{ color: service.color }} />
          </div>
          <span style={{
            fontSize: "11px", fontWeight: "700",
            color: service.color,
            background: `${service.color}18`,
            border: `1px solid ${service.color}30`,
            borderRadius: "100px",
            padding: "3px 10px",
            backdropFilter: "blur(8px)",
          }}>
            {service.stat}
          </span>
        </div>

        <h3 style={{ fontSize: "18px", fontWeight: "700", letterSpacing: "-0.02em" }}>
          {service.title}
        </h3>
        <p style={{ fontSize: "13px", color: "rgba(255,255,255,0.55)", lineHeight: "1.68" }}>
          {service.desc}
        </p>
      </div>
    </motion.div>
  );
}

export default function Services() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section id="services" style={{ padding: "120px max(24px, calc((100% - 1200px) / 2))", position: "relative" }}>
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
        style={{ textAlign: "center", marginBottom: "64px" }}
      >
        <div className="tag-pill" style={{ display: "inline-flex" }}>What We Do</div>
        <h2 style={{
          fontSize: "clamp(32px, 5vw, 54px)",
          fontWeight: "700",
          letterSpacing: "-0.035em",
          lineHeight: "1.08",
          maxWidth: "620px",
          margin: "0 auto 16px",
        }}>
          Every service built to{" "}
          <span className="gradient-text">drive real growth</span>
        </h2>
        <p style={{
          color: "rgba(255,255,255,0.42)",
          fontSize: "16px",
          maxWidth: "480px",
          margin: "0 auto",
          lineHeight: "1.7",
        }}>
          From first click to loyal customer — we own your entire digital journey, globally.
        </p>
      </motion.div>

      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
        gap: "20px",
        maxWidth: "1200px",
        margin: "0 auto",
      }}>
        {services.map((s, i) => (
          <ServiceCard key={s.title} service={s} index={i} />
        ))}
      </div>
    </section>
  );
}
