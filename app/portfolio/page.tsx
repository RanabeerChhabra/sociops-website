import type { Metadata } from "next";
import { projects } from "@/lib/content";
import { Container, PageHeader } from "@/components/ui";
import WorkGrid from "@/components/WorkGrid";
import Reels from "@/components/home/Reels";
import CTABand from "@/components/site/CTABand";

export const metadata: Metadata = {
  title: "Our work",
  description: "Websites, social media and lead generation projects for brands in weddings, consulting, e-commerce and more.",
};

export default function PortfolioPage() {
  return (
    <>
      <PageHeader
        eyebrow="Our work"
        title={<>Work that <span className="text-metal">speaks for itself.</span></>}
        intro={`${projects.length} projects across 10+ industries.`}
      />

      <section className="bg-mist py-10 sm:py-24">
        <Container>
          <WorkGrid />
        </Container>
      </section>

      <Reels title={<>Reels we&apos;ve <span className="text-metal-light">produced.</span></>} />

      <CTABand title="Want results like these?" />
    </>
  );
}
