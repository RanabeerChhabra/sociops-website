import { Quote } from "lucide-react";
import { testimonials } from "@/lib/content";
import { Container, SectionHeading } from "@/components/ui";
import Reveal from "@/components/Reveal";

export default function Testimonials({ limit = 6 }: { limit?: number }) {
  const list = testimonials.slice(0, limit);
  return (
    <section className="bg-white py-20 sm:py-32">
      <Container>
        <SectionHeading
          align="center"
          eyebrow="Client feedback"
          title={<>Brands that <span className="text-violet">grew with us.</span></>}
        />
        <div className="no-scrollbar -mx-5 mt-14 flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-2 md:mx-0 md:grid md:grid-cols-2 md:overflow-visible md:px-0 lg:grid-cols-3">
          {list.map((t, i) => (
            <Reveal key={t.company + i} delay={(i % 3) * 0.08} className="w-[85vw] max-w-sm shrink-0 snap-center md:w-auto md:max-w-none">
              <figure className="flex h-full flex-col rounded-3xl bg-white p-7 shadow-card ring-1 ring-ink/6 sm:p-8">
                <Quote className="size-8 text-violet" />
                <blockquote className="mt-4 flex-1 text-[17px] leading-relaxed text-ink/80">{t.quote}</blockquote>
                <figcaption className="mt-8 flex items-center gap-3">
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
