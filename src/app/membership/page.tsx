import type { Metadata } from "next";
import { Check } from "lucide-react";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { ScriptNote } from "@/components/ui/script-note";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { TiltCard } from "@/components/ui/tilt-card";
import { CtaBand } from "@/components/sections/cta-band";
import { memberships } from "@/lib/data/membership";
import { siteConfig } from "@/lib/site-config";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Membership Plans",
  description:
    "Monthly facial and waxing memberships from Fresh Skin Best Friend — Bare, Deluxe Bare, Full Maintenance, and the Skincare Wellness Plan.",
};

export default function MembershipPage() {
  return (
    <>
      <section className="border-b border-ink/10 bg-cream py-20 sm:py-24">
        <Container className="max-w-3xl">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-honey">
            Membership
          </p>
          <h1 className="text-balance font-display text-4xl font-medium leading-[1.05] text-ink sm:text-5xl">
            Great skin, on autopilot.
          </h1>
          <p className="mt-6 text-balance leading-relaxed text-ink-soft sm:text-lg">
            No contracts, no punch cards to lose. Pick a plan, get first pick
            of the calendar every month, and let consistency do the work
            products alone never can.
          </p>
          <ScriptNote className="mt-6 block">this is how i keep my regulars glowing</ScriptNote>
        </Container>
      </section>

      <section className="border-b border-ink/10 bg-sand py-20 sm:py-24">
        <Container>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {memberships.map((tier, i) => (
              <Reveal key={tier.name} delay={i * 0.08} className="h-full">
                <TiltCard>
                  <div
                    className={cn(
                      "flex h-full flex-col rounded-card border p-7",
                      tier.featured
                        ? "border-honey bg-cream shadow-[0_20px_50px_rgba(198,138,62,0.18)] lg:-translate-y-3"
                        : "border-ink/10 bg-cream"
                    )}
                  >
                    {tier.featured && (
                      <span className="mb-3 inline-flex w-fit rounded-full bg-honey/15 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-clay">
                        Most Popular
                      </span>
                    )}
                    <h3 className="font-display text-xl font-medium text-ink">{tier.name}</h3>
                    <p className="mt-3 flex items-baseline gap-1">
                      <span className="font-display text-3xl font-medium text-sage-dark">{tier.price}</span>
                      <span className="text-sm text-ink-soft">{tier.period}</span>
                    </p>
                    {tier.setupFee && <p className="mt-1 text-xs text-ink-soft/70">+ {tier.setupFee}</p>}
                    <p className="mt-3 text-sm leading-relaxed text-ink-soft">{tier.description}</p>
                    <ul className="mt-6 flex-1 space-y-2.5">
                      {tier.features.map((feature) => (
                        <li key={feature} className="flex items-start gap-2.5 text-sm text-ink-soft">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-sage" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                    <Button asChild variant={tier.featured ? "honey" : "outline"} className="mt-7">
                      <a href={siteConfig.bookingUrl}>Join {tier.name}</a>
                    </Button>
                  </div>
                </TiltCard>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="border-b border-ink/10 bg-cream py-16">
        <Container>
          <SectionHeading
            eyebrow="Good to Know"
            title="How membership works"
            className="mx-auto"
            align="center"
          />
          <div className="mx-auto mt-10 grid max-w-3xl gap-8 sm:grid-cols-3">
            <Reveal delay={0}>
              <h3 className="font-display text-base font-medium text-ink">No contracts</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                Month-to-month billing. Cancel or pause with 5 days&rsquo; notice before renewal.
              </p>
            </Reveal>
            <Reveal delay={0.08}>
              <h3 className="font-display text-base font-medium text-ink">Visits don&rsquo;t roll over</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                Book your monthly visit anytime in the billing cycle — just use it before it resets.
              </p>
            </Reveal>
            <Reveal delay={0.16}>
              <h3 className="font-display text-base font-medium text-ink">Stack the discounts</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                Member product discounts apply automatically at checkout, in-studio or online.
              </p>
            </Reveal>
          </div>
        </Container>
      </section>

      <CtaBand title="Ready to make your skin a habit?" />
    </>
  );
}
