import { Quote } from "lucide-react";
import { testimonials } from "@/lib/content";
import { Container, SectionHeading } from "@/components/ui";
import Reveal from "@/components/Reveal";

export default function Testimonials({ limit = 6 }: { limit?: number }) {
  const list = testimonials.slice(0, limit);
  return (
    <section className="bg-mist py-12 sm:py-24">
      <Container>
        <SectionHeading
          align="center"
          eyebrow="Client feedback"
          title={<>Brands that <span className="text-metal">grew with us.</span></>}
        />
        <div className="no-scrollbar -mx-5 mt-7 flex sm:mt-10 snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-2 lg:mx-0 lg:grid lg:grid-cols-3 lg:overflow-visible lg:px-0">
          {list.map((t, i) => (
            <Reveal key={t.company + i} delay={(i % 3) * 0.08} className="w-[85vw] max-w-sm shrink-0 snap-center lg:w-auto lg:max-w-none">
              <figure className="flex h-full flex-col rounded-lg bg-white p-6 shadow-card sm:p-8">
                <Quote className="size-6 icon-metal sm:size-8" />
                <blockquote className="mt-3 flex-1 text-base leading-relaxed sm:text-[17px] text-ink/80">{t.quote}</blockquote>
                <figcaption className="mt-6 flex items-center gap-3">
                  <span className="grid size-11 place-items-center rounded-full bg-ink font-display font-bold text-white shadow-card">
                    {t.company[0]}
                  </span>
                  <span>
                    <span className="block font-semibold">{t.company}</span>
                    <span className="block text-sm text-ink/50">{t.who}</span>
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
