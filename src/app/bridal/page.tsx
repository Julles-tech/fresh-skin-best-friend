import type { Metadata } from "next";
import { Check, Gift } from "lucide-react";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { ScriptNote } from "@/components/ui/script-note";
import { Button } from "@/components/ui/button";
import { CtaBand } from "@/components/sections/cta-band";
import { bridalPackages } from "@/lib/data/bridal";
import { siteConfig } from "@/lib/site-config";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Bridal Experience",
  description:
    "A full pre-wedding skin timeline, wedding-morning facial, and bridal makeup package — with a custom charcuterie gift — from Herban Skin Bar in Flowood, MS.",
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
            {bridalPackages.map((pkg) => (
              <div
                key={pkg.name}
                className={cn(
                  "flex flex-col rounded-card border p-8",
                  pkg.featured
                    ? "border-honey bg-cream shadow-[0_20px_50px_rgba(198,138,62,0.18)] lg:-translate-y-3"
                    : "border-ink/10 bg-cream"
                )}
              >
                {pkg.featured && (
                  <span className="mb-4 inline-flex w-fit items-center gap-1.5 rounded-full bg-honey/15 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-clay">
                    <Gift className="h-3.5 w-3.5" /> Includes bridal gift
                  </span>
                )}
                <h3 className="font-display text-2xl font-medium text-ink">{pkg.name}</h3>
                <p className="mt-1 text-xs uppercase tracking-wide text-ink-soft/70">{pkg.duration}</p>
                <p className="mt-4 text-3xl font-display font-medium text-sage-dark">{pkg.price}</p>
                <p className="mt-4 text-sm leading-relaxed text-ink-soft">{pkg.description}</p>
                <ul className="mt-6 flex-1 space-y-2.5">
                  {pkg.includes.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-ink-soft">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-sage" />
                      {item}
                    </li>
                  ))}
                </ul>
                <Button asChild variant={pkg.featured ? "honey" : "outline"} className="mt-8">
                  <a href={siteConfig.bookingUrl}>
                    {pkg.price === "Free" ? "Book Free Consultation" : "Book This Package"}
                  </a>
                </Button>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="border-b border-ink/10 bg-cream py-20 sm:py-24">
        <Container className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading
              eyebrow="The Gift"
              title="Every full package ends with a charcuterie board built for you."
              description="A small, personal send-off — because your wedding-morning appointment shouldn't feel like just another treatment slot."
            />
          </div>
          <div className="hex-clip aspect-[4/3] w-full bg-[linear-gradient(155deg,#c68a3e_0%,#8c5a3c_60%,#7d7d4a_100%)] shadow-[0_20px_60px_rgba(198,138,62,0.25)]" />
        </Container>
      </section>

      <CtaBand
        title="Start with a free bridal consultation."
        description="No commitment — just a plan for your skin between now and the aisle."
      />
    </>
  );
}
