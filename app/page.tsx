import HeroIntro from "@/components/home/HeroIntro";
import Services from "@/components/home/Services";
import Testimonials from "@/components/home/Testimonials";
import CTABand from "@/components/site/CTABand";
import ProjectCard from "@/components/ProjectCard";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container, SectionHeading } from "@/components/ui";
import { clients, projects, stats } from "@/lib/content";

export default function Home() {
  const featured = projects.filter((p) => p.featured);
  return (
    <>
      <HeroIntro />

      {/* proof: the numbers and who we've done it for */}
      <section className="bg-white py-8 sm:py-14">
        <Container className="grid grid-cols-4 gap-2 sm:gap-6">
          {stats.map((s) => (
            <div key={s.label} className="lg:px-8">
              <div className="font-display text-[1.65rem] font-semibold leading-none tracking-[-0.04em] sm:text-4xl">{s.value}</div>
              <div className="mt-1.5 text-[11px] leading-tight text-ink/55 sm:text-sm">{s.label}</div>
            </div>
          ))}
        </Container>
        <div className="relative mt-7 overflow-hidden sm:mt-10" aria-label="Some of our clients">
          <div className="flex w-max animate-marquee items-center gap-12 hover:[animation-play-state:paused]">
            {[...clients, ...clients].map((c, i) => (
              <span key={i} aria-hidden={i >= clients.length} className="whitespace-nowrap font-display text-lg font-semibold tracking-[-0.03em] text-ink/30 sm:text-xl">
                {c}
              </span>
            ))}
          </div>
        </div>
      </section>

      <Services />

      {/* selected work: one row on desktop, a swipeable row on phones */}
      <section id="work" className="scroll-mt-20 bg-white py-12 sm:py-24">
        <Container>
          <div className="flex items-end justify-between gap-4">
            <SectionHeading eyebrow="Selected work" title={<>Real brands. <span className="text-metal">Real results.</span></>} />
            <Link href="/portfolio" className="group inline-flex shrink-0 items-center gap-1.5 pb-1 text-[15px] font-semibold text-ink">
              <span className="sm:hidden">See all</span><span className="hidden sm:inline">All {projects.length} projects</span>
              <ArrowRight className="size-4 transition-transform duration-500 ease-out group-hover:translate-x-1" />
            </Link>
          </div>
        </Container>
        <div className="no-scrollbar mt-7 grid sm:mt-10 scroll-px-5 px-5 sm:scroll-px-8 sm:px-8 snap-x snap-mandatory auto-cols-[82%] grid-flow-col gap-4 overflow-x-auto pb-4 sm:auto-cols-[45%] lg:mx-auto lg:max-w-7xl lg:grid-flow-row lg:grid-cols-3 lg:gap-6 lg:overflow-visible lg:[&>*:nth-child(n+4)]:hidden">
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
