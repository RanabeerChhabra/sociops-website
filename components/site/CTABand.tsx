import { Button, Container } from "@/components/ui";

export default function CTABand({
  title = "Ready to grow? Let's build your marketing plan.",
  intro = "We reply within 24 hours with ideas, not a sales pitch.",
}: { title?: string; intro?: string }) {
  return (
    <section className="bg-white py-12 sm:py-24">
      <Container>
        <div className="relative overflow-hidden rounded-[1.75rem] bg-ink px-6 py-10 text-white shadow-lift sm:rounded-[2rem] sm:px-14 sm:py-20">
          <div className="relative grid items-center gap-7 sm:gap-10 lg:grid-cols-[1.4fr_1fr]">
            <div>
              <h2 className="text-[2rem] leading-[1] sm:text-5xl">{title}</h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-white/65 sm:mt-5 sm:text-lg">{intro}</p>
            </div>
            <div className="lg:justify-self-end">
              <Button href="/contact" arrow className="w-full lg:w-auto">Get a free growth plan</Button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
