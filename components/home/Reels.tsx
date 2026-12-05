import { reels, contact } from "@/lib/content";
import { Button, Container, SectionHeading, InstagramIcon } from "@/components/ui";
import AutoVideo from "@/components/AutoVideo";

export default function Reels({ title }: { title?: React.ReactNode }) {
  return (
    <section className="overflow-hidden bg-ink py-20 text-white sm:py-32">
      <Container>
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            dark
            eyebrow="Content we create"
            title={title ?? <>Content that <span className="text-violet-light">stops the scroll.</span></>}
            intro="Shot, edited and published by our in-house production team. A few recent reels from client accounts."
          />
          <Button href={contact.instagram} external variant="ghost-dark" className="self-start lg:self-auto">
            <InstagramIcon /> Follow {contact.instagramHandle}
          </Button>
        </div>
      </Container>

      <div className="no-scrollbar mt-14 flex snap-x snap-mandatory gap-4 overflow-x-auto bleed-x pb-2 sm:gap-5">
        {reels.map((r) => (
          <figure key={r.src} className="relative w-[58vw] max-w-[260px] shrink-0 snap-start sm:w-[240px]">
            <div className="aspect-[9/16] overflow-hidden rounded-3xl bg-white/5 shadow-[0_24px_50px_-20px_rgba(0,0,0,0.9)] ring-1 ring-white/10">
              <AutoVideo name={r.src} label={r.label} />
            </div>
            <figcaption className="absolute bottom-3 left-3 rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-ink shadow-card">
              {r.label}
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
