import type { Metadata } from "next";
import { Container } from "@/components/ui/container";
import { ScriptNote } from "@/components/ui/script-note";
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion";
import { Reveal } from "@/components/ui/reveal";
import { CtaBand } from "@/components/sections/cta-band";
import { faqs } from "@/lib/data/faq";

export const metadata: Metadata = {
  title: "FAQ",
  description:
    "Answers to common questions about facials, waxing, memberships, and booking at Fresh Skin Best Friend in Flowood, MS.",
};

export default function FaqPage() {
  return (
    <>
      <section className="border-b border-ink/10 bg-cream py-20 sm:py-24">
        <Container className="max-w-3xl">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-honey">
            Questions
          </p>
          <h1 className="text-balance font-display text-4xl font-medium leading-[1.05] text-ink sm:text-5xl">
            Everything you were going to ask anyway.
          </h1>
          <ScriptNote className="mt-5 block">still stuck? just text the studio</ScriptNote>
        </Container>
      </section>

      <section className="border-b border-ink/10 bg-cream py-16 sm:py-20">
        <Container className="max-w-3xl">
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((item, i) => (
              <Reveal key={item.q} delay={Math.min(i, 5) * 0.05} y={12}>
                <AccordionItem value={`item-${i}`}>
                  <AccordionTrigger>{item.q}</AccordionTrigger>
                  <AccordionContent>{item.a}</AccordionContent>
                </AccordionItem>
              </Reveal>
            ))}
          </Accordion>
        </Container>
      </section>

      <CtaBand />
    </>
  );
}
