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
      <section className="ink-glow pb-40 pt-36 text-white sm:pt-44">
        <Container className="max-w-3xl text-center">
          <Eyebrow dark>Contact</Eyebrow>
          <h1 className="mt-6 text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-6xl">
            Let&apos;s grow your <span className="text-gradient-light">brand.</span>
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-white/70">
            Tell us where you are and where you want to be. We&apos;ll come back with a clear plan, not a sales pitch.
          </p>
        </Container>
      </section>

      <section className="flex flex-col bg-mist pb-24">
        <Container className="-mt-28 grid gap-8 lg:grid-cols-[1.5fr_1fr]">
          <ContactForm />

          <aside className="space-y-6">
            <div className="rounded-3xl bg-white p-7 ring-1 ring-ink/8">
              <h2 className="text-lg font-bold">Prefer to talk directly?</h2>
              <ul className="mt-5 space-y-4">
                {channels.map((c) => {
                  const inner = (
                    <>
                      <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-violet/8 text-violet">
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
                        <a href={c.href} target={c.href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer" className="flex items-center gap-4 rounded-xl transition hover:text-violet">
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

            <div className="rounded-3xl brand-gradient p-7 text-white">
              <h2 className="text-lg font-bold">What happens next</h2>
              <ol className="mt-5 space-y-4">
                {processSteps.slice(0, 3).map((p) => (
                  <li key={p.step} className="flex gap-4">
                    <span className="font-display text-sm font-extrabold text-white/70">{p.step}</span>
                    <span>
                      <span className="block font-semibold">{p.title}</span>
                      <span className="block text-sm text-white/80">{p.desc}</span>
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
