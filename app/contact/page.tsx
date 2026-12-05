import type { Metadata } from "next";
import { Mail, MapPin, Phone } from "lucide-react";
import { contact, processSteps } from "@/lib/content";
import { Container, Eyebrow, InstagramIcon } from "@/components/ui";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact",
  description: "Tell us about your goals and get a free growth plan from Sociops Media. We reply within 24 hours.",
};

const channels = [
  { icon: Mail, label: "Email", value: contact.email, href: `mailto:${contact.email}` },
  { icon: Phone, label: "Phone", value: contact.phone, href: contact.phoneHref },
  { icon: InstagramIcon, label: "Instagram", value: contact.instagramHandle, href: contact.instagram },
  { icon: MapPin, label: "Based in", value: contact.location, href: null },
];

export default function ContactPage() {
  return (
    <>
      <section className="bg-white pb-14 pt-32 text-ink sm:pt-40">
        <Container className="max-w-3xl text-center">
          <Eyebrow>Contact</Eyebrow>
          <h1 className="mt-6 text-[3.25rem] leading-[0.98] sm:text-7xl">
            Let&apos;s grow your <span className="text-violet">brand.</span>
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-ink/60">
            Tell us where you are and where you want to be. We&apos;ll come back with a clear plan, not a sales pitch.
          </p>
        </Container>
      </section>

      <section className="bg-white pb-24">
        <Container className="grid gap-8 lg:grid-cols-[1.5fr_1fr]">
          <ContactForm />

          <aside className="space-y-6">
            <div className="rounded-lg bg-white p-7 shadow-card ring-1 ring-ink/6">
              <h2 className="font-sans text-lg font-semibold tracking-tight">Prefer to talk directly?</h2>
              <ul className="mt-5 space-y-4">
                {channels.map((c) => {
                  const inner = (
                    <>
                      <span className="grid size-11 shrink-0 place-items-center rounded-md bg-violet/10 text-violet">
                        <c.icon className="size-5" />
                      </span>
                      <span>
                        <span className="block text-xs font-semibold uppercase tracking-wider text-ink/45">{c.label}</span>
                        <span className="block font-medium">{c.value}</span>
                      </span>
                    </>
                  );
                  return (
                    <li key={c.label}>
                      {c.href ? (
                        <a href={c.href} target={c.href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer" className="flex items-center gap-4 rounded-md transition hover:text-violet">
                          {inner}
                        </a>
                      ) : (
                        <div className="flex items-center gap-4">{inner}</div>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>

            <div className="rounded-lg bg-ink p-7 text-white shadow-lift">
              <h2 className="font-sans text-lg font-semibold tracking-tight">What happens next</h2>
              <ol className="mt-5 space-y-4">
                {processSteps.slice(0, 3).map((p) => (
                  <li key={p.step} className="flex gap-4">
                    <span className="font-mono text-xs text-violet-light">{p.step}</span>
                    <span>
                      <span className="block font-semibold">{p.title}</span>
                      <span className="block text-sm text-white/65">{p.desc}</span>
                    </span>
                  </li>
                ))}
              </ol>
            </div>
          </aside>
        </Container>
      </section>
    </>
  );
}
