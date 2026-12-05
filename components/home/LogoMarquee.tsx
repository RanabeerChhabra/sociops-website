import { clients } from "@/lib/content";

export default function LogoMarquee() {
  const row = [...clients, ...clients];
  return (
    <section className="border-b border-ink/8 bg-white py-10">
      <p className="text-center text-xs font-semibold uppercase tracking-[0.18em] text-ink/45">
        Trusted by 50+ brands across India, UAE, UK &amp; US
      </p>
      <div className="relative mt-7 overflow-hidden">
        <div className="flex w-max animate-marquee items-center gap-12 hover:[animation-play-state:paused]">
          {row.map((c, i) => (
            <span key={i} className="whitespace-nowrap font-display text-xl font-semibold tracking-[-0.03em] text-ink/35">
              {c}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
