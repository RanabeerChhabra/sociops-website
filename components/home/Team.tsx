import Image from "next/image";
import { disciplines, founder } from "@/lib/content";
import { Container, SectionHeading, InstagramIcon, LinkedinIcon } from "@/components/ui";
import Reveal from "@/components/Reveal";

export default function Team({ heading = true }: { heading?: boolean }) {
  return (
    <section className="bg-mist py-20 sm:py-32">
      <Container>
        {heading && (
          <SectionHeading
            eyebrow="The team"
            title={<>The people behind <span className="text-gradient">your growth.</span></>}
            intro="You work directly with the people who plan and run your marketing, led by our founder."
          />
        )}

        <Reveal className={heading ? "mt-14" : ""}>
          <div className="grid overflow-hidden rounded-[2rem] bg-white shadow-[0_30px_80px_-30px_rgb(16_13_38/0.25)] ring-1 ring-ink/5 lg:grid-cols-[420px_1fr]">
            <div className="relative aspect-[4/5] lg:aspect-auto">
              <Image src={founder.photo} alt={founder.name} fill sizes="(min-width:1024px) 420px, 100vw" className="object-cover object-top" />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/80 to-transparent p-6 pt-24 lg:hidden">
                <p className="text-sm font-semibold uppercase tracking-[0.14em] text-white/70">{founder.role}</p>
                <p className="font-display text-2xl font-extrabold text-white">{founder.name}</p>
              </div>
            </div>

            <div className="flex flex-col p-7 sm:p-10 lg:p-14">
              <div className="hidden lg:block">
                <p className="text-sm font-semibold uppercase tracking-[0.14em] text-violet">{founder.role}</p>
                <h3 className="mt-2 text-4xl font-extrabold tracking-tight">{founder.name}</h3>
              </div>
              <div className="space-y-4 text-base leading-relaxed text-ink/65 lg:mt-6">
                {founder.bio.map((b) => <p key={b}>{b}</p>)}
              </div>
              <div className="mt-6 flex gap-2">
                {founder.links.map((l) => (
                  <a key={l.label} href={l.href} target="_blank" rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold ring-1 ring-ink/10 transition hover:ring-violet/50">
                    {l.label === "LinkedIn" ? <LinkedinIcon /> : <InstagramIcon />} {l.label}
                  </a>
                ))}
              </div>

              <div className="mt-10 border-t border-ink/8 pt-8">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ink/45">Our in-house team covers</p>
                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                  {disciplines.map((d) => (
                    <div key={d.title} className="flex gap-3 rounded-2xl bg-mist p-4">
                      <span className="mt-1.5 size-2 shrink-0 rounded-full brand-gradient" />
                      <div>
                        <p className="font-semibold">{d.title}</p>
                        <p className="text-sm text-ink/55">{d.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
