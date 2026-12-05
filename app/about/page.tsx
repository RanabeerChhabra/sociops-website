import type { Metadata } from "next";
import { stats } from "@/lib/content";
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
        title={<>We exist to make marketing <span className="text-metal">pay for itself.</span></>}
        intro="Sociops Media was born from a simple observation: most agencies focus on looking good instead of delivering results. We decided to flip that."
      />

      {/* Story + numbers */}
      <section className="bg-white pb-12 sm:py-32">
        <Container className="grid gap-8 lg:grid-cols-2 lg:gap-20">
          <div>
            <SectionHeading eyebrow="Our story" title={<>Creativity, technology and <span className="text-metal">business sense.</span></>} />
            <p className="mt-5 text-base leading-relaxed text-ink/65 sm:mt-6 sm:text-lg">
              Since 2023 we&apos;ve worked across 10+ industries, from luxury weddings and consulting firms to e-commerce and
              entertainment brands, with one constant: a relentless focus on outcomes.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-3 self-center sm:gap-4">
            {stats.map((s, i) => (
              <Reveal key={s.label} delay={i * 0.06}>
                <div className="h-full rounded-lg p-5 surface-card sm:p-8">
                  <div className="font-display text-3xl font-semibold tracking-[-0.04em] text-metal sm:text-5xl">{s.value}</div>
                  <div className="mt-2 text-sm text-ink/55">{s.label}</div>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <Team />

      <CTABand />
    </>
  );
}
