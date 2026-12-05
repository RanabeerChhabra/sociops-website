import Link from "next/link";
import { contact, nav } from "@/lib/content";
import { Container, InstagramIcon, LinkedinIcon } from "@/components/ui";
import { Logo } from "@/components/site/Navbar";

export default function Footer() {
  const social = "grid size-10 place-items-center rounded-full bg-white/8 text-white/80 transition hover:bg-white/15";
  return (
    <footer className="bg-ink py-12 text-white">
      <Container>
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div>
            <Logo dark={false} />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/55">
              Full-funnel digital marketing, from New Delhi for brands everywhere.
            </p>
          </div>

          <nav aria-label="Footer" className="flex flex-wrap gap-x-8 gap-y-3 text-sm">
            {[...nav, { label: "Contact", href: "/contact" }].map((n) => (
              <Link key={n.href} href={n.href} className="text-white/75 hover:text-white">{n.label}</Link>
            ))}
          </nav>

          <div className="space-y-2 text-sm">
            <a href={`mailto:${contact.email}`} className="block text-white/75 hover:text-white">{contact.email}</a>
            <a href={contact.phoneHref} className="block text-white/75 hover:text-white">{contact.phone}</a>
            <div className="flex gap-2 pt-2">
              <a href={contact.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className={social}>
                <InstagramIcon />
              </a>
              <a href="https://www.linkedin.com/in/ranabeerchhabra/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className={social}>
                <LinkedinIcon />
              </a>
            </div>
          </div>
        </div>

        <p className="mt-10 text-xs text-white/40">© {new Date().getFullYear()} Sociops Media</p>
      </Container>
    </footer>
  );
}
