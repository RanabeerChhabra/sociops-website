import type { Metadata } from "next";
import { milestones, stats, values } from "@/lib/content";
import { Container, PageHeader, SectionHeading } from "@/components/ui";
import Reveal from "@/components/Reveal";
import Team from "@/components/home/Team";
import CTABand from "@/components/site/CTABand";

export const metadata: Metadata = {
  title: "About us",
  description: "Sociops Media is a New Delhi-based digital marketing agency founded by Ranabeer Chhabra, working with brands worldwide.",
};

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About Sociops Media"
        title={<>We exist to make marketing <span className="text-violet-light">pay for itself.</span></>}
        intro="Sociops Media was born from a simple observation: most agencies focus on looking good instead of delivering results. We decided to flip that."
      />

      {/* Story + numbers */}
      <section className="bg-white py-20 sm:py-32">
        <Container className="grid gap-14 lg:grid-cols-2 lg:gap-20">
          <div>
            <SectionHeading eyebrow="Our story" title={<>Creativity, technology and <span className="text-violet">business sense.</span></>} />
            <div className="mt-6 space-y-5 text-lg leading-relaxed text-ink/65">
              <p>
                Since 2023 we&apos;ve worked across 10+ industries, from luxury weddings and consulting firms to e-commerce and
                entertainment brands, with one constant: a relentless focus on outcomes.
              </p>
              <p>
                We sit where creativity, technology and strategy meet. That&apos;s why our clients keep growing with us year
                after year, in India and abroad.
              </p>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4 self-center">
            {stats.map((s, i) => (
              <Reveal key={s.label} delay={i * 0.06}>
                <div className="h-full rounded-3xl p-6 surface-card sm:p-8">
                  <div className="font-display text-4xl font-extrabold tracking-tight text-violet sm:text-5xl">{s.value}</div>
                  <div className="mt-2 text-sm text-ink/55">{s.label}</div>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* Values */}
      <section className="bg-ink py-20 text-white sm:py-32">
        <Container>
          <SectionHeading dark eyebrow="What we stand for" title={<>How we work with <span className="text-violet-light">every client.</span></>} />
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v, i) => (
              <Reveal key={v.title} delay={i * 0.08}>
                <div className="h-full rounded-3xl bg-white/5 p-7 shadow-[0_24px_50px_-20px_rgba(0,0,0,0.9)] ring-1 ring-white/10">
                  <span className="font-display text-sm font-bold text-violet-light">0{i + 1}</span>
                  <h3 className="mt-4 text-xl font-bold tracking-tight">{v.title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-white/60">{v.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <Team />

      {/* Timeline */}
      <section className="bg-white py-20 sm:py-32">
        <Container>
          <SectionHeading eyebrow="Our journey" title={<>From New Delhi <span className="text-violet">to the world.</span></>} />
          <ol className="mt-14 grid gap-5 md:grid-cols-5">
            {milestones.map((m, i) => (
              <Reveal key={m.title} delay={i * 0.06}>
                <li className="relative h-full border-l-2 border-ink/10 pl-6 md:border-l-0 md:border-t-2 md:pl-0 md:pt-6">
                  <span className="absolute -left-[7px] top-1 size-3 rounded-full bg-violet md:-top-[7px] md:left-0" />
                  <span className="font-display text-sm font-bold text-violet">{m.year}</span>
                  <h3 className="mt-1 text-lg font-bold tracking-tight">{m.title}</h3>
                  <p className="mt-1 text-[15px] leading-relaxed text-ink/60">{m.desc}</p>
                </li>
              </Reveal>
            ))}
          </ol>
        </Container>
      </section>

      <CTABand />
    </>
  );
}
