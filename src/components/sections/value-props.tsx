import { Leaf, Award, HeartHandshake, Hexagon } from "lucide-react";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";

const props = [
  {
    icon: Hexagon,
    title: "She keeps the bees",
    description:
      "Jasmine is a licensed holistic esthetician and a professional beekeeper — the raw honey in Fresh Luxe Organics is hers, harvested by hand.",
  },
  {
    icon: Leaf,
    title: "Clean, always",
    description:
      "No parabens, sulfates, synthetic fragrance, or filler ingredients — in the treatment room or on the shelf. Beauty, rooted in nature.",
  },
  {
    icon: Award,
    title: "6+ years, one chair",
    description:
      "You'll always get Jasmine, not whoever's on shift. Every visit builds on the last one instead of starting over.",
  },
  {
    icon: HeartHandshake,
    title: "Best-friend energy",
    description:
      "Honest advice over upsells. If you don't need the deluxe package, she'll tell you — and mean it.",
  },
];

export function ValueProps() {
  return (
    <section className="border-b border-ink/10 bg-cream py-20 sm:py-28">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Why Fresh Skin Best Friend"
            title="Skincare that actually knows your skin."
            description="Not a franchise, not a script — just one esthetician who treats your face like it's her own reputation on the line."
          />
        </Reveal>
        <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {props.map((item, i) => (
            <Reveal key={item.title} delay={i * 0.08}>
              <div className="group">
                <div className="hex-clip mb-5 flex h-14 w-14 items-center justify-center bg-sage/12 text-sage-dark transition-all duration-300 group-hover:scale-110 group-hover:rotate-[8deg] group-hover:bg-honey/20 group-hover:text-honey">
                  <item.icon className="h-6 w-6" strokeWidth={1.75} />
                </div>
                <h3 className="font-display text-lg font-medium text-ink">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">{item.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
