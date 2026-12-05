import { processSteps } from "@/lib/content";
import { Container, SectionHeading } from "@/components/ui";
import Reveal from "@/components/Reveal";

export default function Process() {
  return (
    <section className="bg-white py-20 sm:py-32">
      <Container>
        <SectionHeading
          align="center"
          eyebrow="How we work"
          title={<>A simple process. <span className="text-violet">Measurable results.</span></>}
          intro="You always know what we're doing, why we're doing it and what it's delivering."
        />
        <ol className="relative mt-12 grid gap-3 sm:mt-16 sm:gap-6 md:grid-cols-2 lg:grid-cols-4">
          <div aria-hidden className="absolute left-0 right-0 top-7 hidden h-px bg-ink/10 lg:block" />
          {processSteps.map((p, i) => (
            <Reveal key={p.step} delay={i * 0.08}>
              <li className="relative flex h-full gap-5 rounded-3xl bg-white p-5 shadow-card ring-1 ring-ink/6 sm:block sm:p-7">
                <span className="relative grid size-12 shrink-0 place-items-center sm:size-14 rounded-full bg-ink font-display text-lg font-extrabold text-white shadow-[0_10px_20px_-8px_rgba(11,11,15,0.6)]">
                  {p.step}
                </span>
                <div><h3 className="text-lg font-bold tracking-tight sm:mt-6 sm:text-xl">{p.title}</h3>
                <p className="mt-1 text-[15px] leading-relaxed text-ink/60 sm:mt-2">{p.desc}</p></div>
              </li>
            </Reveal>
          ))}
        </ol>
      </Container>
    </section>
  );
}
