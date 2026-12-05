import { Mail, Phone } from "lucide-react";
import { contact } from "@/lib/content";
import { Button, Container } from "@/components/ui";

export default function CTABand({
  title = "Ready to grow? Let's build your marketing plan.",
  intro = "Tell us where you are and where you want to be. We'll come back within 24 hours with ideas, not a sales pitch.",
}: { title?: string; intro?: string }) {
  return (
    <section className="bg-white pb-20 sm:pb-24">
      <Container>
        <div className="relative overflow-hidden rounded-[2rem] bg-ink px-6 shadow-lift py-14 text-white sm:px-14 sm:py-20">
          <div className="relative grid items-center gap-10 lg:grid-cols-[1.4fr_1fr]">
            <div>
              <h2 className="text-3xl font-extrabold leading-[1.1] tracking-tight sm:text-5xl">{title}</h2>
              <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/65">{intro}</p>
            </div>
            <div className="flex flex-col gap-3 lg:items-end">
              <Button href="/contact" arrow className="w-full lg:w-auto">Get a free growth plan</Button>
              <div className="flex flex-col gap-2 text-sm font-medium text-white/90 sm:flex-row sm:gap-5 lg:justify-end">
                <a href={`mailto:${contact.email}`} className="inline-flex items-center justify-center gap-2 hover:text-white">
                  <Mail className="size-4" /> {contact.email}
                </a>
                <a href={contact.phoneHref} className="inline-flex items-center justify-center gap-2 hover:text-white">
                  <Phone className="size-4" /> {contact.phone}
                </a>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
