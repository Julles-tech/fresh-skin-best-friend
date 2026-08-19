import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { ScriptNote } from "@/components/ui/script-note";
import { Reveal } from "@/components/ui/reveal";
import { siteConfig } from "@/lib/site-config";

export function CtaBand({
  title = "Ready to meet your skin's new best friend?",
  description = "Book online in under two minutes — no phone tag, no waiting on a callback.",
  note = "xo, Jasmine",
}: {
  title?: string;
  description?: string;
  note?: string;
}) {
  return (
    <section className="relative overflow-hidden bg-sage py-20 sm:py-24">
      <div
        aria-hidden="true"
        className="honeycomb-bg absolute inset-0 opacity-30"
      />
      <Container className="relative flex flex-col items-center gap-6 text-center">
        <Reveal className="flex flex-col items-center gap-6">
          <h2 className="text-balance font-display text-3xl font-medium text-cream sm:text-4xl md:text-[2.75rem]">
            {title}
          </h2>
          <p className="max-w-xl text-balance text-cream/80 sm:text-lg">{description}</p>
          <Button asChild variant="honey" size="lg" className="mt-2">
            <a href={siteConfig.bookingUrl}>Book Your Visit</a>
          </Button>
          {note && <ScriptNote className="mt-1 text-cream" rotate="-1.5deg">{note}</ScriptNote>}
        </Reveal>
      </Container>
    </section>
  );
}
