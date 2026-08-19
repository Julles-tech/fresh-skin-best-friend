import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Card } from "@/components/ui/card";
import { Reveal } from "@/components/ui/reveal";
import { TiltCard } from "@/components/ui/tilt-card";

const categories = [
  {
    title: "Facial Treatments",
    href: "/services#facial-treatments",
    blurb: "Custom, enzyme, oxygen infusion, microdermabrasion, and kid-friendly facials — built for your skin, not a menu tier.",
    range: "$45 – $171",
  },
  {
    title: "Organic Skin Peel",
    href: "/services#organic-skin-peel",
    blurb: "A 100% herbal Green PEEL® line for real renewal without harsh acids.",
    range: "$156 – $333",
  },
  {
    title: "Hair Removal",
    href: "/services#hair-removal-services",
    blurb: "Brow to Brazilian, hard wax, gentle hands, honest timing advice.",
    range: "$14 – $83",
  },
  {
    title: "Bridal Experience",
    href: "/bridal",
    blurb: "A full skin-prep timeline ending in a wedding-morning facial and glow.",
    range: "$250 – $375",
  },
  {
    title: "Memberships",
    href: "/membership",
    blurb: "Monthly facials and waxing on autopilot, with member-only pricing.",
    range: "$65 – $175/mo",
  },
  {
    title: "Fresh Luxe Organics",
    href: "/shop",
    blurb: "Raw-honey and botanical skincare, made and bottled by Jasmine.",
    range: "$24 – $42",
  },
];

export function ServicesOverview() {
  return (
    <section id="services" className="border-b border-ink/10 bg-sand py-20 sm:py-28">
      <Container>
        <Reveal className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeading
            eyebrow="The Menu"
            title="Every way we take care of your skin."
            description="One-off, packaged, or on a monthly plan — pick what fits."
          />
          <Link
            href="/services"
            className="hidden shrink-0 items-center gap-1.5 text-sm font-semibold text-sage-dark hover:text-sage sm:flex"
          >
            View full pricing <ArrowRight className="h-4 w-4" />
          </Link>
        </Reveal>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((cat, i) => (
            <Reveal key={cat.title} delay={(i % 3) * 0.08} className="h-full">
              <TiltCard>
                <Link href={cat.href} className="group block h-full">
                  <Card className="flex h-full flex-col justify-between">
                    <div>
                      <h3 className="font-display text-xl font-medium text-ink">{cat.title}</h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-ink-soft">{cat.blurb}</p>
                    </div>
                    <div className="mt-6 flex items-center justify-between border-t border-ink/10 pt-4">
                      <span className="text-sm font-semibold text-sage-dark">{cat.range}</span>
                      <ArrowRight className="h-4 w-4 text-honey transition-transform group-hover:translate-x-1" />
                    </div>
                  </Card>
                </Link>
              </TiltCard>
            </Reveal>
          ))}
        </div>

        <Link
          href="/services"
          className="mt-8 flex items-center gap-1.5 text-sm font-semibold text-sage-dark hover:text-sage sm:hidden"
        >
          View full pricing <ArrowRight className="h-4 w-4" />
        </Link>
      </Container>
    </section>
  );
}
