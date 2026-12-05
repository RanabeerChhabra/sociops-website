import type { Metadata } from "next";
import Image from "next/image";
import { posts, projects } from "@/lib/content";
import { Container, PageHeader, SectionHeading } from "@/components/ui";
import WorkGrid from "@/components/WorkGrid";
import Reels from "@/components/home/Reels";
import Testimonials from "@/components/home/Testimonials";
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
        title={<>Work that <span className="text-gradient-light">speaks for itself.</span></>}
        intro={`${projects.length} projects across 10+ industries. Filter by what you need, and click any card with an arrow to see it live.`}
      />

      <section className="bg-mist py-20 sm:py-24">
        <Container>
          <WorkGrid />
        </Container>
      </section>

      <Reels title={<>Reels we&apos;ve <span className="text-gradient-light">produced.</span></>} />

      <section className="bg-white py-20 sm:py-32">
        <Container>
          <SectionHeading
            eyebrow="Social design"
            title={<>Posts that <span className="text-gradient">build brands.</span></>}
            intro="Carousels and static posts designed to educate, build trust and drive enquiries."
          />
          <div className="no-scrollbar -mx-5 mt-12 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 sm:mx-0 sm:grid sm:grid-cols-3 sm:px-0 lg:grid-cols-5">
            {posts.map((p) => (
              <div key={p} className="relative aspect-[4/5] w-[70vw] shrink-0 snap-center overflow-hidden rounded-2xl ring-1 ring-ink/8 sm:w-auto">
                <Image src={`/posters/${p}.jpg`} alt="Social media post designed by Sociops Media" fill sizes="(min-width:1024px) 20vw, (min-width:640px) 33vw, 70vw" className="object-cover transition duration-500 hover:scale-105" />
              </div>
            ))}
          </div>
        </Container>
      </section>

      <Testimonials limit={9} />
      <CTABand title="Want results like these?" />
    </>
  );
}
