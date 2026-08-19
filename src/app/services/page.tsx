import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/container";
import { ScriptNote } from "@/components/ui/script-note";
import { ServiceMenuSection } from "@/components/sections/service-menu";
import { CtaBand } from "@/components/sections/cta-band";
import {
  bodyTreatment,
  bodyTreatmentAddOns,
  eyebrowServices,
  eyebrowServicesAddOns,
  facialTreatments,
  facialTreatmentsAddOns,
  hairRemovalServices,
  hairRemovalAddOns,
  holisticTreatments,
  holisticTreatmentsAddOns,
  organicSkinPeel,
  organicSkinPeelAddOns,
} from "@/lib/data/services";

export const metadata: Metadata = {
  title: "Services & Pricing",
  description:
    "Full menu and pricing for facials, waxing, Green PEEL® organic peels, and holistic treatments at Fresh Skin Best Friend in Flowood, MS.",
};

const jumpLinks = [
  { href: "#body-treatment", label: "Body Treatment" },
  { href: "#eyebrow-services", label: "Eyebrow Services" },
  { href: "#facial-treatments", label: "Facial Treatments" },
  { href: "#hair-removal-services", label: "Hair Removal" },
  { href: "#holistic-treatments", label: "Holistic Treatments" },
  { href: "#organic-skin-peel", label: "Organic Skin Peel" },
];

export default function ServicesPage() {
  return (
    <>
      <section className="border-b border-ink/10 bg-cream py-20 sm:py-24">
        <Container>
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-honey">
            The Full Menu
          </p>
          <h1 className="max-w-2xl text-balance font-display text-4xl font-medium leading-[1.05] text-ink sm:text-5xl">
            Every service, every price — no phone call required.
          </h1>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-ink-soft">
            Tap any service below for the full details and add-ons, then add
            it to your cart — build out your visit and check out from the
            cart when you&rsquo;re ready.
          </p>
          <ScriptNote className="mt-5 block">not sure what you need? just ask me</ScriptNote>
          <div className="mt-8 flex flex-wrap gap-2">
            {jumpLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="rounded-full border border-ink/15 px-4 py-2 text-sm font-medium text-ink-soft transition-colors hover:border-sage hover:text-sage-dark"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/bridal"
              className="rounded-full border border-ink/15 px-4 py-2 text-sm font-medium text-ink-soft transition-colors hover:border-sage hover:text-sage-dark"
            >
              Bridal Experience
            </Link>
            <Link
              href="/membership"
              className="rounded-full border border-ink/15 px-4 py-2 text-sm font-medium text-ink-soft transition-colors hover:border-sage hover:text-sage-dark"
            >
              Memberships
            </Link>
          </div>
        </Container>
      </section>

      <ServiceMenuSection
        category={bodyTreatment}
        categoryLabel="Body Treatment"
        tint="cream"
        addOns={bodyTreatmentAddOns}
      />
      <ServiceMenuSection
        category={eyebrowServices}
        categoryLabel="Eyebrow Services"
        tint="sand"
        addOns={eyebrowServicesAddOns}
      />
      <ServiceMenuSection
        category={facialTreatments}
        categoryLabel="Facial Treatment"
        tint="cream"
        addOns={facialTreatmentsAddOns}
      />
      <ServiceMenuSection
        category={hairRemovalServices}
        categoryLabel="Hair Removal"
        tint="sand"
        addOns={hairRemovalAddOns}
      />
      <ServiceMenuSection
        category={holisticTreatments}
        categoryLabel="Holistic Treatment"
        tint="cream"
        addOns={holisticTreatmentsAddOns}
      />
      <ServiceMenuSection
        category={organicSkinPeel}
        categoryLabel="Organic Skin Peel"
        tint="sand"
        addOns={organicSkinPeelAddOns}
      />

      <CtaBand
        title="Still not sure which one is right?"
        description="Book the New Client + Consultation and Jasmine will build the plan with you."
      />
    </>
  );
}
