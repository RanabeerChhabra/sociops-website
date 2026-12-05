"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, Phone, X, ArrowRight } from "lucide-react";
import { contact, nav } from "@/lib/content";
import LogoMark from "@/components/LogoMark";

export function Logo({ dark = true }: { dark?: boolean }) {
  return (
    <Link href="/" className="flex items-center gap-2.5" aria-label="Sociops Media home">
      <LogoMark className="size-9 drop-shadow-[0_4px_8px_rgba(11,11,15,0.25)]" title="" />
      <span className={`font-display text-lg font-extrabold tracking-tight ${dark ? "text-ink" : "text-white"}`}>
        Sociops<span className={dark ? "text-violet" : "text-violet-light"}> Media</span>
      </span>
    </Link>
  );
}

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [showBar, setShowBar] = useState(false);
  const [introPlaying, setIntroPlaying] = useState(pathname === "/");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      setShowBar(window.scrollY > 640);
    };
    const onStart = () => setIntroPlaying(true);
    const onDone = () => setIntroPlaying(false);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("sociops:intro-start", onStart);
    window.addEventListener("sociops:intro-done", onDone);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("sociops:intro-start", onStart);
      window.removeEventListener("sociops:intro-done", onDone);
    };
  }, []);

  // close the mobile menu after navigating; only the home page has the intro
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
    if (pathname !== "/") setIntroPlaying(false);
  }

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  const hidden = introPlaying && pathname === "/";
  const onDark = open; // mobile menu is black

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          hidden ? "pointer-events-none -translate-y-4 opacity-0" : "opacity-100"
        } ${scrolled && !open ? "bg-white/90 shadow-[0_1px_0_rgb(11_11_15/0.06),0_8px_24px_-12px_rgb(11_11_15/0.15)] backdrop-blur-xl" : "bg-transparent"}`}
      >
        <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-5 sm:px-8">
          <Logo dark={!onDark} />

          <nav className="hidden items-center gap-1 md:flex" aria-label="Main">
            {nav.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`relative rounded-full px-4 py-2 text-[15px] font-medium transition-colors ${
                    active ? "text-ink" : "text-ink/60 hover:text-ink"
                  }`}
                >
                  {item.label}
                  {active && <span className="absolute inset-x-4 -bottom-0.5 h-0.5 rounded-full bg-violet" />}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <Link
              href="/contact"
              className="hidden items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-white shadow-[0_10px_24px_-10px_rgba(11,11,15,0.6)] transition hover:-translate-y-0.5 hover:bg-violet sm:inline-flex"
            >
              Get a free growth plan
            </Link>
            <button
              onClick={() => setOpen((o) => !o)}
              className={`grid size-11 place-items-center rounded-full md:hidden ${
                onDark ? "text-white ring-1 ring-white/20" : "bg-white text-ink shadow-card ring-1 ring-ink/8"
              }`}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
            >
              {open ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 flex flex-col bg-ink px-5 pb-8 pt-24 md:hidden"
          >
            <nav className="flex flex-col" aria-label="Mobile">
              {[{ label: "Home", href: "/" }, ...nav].map((item, i) => (
                <motion.div key={item.href} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.04 * i }}>
                  <Link
                    href={item.href}
                    className={`flex items-center justify-between border-b border-white/10 py-5 font-display text-3xl font-bold ${
                      pathname === item.href ? "text-violet-light" : "text-white"
                    }`}
                  >
                    {item.label}
                    <ArrowRight className="size-5 text-white/40" />
                  </Link>
                </motion.div>
              ))}
            </nav>
            <div className="mt-auto space-y-3">
              <Link href="/contact" className="flex w-full items-center justify-center gap-2 rounded-full metal-violet py-4 font-semibold text-white">
                Get a free growth plan <ArrowRight className="size-4" />
              </Link>
              <a href={contact.phoneHref} className="flex w-full items-center justify-center gap-2 rounded-full py-4 font-semibold text-white ring-1 ring-white/25">
                <Phone className="size-4" /> {contact.phone}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Sticky mobile action bar */}
      <AnimatePresence>
        {showBar && !open && pathname !== "/contact" && (
          <motion.div
            initial={{ y: 100 }}
            animate={{ y: 0 }}
            exit={{ y: 100 }}
            transition={{ type: "spring", damping: 26, stiffness: 300 }}
            className="fixed inset-x-3 bottom-3 z-40 flex gap-2 rounded-full bg-ink p-1.5 shadow-2xl shadow-ink/40 md:hidden"
          >
            <Link href="/contact" className="flex flex-1 items-center justify-center gap-2 rounded-full metal-violet py-3 text-sm font-semibold text-white">
              Get a free growth plan
            </Link>
            <a href={contact.phoneHref} aria-label="Call us" className="grid size-11 place-items-center rounded-full bg-white/10 text-white">
              <Phone className="size-4" />
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
