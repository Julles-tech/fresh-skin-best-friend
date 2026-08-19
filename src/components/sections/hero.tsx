import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { HandwrittenNote } from "@/components/ui/handwritten-note";
import { HeroScene } from "@/components/three/hero-scene";
import { HeroPortrait } from "@/components/sections/hero-portrait";
import { siteConfig } from "@/lib/site-config";

const PORTRAIT_SRC = "/images/jasmine-hero.jpg";

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-ink/10 bg-cream">
      <HeroScene />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-cream/40 via-cream/70 to-cream"
      />
      <Container className="relative grid min-h-[88vh] items-center gap-16 py-28 sm:py-32 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10">
        <div>
          <p className="mb-5 animate-fade-up text-xs font-semibold uppercase tracking-[0.25em] text-honey">
            Flowood, MS &middot; Holistic Esthetics
          </p>
          <h1
            className="max-w-xl animate-fade-up text-balance font-display text-4xl font-medium leading-[1.05] text-ink sm:text-6xl lg:text-6xl"
            style={{ animationDelay: "80ms" }}
          >
            Beauty, rooted in <em className="italic text-sage-dark">nature</em> — skincare made by someone who grows what&rsquo;s in it.
          </h1>
          <p
            className="mt-6 max-w-xl animate-fade-up text-balance text-base leading-relaxed text-ink-soft sm:text-lg"
            style={{ animationDelay: "150ms" }}
          >
            Clean, non-toxic facials, waxing, and organic peels from a licensed
            esthetician and beekeeper who harvests her own raw honey — no
            scripts, no upsells, just skin that actually gets better.
          </p>
          <div
            className="mt-9 flex animate-fade-up flex-wrap items-center gap-4"
            style={{ animationDelay: "220ms" }}
          >
            <Button asChild size="lg" variant="honey">
              <a href={siteConfig.bookingUrl}>
                Book Your Visit <ArrowRight className="h-4 w-4" />
              </a>
            </Button>
            <Button asChild size="lg" variant="outline">
              <a href="/services">See the Full Menu</a>
            </Button>
          </div>
        </div>

        <div className="relative">
          <HeroPortrait src={PORTRAIT_SRC} />
          <div className="mt-6 flex justify-center lg:absolute lg:-bottom-4 lg:-left-10 lg:mt-0 lg:justify-start">
            <HandwrittenNote
              rotate="-3deg"
              className="text-[2.25rem] sm:text-[2.8125rem]"
            >
              Heeyyyyy, I&apos;m Jasmine!
            </HandwrittenNote>
          </div>
        </div>
      </Container>
    </section>
  );
}
