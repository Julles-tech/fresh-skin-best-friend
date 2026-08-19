import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/container";
import { ScriptNote } from "@/components/ui/script-note";
import { ServiceMenuSection } from "@/components/sections/service-menu";
import { CtaBand } from "@/components/sections/cta-band";
import { facials, greenPeel, waxing } from "@/lib/data/services";

export const metadata: Metadata = {
  title: "Services & Pricing",
  description:
    "Full menu and pricing for facials, Green PEEL® organic peels, and waxing at Herban Skin Bar in Flowood, MS.",
};

const jumpLinks = [
  { href: "#facials", label: "Facials" },
  { href: "#green-peel", label: "Green PEEL®" },
  { href: "#waxing", label: "Waxing" },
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

      <ServiceMenuSection category={facials} tint="cream" />
      <ServiceMenuSection category={greenPeel} tint="sand" />
      <ServiceMenuSection category={waxing} tint="cream" />

      <CtaBand
        title="Still not sure which one is right?"
        description="Book the New Client + Consultation and Jasmine will build the plan with you."
      />
    </>
  );
}
