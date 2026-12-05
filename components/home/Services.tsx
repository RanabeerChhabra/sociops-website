import { services } from "@/lib/content";
import { Container, SectionHeading } from "@/components/ui";
import ServiceIcon from "@/components/ServiceIcon";

/** Everything we do, in one short list: what it is and the number that proves it. */
export default function Services() {
  return (
    <section id="services" className="scroll-mt-20 bg-mist py-16 sm:py-24">
      <Container>
        <SectionHeading
          eyebrow="What we do"
          title={<>One team for your <span className="text-metal">whole funnel.</span></>}
          intro="Pick one service or let us run all of it, from getting discovered to closing the sale."
        />
        <ul className="mt-10 grid gap-3 sm:mt-12 lg:grid-cols-2">
          {Object.values(services).map((s) => (
            <li key={s.title} className="flex items-center gap-4 bg-white p-4 shadow-card sm:gap-5 sm:p-6">
              <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-metal-tint icon-metal sm:size-12">
                <ServiceIcon name={s.icon} className="size-5 sm:size-6" />
              </span>
              <div className="min-w-0 flex-1">
                <h3 className="text-[15px] font-semibold leading-snug sm:text-lg">{s.title}</h3>
                <p className="mt-1 hidden text-sm leading-relaxed text-ink/55 sm:block">{s.short}</p>
              </div>
              <div className="shrink-0 text-right">
                <div className="font-display text-xl font-semibold tracking-[-0.03em] sm:text-2xl"><span className="text-metal">{s.stat}</span></div>
                <div className="hidden max-w-[9rem] text-[11px] leading-tight text-ink/45 sm:block">{s.statLabel}</div>
              </div>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
