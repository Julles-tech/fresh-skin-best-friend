import type { Metadata } from "next";
import { Quote, Newspaper } from "lucide-react";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Card } from "@/components/ui/card";
import { CtaBand } from "@/components/sections/cta-band";
import { testimonials, pressMentions, communityPrograms } from "@/lib/data/testimonials";

export const metadata: Metadata = {
  title: "Testimonials & Press",
  description:
    "What clients say about Herban Skin Bar, plus local press and community programming from Flowood, MS's holistic esthetics studio.",
};

export default function TestimonialsPage() {
  return (
    <>
      <section className="border-b border-ink/10 bg-cream py-20 sm:py-24">
        <Container className="max-w-3xl">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-honey">
            Real Talk
          </p>
          <h1 className="text-balance font-display text-4xl font-medium leading-[1.05] text-ink sm:text-5xl">
            Don&rsquo;t just take our word for it.
          </h1>
        </Container>
      </section>

      <section className="border-b border-ink/10 bg-sand py-20 sm:py-24">
        <Container>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {testimonials.map((t) => (
              <Card key={t.name} className="flex flex-col">
                <Quote className="mb-4 h-6 w-6 text-honey" />
                <p className="flex-1 text-balance leading-relaxed text-ink">&ldquo;{t.quote}&rdquo;</p>
                <p className="mt-5 text-sm font-medium text-ink-soft">
                  {t.name} <span className="font-normal text-ink-soft/70">&middot; {t.context}</span>
                </p>
              </Card>
            ))}
          </div>
        </Container>
      </section>

      <section className="border-b border-ink/10 bg-cream py-20 sm:py-24">
        <Container className="grid gap-14 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow="In the Press" title="Featured coverage" />
            <div className="mt-8 space-y-5">
              {pressMentions.map((press) => (
                <div key={press.outlet} className="flex items-start gap-3">
                  <Newspaper className="mt-1 h-5 w-5 shrink-0 text-sage" />
                  <div>
                    <p className="font-display text-base font-medium text-ink">{press.outlet}</p>
                    <p className="text-sm text-ink-soft">{press.note}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div>
            <SectionHeading eyebrow="In the Community" title="Beyond the treatment room" />
            <div className="mt-8 space-y-6">
              {communityPrograms.map((program) => (
                <div key={program.name} className="border-l-2 border-sage pl-5">
                  <h3 className="font-display text-lg font-medium text-ink">{program.name}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">{program.description}</p>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      <CtaBand title="Come find out what the glow-up is about." />
    </>
  );
}
