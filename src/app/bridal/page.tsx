import type { Metadata } from "next";
import Image from "next/image";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { ScriptNote } from "@/components/ui/script-note";
import { Reveal } from "@/components/ui/reveal";
import { TiltCard } from "@/components/ui/tilt-card";
import { CtaBand } from "@/components/sections/cta-band";
import { BridalPackageCard } from "@/components/sections/bridal-package-card";
import { bridalPackages } from "@/lib/data/bridal";
import { bridalAddOns } from "@/lib/data/services";

export const metadata: Metadata = {
  title: "Bridal Experience",
  description:
    "A full pre-wedding skin timeline, a facial with a custom charcuterie gift, and a wedding-morning skincare + makeup package from Fresh Skin Best Friend in Flowood, MS.",
};

export default function BridalPage() {
  return (
    <>
      <section className="border-b border-ink/10 bg-cream py-20 sm:py-24">
        <Container className="max-w-3xl">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-honey">
            The Bridal Experience
          </p>
          <h1 className="text-balance font-display text-4xl font-medium leading-[1.05] text-ink sm:text-5xl">
            Your skin, on the one day it&rsquo;s in every photo forever.
          </h1>
          <p className="mt-6 text-balance leading-relaxed text-ink-soft sm:text-lg">
            Wedding skin isn&rsquo;t a single appointment — it&rsquo;s a
            timeline. We build yours from engagement to send-off, so your
            wedding-morning facial is the finishing touch, not damage control.
          </p>
          <ScriptNote className="mt-6 block">bring your mom to the consult, i love a good chat</ScriptNote>
        </Container>
      </section>

      <section className="border-b border-ink/10 bg-sand py-20 sm:py-24">
        <Container>
          <SectionHeading eyebrow="Packages" title="Pick your starting point." align="center" className="mx-auto" />
          <div className="mt-14 grid gap-8 lg:grid-cols-3">
            {bridalPackages.map((pkg, i) => (
              <Reveal key={pkg.id} delay={i * 0.1} className="h-full">
                <TiltCard>
                  <BridalPackageCard pkg={pkg} addOns={bridalAddOns} />
                </TiltCard>
              </Reveal>
            ))}
          </div>
          <p className="mt-6 text-center text-xs text-ink-soft/70">
            Add any package to your cart, then continue to booking when you&rsquo;re ready.
          </p>
        </Container>
      </section>

      <section className="border-b border-ink/10 bg-cream py-20 sm:py-24">
        <Container className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading
              eyebrow="The Gift"
              title="The Pre-Wedding Bridal Facial ends with a charcuterie board built for you."
              description="A small, personal send-off — because your pre-wedding appointment shouldn't feel like just another treatment slot."
            />
          </div>
          <Reveal delay={0.1}>
            <TiltCard>
              <div className="hex-clip relative aspect-[4/3] w-full shadow-[0_20px_60px_rgba(198,138,62,0.25)]">
                <Image
                  src="/images/bridal-charcuterie-board.jpg"
                  alt="The custom charcuterie board gifted with the Pre-Wedding Bridal Facial"
                  fill
                  sizes="(min-width: 1024px) 560px, 480px"
                  className="object-cover"
                />
              </div>
            </TiltCard>
          </Reveal>
        </Container>
      </section>

      <CtaBand
        title="Start with a free bridal consultation."
        description="No commitment — just a plan for your skin between now and the aisle."
      />
    </>
  );
}
