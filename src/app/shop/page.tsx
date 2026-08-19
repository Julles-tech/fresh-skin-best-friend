import type { Metadata } from "next";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { ScriptNote } from "@/components/ui/script-note";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { TiltCard } from "@/components/ui/tilt-card";
import { CtaBand } from "@/components/sections/cta-band";
import { ProductCard } from "@/components/sections/product-card";
import { GiftCertificateCard } from "@/components/sections/gift-certificate-card";
import { products, giftCertificates } from "@/lib/data/products";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Shop — Fresh Luxe Organics & Gift Certificates",
  description:
    "Raw-honey and botanical skincare from Fresh Luxe Organics, plus gift certificates for Fresh Skin Best Friend in Flowood, MS.",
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
            {products.map((product, i) => (
              <Reveal key={product.id} delay={(i % 3) * 0.08} className="h-full">
                <TiltCard>
                  <ProductCard product={product} />
                </TiltCard>
              </Reveal>
            ))}
          </div>
          <p className="mt-6 text-xs text-ink-soft/70">
            Add any product to your cart, then continue to booking — pickup happens in-studio at your visit.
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
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {giftCertificates.map((gift, i) => (
              <Reveal key={gift.id} delay={i * 0.08} className="h-full">
                <TiltCard>
                  <GiftCertificateCard gift={gift} />
                </TiltCard>
              </Reveal>
            ))}
          </div>
          <div className="mt-10 flex flex-col items-center gap-2">
            <Button asChild variant="outline">
              <a href={`mailto:${siteConfig.email}?subject=Gift%20Certificate%20Request`}>
                Prefer to sort it out directly? Email us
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
