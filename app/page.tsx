import Hero from "@/components/home/Hero";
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

export default function Home() {
  return (
    <>
      <Hero />
      <LogoMarquee />
      <GrowthEngine />
      <Competencies />

      <section className="bg-mist py-20 sm:py-32">
        <Container>
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <SectionHeading
              eyebrow="Selected work"
              title={<>Real brands. <span className="text-gradient">Real results.</span></>}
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
