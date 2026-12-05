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
        title={<>Work that <span className="text-violet">speaks for itself.</span></>}
        intro={`${projects.length} projects across 10+ industries. Filter by what you need, and click any card with an arrow to see it live.`}
      />

      <section className="bg-mist py-20 sm:py-24">
        <Container>
          <WorkGrid />
        </Container>
      </section>

      <Reels title={<>Reels we&apos;ve <span className="text-violet-light">produced.</span></>} />

      <CTABand title="Want results like these?" />
    </>
  );
}
