"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, Phone, X, ArrowRight } from "lucide-react";
import { contact, nav } from "@/lib/content";

export function Logo({ dark = false }: { dark?: boolean }) {
  return (
    <Link href="/" className="flex items-center gap-2.5" aria-label="Sociops Media home">
      <Image src="/logo.svg" alt="" width={36} height={36} className="size-9 rounded-full" unoptimized priority />
      <span className={`font-display text-lg font-extrabold tracking-tight ${dark ? "text-ink" : "text-white"}`}>
        Sociops<span className="text-gradient"> Media</span>
      </span>
    </Link>
  );
}

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [showBar, setShowBar] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      setShowBar(window.scrollY > 640);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // close the mobile menu after navigating
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  const solid = scrolled && !open;

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          solid ? "bg-white/85 shadow-[0_1px_0_rgb(16_13_38/0.08)] backdrop-blur-xl" : "bg-transparent"
        }`}
      >
        <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-5 sm:px-8">
          <Logo dark={solid} />

          <nav className="hidden items-center gap-1 md:flex" aria-label="Main">
            {nav.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`rounded-full px-4 py-2 text-[15px] font-medium transition-colors ${
                    solid
                      ? active ? "text-violet" : "text-ink/70 hover:text-ink"
                      : active ? "text-white" : "text-white/70 hover:text-white"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <Link
              href="/contact"
              className="hidden items-center gap-2 rounded-full brand-gradient px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-violet/25 transition hover:-translate-y-0.5 sm:inline-flex"
            >
              Get a free growth plan
            </Link>
            <button
              onClick={() => setOpen((o) => !o)}
              className={`grid size-11 place-items-center rounded-full md:hidden ${
                solid ? "text-ink ring-1 ring-ink/10" : "text-white ring-1 ring-white/20"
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
            className="ink-glow fixed inset-0 z-40 flex flex-col px-5 pb-8 pt-24 md:hidden"
          >
            <nav className="flex flex-col" aria-label="Mobile">
              {[{ label: "Home", href: "/" }, ...nav].map((item, i) => (
                <motion.div
                  key={item.href}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.04 * i }}
                >
                  <Link
                    href={item.href}
                    className={`flex items-center justify-between border-b border-white/10 py-5 font-display text-3xl font-bold ${
                      pathname === item.href ? "text-gradient-light" : "text-white"
                    }`}
                  >
                    {item.label}
                    <ArrowRight className="size-5 text-white/40" />
                  </Link>
                </motion.div>
              ))}
            </nav>
            <div className="mt-auto space-y-3">
              <Link href="/contact" className="flex w-full items-center justify-center gap-2 rounded-full brand-gradient py-4 font-semibold text-white">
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
            className="fixed inset-x-3 bottom-3 z-40 flex gap-2 rounded-full bg-ink/95 p-1.5 shadow-2xl shadow-ink/40 backdrop-blur md:hidden"
          >
            <Link href="/contact" className="flex flex-1 items-center justify-center gap-2 rounded-full brand-gradient py-3 text-sm font-semibold text-white">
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
