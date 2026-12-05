import Link from "next/link";
import { contact, nav, services } from "@/lib/content";
import { Container, InstagramIcon, LinkedinIcon } from "@/components/ui";
import { Logo } from "@/components/site/Navbar";

export default function Footer() {
  return (
    <footer className="bg-ink pb-28 pt-20 text-white md:pb-10">
      <Container>
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-4">
            <Logo dark={false} />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-white/60">
              A full-funnel digital marketing agency helping ambitious brands get discovered, generate leads and grow.
            </p>
            <div className="mt-6 flex gap-2">
              <a href={contact.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram"
                className="grid size-10 place-items-center rounded-full bg-white/8 text-white/80 ring-1 ring-white/10 transition hover:bg-white/15">
                <InstagramIcon />
              </a>
              <a href="https://www.linkedin.com/in/ranabeerchhabra/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"
                className="grid size-10 place-items-center rounded-full bg-white/8 text-white/80 ring-1 ring-white/10 transition hover:bg-white/15">
                <LinkedinIcon />
              </a>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:col-span-8">
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-white/40">Company</h3>
              <ul className="mt-4 space-y-3 text-sm">
                {[{ label: "Home", href: "/" }, ...nav].map((n) => (
                  <li key={n.href}><Link href={n.href} className="text-white/75 hover:text-white">{n.label}</Link></li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-white/40">Services</h3>
              <ul className="mt-4 space-y-3 text-sm">
                {Object.values(services).map((s) => (
                  <li key={s.title}><Link href="/services" className="text-white/75 hover:text-white">{s.title}</Link></li>
                ))}
              </ul>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-white/40">Get in touch</h3>
              <ul className="mt-4 space-y-3 text-sm">
                <li><a href={`mailto:${contact.email}`} className="text-white/75 hover:text-white">{contact.email}</a></li>
                <li><a href={contact.phoneHref} className="text-white/75 hover:text-white">{contact.phone}</a></li>
                <li className="text-white/50">{contact.location}</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-3 border-t border-white/10 pt-8 text-xs text-white/40 sm:flex-row sm:justify-between">
          <p>© {new Date().getFullYear()} Sociops Media. All rights reserved.</p>
          <p>Made in New Delhi for brands everywhere.</p>
        </div>
      </Container>
    </footer>
  );
}
