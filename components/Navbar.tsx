"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/portfolio", label: "Work" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  // Close menu on route change
  useEffect(() => { setMenuOpen(false); }, [pathname]);

  return (
    <nav
      style={{
        position: "fixed",
        top: 0, left: 0, right: 0,
        zIndex: 100,
        transition: "all 0.4s ease",
        background: scrolled || menuOpen ? "rgba(8, 8, 14, 0.95)" : "transparent",
        backdropFilter: scrolled || menuOpen ? "blur(20px)" : "none",
        borderBottom: scrolled ? "1px solid #1E1E35" : "none",
        padding: "0 max(24px, calc((100% - 1200px) / 2))",
      }}
    >
      <div style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        height: "72px",
        maxWidth: "1200px",
        margin: "0 auto",
      }}>
        {/* Logo */}
        <Link href="/" style={{ textDecoration: "none", display: "flex", alignItems: "center", gap: "10px" }}>
          <Image
            src="/logo.svg"
            alt="Sociops Media"
            width={44}
            height={44}
            style={{ objectFit: "contain" }}
          />
          <span style={{ fontWeight: "700", fontSize: "17px", letterSpacing: "-0.2px" }}>
            SOCIOPS{" "}
            <span style={{ color: "#A855F7" }}>MEDIA</span>
          </span>
        </Link>

        {/* Desktop links */}
        {!isMobile && (
          <div style={{ display: "flex", alignItems: "center", gap: "40px" }}>
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                style={{
                  textDecoration: "none",
                  fontSize: "14px",
                  fontWeight: "500",
                  color: pathname === l.href ? "#A855F7" : "rgba(255,255,255,0.7)",
                  transition: "color 0.2s",
                  letterSpacing: "0.02em",
                }}
              >
                {l.label}
              </Link>
            ))}
            <Link
              href="/contact"
              className="btn-primary"
              style={{ padding: "10px 24px", fontSize: "13px" }}
            >
              Get Started
            </Link>
          </div>
        )}

        {/* Mobile hamburger */}
        {isMobile && (
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            style={{
              background: "rgba(255,255,255,0.06)",
              border: "1px solid rgba(255,255,255,0.1)",
              borderRadius: "10px",
              color: "white",
              cursor: "pointer",
              padding: "8px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        )}
      </div>

      {/* Mobile menu drawer */}
      <AnimatePresence>
        {menuOpen && isMobile && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            style={{
              overflow: "hidden",
              borderTop: "1px solid #1E1E35",
            }}
          >
            <div style={{
              display: "flex", flexDirection: "column", gap: "4px",
              padding: "16px 0 24px",
            }}>
              {links.map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  onClick={() => setMenuOpen(false)}
                  style={{
                    textDecoration: "none",
                    fontSize: "16px",
                    fontWeight: "600",
                    color: pathname === l.href ? "#A855F7" : "rgba(255,255,255,0.8)",
                    padding: "14px 0",
                    borderBottom: "1px solid rgba(255,255,255,0.05)",
                    display: "block",
                    transition: "color 0.15s",
                  }}
                >
                  {l.label}
                </Link>
              ))}
              <Link
                href="/contact"
                className="btn-primary"
                style={{ marginTop: "16px", textAlign: "center", justifyContent: "center", fontSize: "15px" }}
                onClick={() => setMenuOpen(false)}
              >
                Get Started
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
