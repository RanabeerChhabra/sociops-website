"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Mail, Phone } from "lucide-react";
import { contact, nav } from "@/lib/content";
import LogoMark from "@/components/LogoMark";

export function Logo({ dark = true }: { dark?: boolean }) {
  return (
    <Link href="/" className="flex items-center gap-2.5" aria-label="Sociops Media home">
      <LogoMark className="size-10" title="" tone={dark ? "dark" : "light"} />
      <span className={`text-[17px] font-semibold tracking-[-0.02em] ${dark ? "text-ink" : "text-white"}`}>
        Sociops<span className={dark ? "text-metal" : "text-metal-light"}> Media</span>
      </span>
    </Link>
  );
}

/** Two lines that turn into a cross when the menu opens */
function MenuIcon({ open }: { open: boolean }) {
  const t = { type: "spring" as const, stiffness: 520, damping: 34 };
  return (
    <span className="relative block h-3 w-[18px]" aria-hidden="true">
      <motion.span className="absolute inset-x-0 top-0 h-[2px] rounded-full bg-current"
        animate={open ? { y: 5, rotate: 45 } : { y: 0, rotate: 0 }} transition={t} />
      <motion.span className="absolute inset-x-0 bottom-0 h-[2px] rounded-full bg-current"
        animate={open ? { y: -5, rotate: -45 } : { y: 0, rotate: 0 }} transition={t} />
    </span>
  );
}

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [introPlaying, setIntroPlaying] = useState(pathname === "/");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    const onStart = () => setIntroPlaying(true);
    const onDone = () => setIntroPlaying(false);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("keydown", onKey);
    window.addEventListener("sociops:intro-start", onStart);
    window.addEventListener("sociops:intro-done", onDone);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("keydown", onKey);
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
  const solid = scrolled || open;

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[opacity,transform,background-color,box-shadow] duration-500 ease-out ${
          hidden ? "pointer-events-none -translate-y-4 opacity-0" : "opacity-100"
        } ${solid ? "bg-white/90 shadow-[0_1px_0_rgb(11_11_15/0.06),0_8px_24px_-12px_rgb(11_11_15/0.15)] backdrop-blur-xl" : "bg-transparent"}`}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:h-18 sm:px-8">
          <Logo />

          <nav className="hidden items-center gap-1 md:flex" aria-label="Main">
            {nav.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`relative rounded-none px-4 py-2 text-[15px] font-medium transition-colors duration-300 ${
                    active ? "text-ink" : "text-ink/60 hover:text-ink"
                  }`}
                >
                  {item.label}
                  {active && <span className="absolute inset-x-4 -bottom-0.5 h-0.5 rounded-full metal-violet" />}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <Link
              href="/contact"
              className="btn-shape-sm inline-flex items-center gap-2 bg-ink px-4 py-2.5 text-sm font-semibold text-white shadow-[0_10px_24px_-10px_rgba(11,11,15,0.6)] transition duration-500 ease-out hover:-translate-y-0.5 hover:metal-violet sm:px-5"
            >
              Let&apos;s talk
            </Link>
            <button
              onClick={() => setOpen((o) => !o)}
              className="btn-shape-sm grid size-10 place-items-center bg-white text-ink shadow-card transition active:scale-95 md:hidden"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
            >
              <MenuIcon open={open} />
            </button>
          </div>
        </div>

        {/* Mobile menu: a small card that drops from the menu button */}
        <AnimatePresence>
          {open && (
            <motion.div
              key="menu"
              initial={{ opacity: 0, y: -10, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1, transition: { type: "spring", stiffness: 420, damping: 34 } }}
              exit={{ opacity: 0, y: -8, scale: 0.97, transition: { duration: 0.18, ease: [0.4, 0, 1, 1] } }}
              style={{ transformOrigin: "top right" }}
              className="btn-shape absolute inset-x-3 top-full mt-1 bg-white p-2 shadow-[0_1px_2px_rgb(11_11_15/0.06),0_24px_60px_-18px_rgb(11_11_15/0.4)] md:hidden"
            >
              <nav aria-label="Mobile">
                {nav.map((item, i) => {
                  const active = pathname === item.href;
                  return (
                    <motion.div
                      key={item.href}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.05 + i * 0.045, duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                    >
                      <Link
                        href={item.href}
                        onClick={() => setOpen(false)}
                        className="btn-shape-sm flex items-center justify-between px-4 py-3.5 text-[19px] font-semibold tracking-[-0.02em] text-ink transition-colors active:bg-mist"
                      >
                        <span className={active ? "text-metal" : ""}>{item.label}</span>
                        <ArrowRight className={`size-4 ${active ? "icon-metal" : "text-ink/25"}`} />
                      </Link>
                    </motion.div>
                  );
                })}
              </nav>
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.05 + nav.length * 0.045, duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="mt-1 grid grid-cols-2 gap-2 border-t border-ink/6 p-2 pt-3"
              >
                <a href={contact.phoneHref} className="btn-shape-sm flex items-center justify-center gap-2 bg-mist py-3 text-sm font-semibold text-ink active:bg-ink/10">
                  <Phone className="size-4" /> Call
                </a>
                <a href={`mailto:${contact.email}`} className="btn-shape-sm flex items-center justify-center gap-2 bg-mist py-3 text-sm font-semibold text-ink active:bg-ink/10">
                  <Mail className="size-4" /> Email
                </a>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* the page dims and blurs behind the menu; tap it to close */}
      <AnimatePresence>
        {open && (
          <motion.div
            key="scrim"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            onClick={() => setOpen(false)}
            className="fixed inset-0 z-40 bg-ink/25 backdrop-blur-[3px] md:hidden"
          />
        )}
      </AnimatePresence>
    </>
  );
}
