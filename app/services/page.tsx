import type { Metadata } from "next";
import { Check } from "lucide-react";
import { funnel, services } from "@/lib/content";
import { Button, Container, PageHeader } from "@/components/ui";
import Reveal from "@/components/Reveal";
import ServiceIcon from "@/components/ServiceIcon";
import Process from "@/components/home/Process";
import CTABand from "@/components/site/CTABand";

export const metadata: Metadata = {
  title: "Services",
  description: "Social media, content, SEO, performance ads, websites, UI/UX and AI marketing, all from one team.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Services"
        title={<>Everything your marketing needs, <span className="text-violet-light">under one roof.</span></>}
        intro="Seven services, one goal: grow your business. Pick a single service or let us run your full funnel, from getting discovered to closing the sale."
      >
        <div className="mt-10 flex flex-wrap gap-2">
          {funnel.map((f) => (
            <a key={f.step} href={`#stage-${f.step}`} className="rounded-full bg-white px-4 py-2 text-sm font-medium text-ink/75 shadow-card ring-1 ring-ink/8 transition hover:text-ink">
              {f.step} · {f.name}
            </a>
          ))}
        </div>
      </PageHeader>

      {funnel.map((stage, si) => (
        <section key={stage.step} id={`stage-${stage.step}`} className={`scroll-mt-20 py-20 sm:py-28 ${si % 2 ? "bg-mist" : "bg-white"}`}>
          <Container>
            <div className="flex items-center gap-4">
              <span className="grid size-12 place-items-center rounded-2xl bg-ink font-display font-extrabold text-white shadow-[0_12px_24px_-10px_rgba(11,11,15,0.7)]">{stage.step}</span>
              <div>
                <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">{stage.name}</h2>
                <p className="text-ink/55">{stage.outcome}</p>
              </div>
            </div>

            <div className="mt-12 space-y-6">
              {stage.services.map((key) => {
                const s = services[key];
                return (
                  <Reveal key={key}>
                    <article className="grid gap-8 rounded-3xl bg-white p-7 shadow-card ring-1 ring-ink/6 sm:p-10 lg:grid-cols-[1.3fr_1fr_0.8fr] lg:items-center">
                      <div>
                        <span className="grid size-12 place-items-center rounded-2xl bg-violet/10 text-violet">
                          <ServiceIcon name={s.icon} className="size-6" />
                        </span>
                        <h3 className="mt-5 text-2xl font-bold tracking-tight">{s.title}</h3>
                        <p className="mt-3 leading-relaxed text-ink/65">{s.desc}</p>
                      </div>
                      <ul className="space-y-3">
                        {s.features.map((f) => (
                          <li key={f} className="flex gap-3 text-[15px] text-ink/75">
                            <Check className="mt-0.5 size-5 shrink-0 text-violet" /> {f}
                          </li>
                        ))}
                      </ul>
                      <div className="rounded-2xl bg-mist p-6 text-center">
                        <div className="font-display text-5xl font-extrabold tracking-tight text-violet">{s.stat}</div>
                        <div className="mt-2 text-sm text-ink/55">{s.statLabel}</div>
                      </div>
                    </article>
                  </Reveal>
                );
              })}
            </div>
          </Container>
        </section>
      ))}

      <section className="bg-ink py-16 text-white">
        <Container className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div>
            <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">Not sure which services you need?</h2>
            <p className="mt-2 text-white/65">Start with a free audit. We&apos;ll tell you honestly where your growth is coming from, and where it isn&apos;t.</p>
          </div>
          <Button href="/contact" arrow className="shrink-0">Get a free audit</Button>
        </Container>
      </section>

      <Process />
      <CTABand />
    </>
  );
}
