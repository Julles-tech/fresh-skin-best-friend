import { Hero } from "@/components/sections/hero";
import { TrustBadges } from "@/components/sections/trust-badges";
import { ValueProps } from "@/components/sections/value-props";
import { ServicesOverview } from "@/components/sections/services-overview";
import { FounderTeaser } from "@/components/sections/founder-teaser";
import { TestimonialsCarousel } from "@/components/sections/testimonials-carousel";
import { CtaBand } from "@/components/sections/cta-band";

export default function Home() {
  return (
    <>
      <Hero />
      <TrustBadges />
      <ValueProps />
      <ServicesOverview />
      <FounderTeaser />
      <TestimonialsCarousel />
      <CtaBand />
    </>
  );
}
