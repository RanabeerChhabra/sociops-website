import { competencies, industries } from "@/lib/content";
import { Container, SectionHeading } from "@/components/ui";
import Reveal from "@/components/Reveal";

export default function Competencies() {
  return (
    <section className="bg-white py-20 sm:py-32">
      <Container>
        <div className="grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHeading
              eyebrow="Our core strengths"
              title={<>What we&apos;re <span className="text-gradient">best at.</span></>}
              intro="We're a focused team, not a generalist one. These are the four things we've proven again and again, with numbers to back them up."
            />
            <div className="mt-10">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ink/45">Industries we know deeply</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {industries.map((i) => (
                  <span key={i} className="rounded-full bg-mist px-4 py-2 text-sm font-medium text-ink/75 ring-1 ring-ink/5">
                    {i}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:gap-5">
            {competencies.map((c, i) => (
              <Reveal key={c.title} delay={(i % 2) * 0.1}>
                <div className="group relative h-full overflow-hidden rounded-3xl p-5 gradient-border transition hover:-translate-y-1 hover:shadow-xl hover:shadow-violet/10 sm:p-8">
                  <div className="font-display text-4xl font-extrabold tracking-tight text-gradient sm:text-6xl">{c.value}</div>
                  <div className="mt-2 text-xs font-medium text-ink/50 sm:text-sm">{c.label}</div>
                  <h3 className="mt-5 text-base font-bold leading-snug tracking-tight sm:mt-8 sm:text-xl">{c.title}</h3>
                  <p className="mt-2 hidden text-[15px] leading-relaxed text-ink/60 sm:block">{c.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
