import { funnel, services } from "@/lib/content";
import { Button, Container, SectionHeading } from "@/components/ui";
import Reveal from "@/components/Reveal";
import ServiceIcon from "@/components/ServiceIcon";

export default function GrowthEngine() {
  return (
    <section id="what-we-do" className="scroll-mt-16 bg-mist py-20 sm:py-32">
      <Container>
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="What we can do for you"
            title={<>One team for your <span className="text-violet">entire marketing funnel.</span></>}
            intro="Most brands juggle a designer, an ads freelancer and a web developer. We put marketing at the centre and connect every piece, from the first impression to the final sale."
          />
          <Button href="/services" variant="ghost" arrow className="self-start lg:self-auto">All services</Button>
        </div>

        <div className="relative mt-16 grid gap-6 lg:grid-cols-3">
          {/* connecting line */}
          <div aria-hidden className="absolute left-[16%] right-[16%] top-[42px] hidden h-px bg-ink/10 lg:block" />

          {funnel.map((stage, i) => (
            <Reveal key={stage.step} delay={i * 0.1} className="h-full">
              <div className="relative flex h-full flex-col rounded-3xl bg-white p-7 shadow-card ring-1 ring-ink/6 sm:p-8">
                <div className="flex items-center gap-4">
                  <span className="relative grid size-[52px] shrink-0 place-items-center rounded-2xl bg-ink font-display text-lg font-extrabold text-white shadow-[0_12px_24px_-10px_rgba(11,11,15,0.7)]">
                    {stage.step}
                  </span>
                  <h3 className="text-xl font-bold leading-tight tracking-tight">{stage.name}</h3>
                </div>
                <p className="mt-5 text-[15px] leading-relaxed text-ink/60">{stage.outcome}</p>

                <ul className="mt-6 space-y-3 border-t border-ink/8 pt-6">
                  {stage.services.map((key) => {
                    const s = services[key];
                    return (
                      <li key={key} className="flex gap-3.5 rounded-2xl p-3 transition hover:bg-mist">
                        <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-violet/10 text-violet">
                          <ServiceIcon name={s.icon} />
                        </span>
                        <span>
                          <span className="block font-semibold leading-snug">{s.title}</span>
                          <span className="mt-1 block text-sm leading-relaxed text-ink/55">{s.short}</span>
                        </span>
                      </li>
                    );
                  })}
                  {stage.step === "03" && (
                    <li className="flex gap-3.5 rounded-2xl p-3">
                      <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-ink font-display text-sm font-extrabold text-white">
                        %
                      </span>
                      <span>
                        <span className="block font-semibold leading-snug">Reporting & optimisation</span>
                        <span className="mt-1 block text-sm leading-relaxed text-ink/55">
                          Monthly growth reports, A/B tests and budget shifts toward what performs.
                        </span>
                      </span>
                    </li>
                  )}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
