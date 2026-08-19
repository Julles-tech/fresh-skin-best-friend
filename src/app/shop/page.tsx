import type { Metadata } from "next";
import { Gift } from "lucide-react";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { ScriptNote } from "@/components/ui/script-note";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CtaBand } from "@/components/sections/cta-band";
import { products, giftCertificates } from "@/lib/data/products";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Shop — Fresh Luxe Organics & Gift Certificates",
  description:
    "Raw-honey and botanical skincare from Fresh Luxe Organics, plus gift certificates for Herban Skin Bar in Flowood, MS.",
};

export default function ShopPage() {
  return (
    <>
      <section className="border-b border-ink/10 bg-cream py-20 sm:py-24">
        <Container className="max-w-3xl">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-honey">
            Fresh Luxe Organics
          </p>
          <h1 className="text-balance font-display text-4xl font-medium leading-[1.05] text-ink sm:text-5xl">
            Take the honey home with you.
          </h1>
          <p className="mt-6 text-balance leading-relaxed text-ink-soft sm:text-lg">
            The same raw honey and botanicals Jasmine uses in the treatment
            room, bottled for your own bathroom shelf.
          </p>
          <ScriptNote className="mt-6 block">the honey glow is not a gimmick, i promise</ScriptNote>
        </Container>
      </section>

      <section className="border-b border-ink/10 bg-sand py-20 sm:py-24">
        <Container>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((product) => (
              <Card key={product.name} className="flex flex-col">
                <div
                  className={`hex-clip mb-5 aspect-square w-full ${
                    product.flagship
                      ? "bg-[linear-gradient(155deg,#c68a3e_0%,#e0b06b_60%,#7d7d4a_100%)]"
                      : "bg-[linear-gradient(155deg,#a3a375_0%,#efe9da_70%)]"
                  }`}
                />
                {product.flagship && (
                  <span className="mb-2 w-fit rounded-full bg-honey/15 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-clay">
                    Flagship
                  </span>
                )}
                <h3 className="font-display text-lg font-medium text-ink">{product.name}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-soft">{product.description}</p>
                <div className="mt-5 flex items-center justify-between border-t border-ink/10 pt-4">
                  <span className="font-display text-lg font-medium text-sage-dark">{product.price}</span>
                  <Button asChild size="sm" variant="outline">
                    <a href={siteConfig.bookingUrl}>Ask to Buy</a>
                  </Button>
                </div>
              </Card>
            ))}
          </div>
          <p className="mt-6 text-xs text-ink-soft/70">
            Products are available in-studio and can be added to any booking. Online product checkout is coming soon.
          </p>
        </Container>
      </section>

      <section className="border-b border-ink/10 bg-cream py-20 sm:py-24">
        <Container>
          <SectionHeading
            eyebrow="Gift Certificates"
            title="Give the gift of a really good facial."
            align="center"
            className="mx-auto"
          />
          <div className="mt-14 grid gap-5 sm:grid-cols-3 lg:grid-cols-5">
            {giftCertificates.map((gift) => (
              <div
                key={gift.amount}
                className="flex flex-col items-center rounded-card border border-ink/10 bg-sand p-6 text-center transition-colors hover:border-honey"
              >
                <Gift className="mb-3 h-6 w-6 text-honey" />
                <p className="font-display text-2xl font-medium text-ink">{gift.amount}</p>
                <p className="mt-2 text-xs leading-relaxed text-ink-soft">{gift.blurb}</p>
              </div>
            ))}
          </div>
          <div className="mt-10 flex justify-center">
            <Button asChild size="lg" variant="honey">
              <a href={`mailto:${siteConfig.email}?subject=Gift%20Certificate%20Request`}>
                Request a Gift Certificate
              </a>
            </Button>
          </div>
        </Container>
      </section>

      <CtaBand
        title="Ready to try Fresh Luxe Organics for yourself?"
        description="Add any product to your next appointment, or ask about local pickup."
      />
    </>
  );
}
