"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

const posts = [
  { src: "/posts/post_1.jpg", alt: "Wedding planning content" },
  { src: "/posts/post_2.jpg", alt: "Wedding decor content" },
  { src: "/posts/post_3.jpg", alt: "Event highlight" },
  { src: "/posts/post_4.jpg", alt: "Vendor feature" },
  { src: "/posts/post_5.jpg", alt: "Wedding tip" },
];

export default function PostsGrid() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section ref={ref} style={{ padding: "0 max(24px, calc((100% - 1200px) / 2)) 100px" }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", marginBottom: "32px", flexWrap: "wrap", gap: "16px" }}
        >
          <div>
            <div style={{
              display: "inline-flex", alignItems: "center", gap: "6px",
              background: "rgba(124,58,237,0.1)",
              border: "1px solid rgba(124,58,237,0.25)",
              borderRadius: "100px",
              padding: "6px 14px",
              fontSize: "12px", fontWeight: "600",
              color: "#A855F7", letterSpacing: "0.08em",
              textTransform: "uppercase" as const, marginBottom: "12px",
            }}>
              Social Content
            </div>
            <h2 style={{
              fontSize: "clamp(26px, 3.5vw, 42px)",
              fontWeight: "800", letterSpacing: "-0.035em", lineHeight: "1.1",
            }}>
              Posts that{" "}
              <span className="gradient-text">build brands</span>
            </h2>
          </div>
          <a
            href="https://www.instagram.com/sociopsmedia/"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline"
            style={{ fontSize: "13px", padding: "10px 22px" }}
          >
            Follow on Instagram <ArrowRight size={14} />
          </a>
        </motion.div>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(5, 1fr)",
          gap: "12px",
        }}>
          {posts.map((p, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.93 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: i * 0.07 }}
              whileHover={{ scale: 1.04, transition: { duration: 0.2 } }}
              style={{
                borderRadius: "14px",
                overflow: "hidden",
                border: "1px solid #1E1E35",
                cursor: "pointer",
                lineHeight: 0,
              }}
            >
              <Image
                src={p.src}
                alt={p.alt}
                width={320}
                height={320}
                style={{ width: "100%", height: "auto", display: "block", objectFit: "cover" }}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
