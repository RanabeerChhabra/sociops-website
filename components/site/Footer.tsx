import Link from "next/link";
import { contact, nav } from "@/lib/content";
import { Container, InstagramIcon, LinkedinIcon } from "@/components/ui";
import { Logo } from "@/components/site/Navbar";

export default function Footer() {
  const social = "grid size-10 place-items-center rounded-full bg-white/8 text-white/80 transition duration-300 hover:bg-white/15";
  return (
    <footer className="bg-ink py-10 text-white sm:py-12">
      <Container>
        <div className="flex items-center justify-between gap-6">
          <Logo dark={false} />
          <div className="flex gap-2">
            <a href={contact.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className={social}>
              <InstagramIcon />
            </a>
            <a href="https://www.linkedin.com/in/ranabeerchhabra/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className={social}>
              <LinkedinIcon />
            </a>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-5 text-sm md:flex-row md:items-center md:justify-between">
          <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-2">
            {[...nav, { label: "Contact", href: "/contact" }].map((n) => (
              <Link key={n.href} href={n.href} className="text-white/75 transition-colors hover:text-white">{n.label}</Link>
            ))}
          </nav>
          <div className="flex flex-wrap gap-x-6 gap-y-2">
            <a href={`mailto:${contact.email}`} className="text-white/75 transition-colors hover:text-white">{contact.email}</a>
            <a href={contact.phoneHref} className="text-white/75 transition-colors hover:text-white">{contact.phone}</a>
          </div>
        </div>

        <p className="mt-8 border-t border-white/8 pt-6 text-xs text-white/40">
          © {new Date().getFullYear()} Sociops Media · Full-funnel digital marketing from New Delhi
        </p>
      </Container>
    </footer>
  );
}
