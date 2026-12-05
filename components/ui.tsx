import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function Container({ className = "", children }: { className?: string; children: React.ReactNode }) {
  return <div className={`mx-auto w-full max-w-7xl px-5 sm:px-8 ${className}`}>{children}</div>;
}

export function Eyebrow({ children, dark = false }: { children: React.ReactNode; dark?: boolean }) {
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] ${
        dark ? "bg-white/10 text-white/80 ring-1 ring-white/15" : "bg-white text-ink/70 shadow-card ring-1 ring-ink/8"
      }`}
    >
      <span className="size-1.5 rounded-full bg-violet" />
      {children}
    </span>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  intro,
  dark = false,
  align = "left",
  className = "",
}: {
  eyebrow: string;
  title: React.ReactNode;
  intro?: React.ReactNode;
  dark?: boolean;
  align?: "left" | "center";
  className?: string;
}) {
  return (
    <div className={`${align === "center" ? "mx-auto text-center" : ""} max-w-3xl ${className}`}>
      <Eyebrow dark={dark}>{eyebrow}</Eyebrow>
      <h2
        className={`mt-5 text-3xl font-extrabold leading-[1.1] tracking-tight sm:text-4xl lg:text-[3.25rem] ${
          dark ? "text-white" : "text-ink"
        }`}
      >
        {title}
      </h2>
      {intro && (
        <p className={`mt-5 text-base leading-relaxed sm:text-lg ${dark ? "text-white/65" : "text-ink/65"}`}>{intro}</p>
      )}
    </div>
  );
}

type BtnProps = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "dark" | "ghost" | "ghost-dark" | "white";
  className?: string;
  arrow?: boolean;
  external?: boolean;
};

const variants: Record<NonNullable<BtnProps["variant"]>, string> = {
  primary:
    "metal-violet text-white shadow-[0_14px_30px_-12px_rgba(106,47,216,0.75)] hover:-translate-y-0.5",
  dark: "bg-ink text-white shadow-[0_14px_30px_-12px_rgba(11,11,15,0.7)] hover:-translate-y-0.5",
  white: "bg-white text-ink hover:-translate-y-0.5 shadow-lg shadow-ink/20",
  ghost: "bg-white text-ink shadow-card ring-1 ring-ink/8 hover:-translate-y-0.5",
  "ghost-dark": "text-white ring-1 ring-white/25 hover:ring-white/60 hover:bg-white/5",
};

export function Button({ href, children, variant = "primary", className = "", arrow = false, external }: BtnProps) {
  const cls = `group inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-[15px] font-semibold transition-all duration-300 ${variants[variant]} ${className}`;
  const inner = (
    <>
      {children}
      {arrow && <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />}
    </>
  );
  if (external) {
    return (
      <a href={href} className={cls} target={href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer">
        {inner}
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {inner}
    </Link>
  );
}

/** Dark page header used at the top of every inner page */
export function PageHeader({ eyebrow, title, intro, children }: {
  eyebrow: string;
  title: React.ReactNode;
  intro: React.ReactNode;
  children?: React.ReactNode;
}) {
  return (
    <section className="relative overflow-hidden border-b border-ink/6 bg-white pb-16 pt-32 text-ink sm:pb-20 sm:pt-40">
      <Container>
        <div className="max-w-3xl">
          <Eyebrow>{eyebrow}</Eyebrow>
          <h1 className="mt-6 text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">{title}</h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink/60">{intro}</p>
          {children}
        </div>
      </Container>
    </section>
  );
}

export function InstagramIcon({ className = "size-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className} aria-hidden>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" />
    </svg>
  );
}

export function LinkedinIcon({ className = "size-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.75h4V21H3V9.75Zm6.5 0h3.8v1.6h.06c.53-1 1.84-2.05 3.78-2.05 4.04 0 4.86 2.6 4.86 6V21h-4v-5c0-1.2-.02-2.73-1.66-2.73-1.67 0-1.92 1.3-1.92 2.64V21h-4V9.75Z" />
    </svg>
  );
}
