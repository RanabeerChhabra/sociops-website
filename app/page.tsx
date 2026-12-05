import HeroIntro from "@/components/home/HeroIntro";
import Services from "@/components/home/Services";
import Testimonials from "@/components/home/Testimonials";
import CTABand from "@/components/site/CTABand";
import ProjectCard from "@/components/ProjectCard";
import { Button, Container, SectionHeading } from "@/components/ui";
import { clients, projects, stats } from "@/lib/content";

export default function Home() {
  const featured = projects.filter((p) => p.featured);
  return (
    <>
      <HeroIntro />

      {/* proof: the numbers and who we've done it for */}
      <section className="bg-white py-10 sm:py-14">
        <Container className="grid grid-cols-2 gap-y-6 lg:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="px-2 lg:px-8">
              <div className="font-display text-4xl font-semibold tracking-[-0.04em]">{s.value}</div>
              <div className="mt-1 text-sm text-ink/55">{s.label}</div>
            </div>
          ))}
        </Container>
        <div className="relative mt-10 overflow-hidden" aria-label="Some of our clients">
          <div className="flex w-max animate-marquee items-center gap-12 hover:[animation-play-state:paused]">
            {[...clients, ...clients].map((c, i) => (
              <span key={i} aria-hidden={i >= clients.length} className="whitespace-nowrap font-display text-xl font-semibold tracking-[-0.03em] text-ink/30">
                {c}
              </span>
            ))}
          </div>
        </div>
      </section>

      <Services />

      {/* selected work: one row on desktop, a swipeable row on phones */}
      <section id="work" className="scroll-mt-20 bg-white py-16 sm:py-24">
        <Container>
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <SectionHeading eyebrow="Selected work" title={<>Real brands. <span className="text-violet">Real results.</span></>} />
            <Button href="/portfolio" variant="ghost" arrow className="self-start sm:self-auto">All {projects.length} projects</Button>
          </div>
        </Container>
        <div className="no-scrollbar mt-10 grid scroll-px-5 px-5 sm:scroll-px-8 sm:px-8 snap-x snap-mandatory auto-cols-[82%] grid-flow-col gap-4 overflow-x-auto pb-4 sm:auto-cols-[45%] lg:mx-auto lg:max-w-7xl lg:grid-flow-row lg:grid-cols-3 lg:gap-6 lg:overflow-visible lg:[&>*:nth-child(n+4)]:hidden">
          {featured.map((p) => (
            <div key={p.name} className="snap-start">
              <ProjectCard project={p} />
            </div>
          ))}
        </div>
      </section>

      <Testimonials limit={3} />
      <CTABand />
    </>
  );
}
