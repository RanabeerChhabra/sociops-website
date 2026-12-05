import Image from "next/image";
import { disciplines, founder } from "@/lib/content";
import { Container, SectionHeading, InstagramIcon, LinkedinIcon } from "@/components/ui";
import Reveal from "@/components/Reveal";

export default function Team({ heading = true }: { heading?: boolean }) {
  return (
    <section className="bg-mist py-12 sm:py-32">
      <Container>
        {heading && (
          <SectionHeading
            eyebrow="The team"
            title={<>The people behind <span className="text-metal">your growth.</span></>}
          />
        )}

        <Reveal className={heading ? "mt-8 sm:mt-14" : ""}>
          <div className="grid overflow-hidden rounded-[2rem] bg-white shadow-lift lg:grid-cols-[420px_1fr]">
            <div className="relative aspect-square sm:aspect-[4/5] lg:aspect-auto">
              <Image src={founder.photo} alt={founder.name} fill sizes="(min-width:1024px) 420px, 100vw" className="object-cover object-top" />
              <div className="absolute inset-x-4 bottom-4 rounded-md bg-ink/90 p-4 shadow-lift backdrop-blur lg:hidden">
                <p className="text-sm font-semibold uppercase tracking-[0.14em] text-white/70">{founder.role}</p>
                <p className="font-display text-2xl font-semibold text-white">{founder.name}</p>
              </div>
            </div>

            <div className="flex flex-col p-6 sm:p-10 lg:p-14">
              <div className="hidden lg:block">
                <p className="text-sm font-semibold uppercase tracking-[0.14em] text-metal">{founder.role}</p>
                <h3 className="mt-2 text-4xl font-semibold tracking-tight">{founder.name}</h3>
              </div>
              <div className="space-y-4 text-base leading-relaxed text-ink/65 max-sm:[&>p+p]:hidden lg:mt-6">
                {founder.bio.map((b) => <p key={b}>{b}</p>)}
              </div>
              <div className="mt-6 flex gap-2">
                {founder.links.map((l) => (
                  <a key={l.label} href={l.href} target="_blank" rel="noopener noreferrer"
                    className="btn-shape-sm inline-flex items-center gap-2 bg-mist px-4 py-2 text-sm font-semibold transition duration-300 hover:bg-ink hover:text-white">
                    {l.label === "LinkedIn" ? <LinkedinIcon /> : <InstagramIcon />} {l.label}
                  </a>
                ))}
              </div>

              <div className="mt-8 sm:mt-10">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ink/45">Our in-house team covers</p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {disciplines.map((d) => (
                    <li key={d} className="flex items-center gap-2 rounded-full bg-mist px-3.5 py-2 text-sm font-semibold">
                      <span className="size-1.5 shrink-0 rounded-full metal-violet" />
                      {d}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
