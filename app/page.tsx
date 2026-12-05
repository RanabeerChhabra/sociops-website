import HeroIntro from "@/components/home/HeroIntro";
import LogoMarquee from "@/components/home/LogoMarquee";
import GrowthEngine from "@/components/home/GrowthEngine";
import Competencies from "@/components/home/Competencies";
import Reels from "@/components/home/Reels";
import Process from "@/components/home/Process";
import Team from "@/components/home/Team";
import Testimonials from "@/components/home/Testimonials";
import CTABand from "@/components/site/CTABand";
import WorkGrid from "@/components/WorkGrid";
import { Button, Container, SectionHeading } from "@/components/ui";
import { stats } from "@/lib/content";

export default function Home() {
  return (
    <>
      <HeroIntro />

      <section className="border-y border-ink/6 bg-white">
        <Container className="grid grid-cols-2 lg:grid-cols-4">
          {stats.map((s, i) => (
            <div key={s.label} className={`px-2 py-8 lg:px-8 ${i % 2 ? "" : "border-r border-ink/6"} ${i === 1 ? "lg:border-r" : ""} ${i < 2 ? "border-b border-ink/6 lg:border-b-0" : ""}`}>
              <div className="font-display text-4xl font-semibold tracking-[-0.04em]">{s.value}</div>
              <div className="mt-1 text-sm text-ink/55">{s.label}</div>
            </div>
          ))}
        </Container>
      </section>

      <LogoMarquee />
      <GrowthEngine />
      <Competencies />

      <section className="bg-mist py-20 sm:py-32">
        <Container>
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <SectionHeading
              eyebrow="Selected work"
              title={<>Real brands. <span className="text-violet">Real results.</span></>}
              intro="A snapshot of what we've built and grown for clients across weddings, consulting, e-commerce and more."
            />
            <Button href="/portfolio" variant="ghost" arrow className="self-start lg:self-auto">All 15 projects</Button>
          </div>
          <div className="mt-12">
            <WorkGrid featuredOnly />
          </div>
        </Container>
      </section>

      <Reels />
      <Process />
      <Team />
      <Testimonials />
      <CTABand />
    </>
  );
}
