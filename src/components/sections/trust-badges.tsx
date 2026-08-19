import { Container } from "@/components/ui/container";
import { Badge } from "@/components/ui/badge";
import { Reveal } from "@/components/ui/reveal";

const badges = [
  "Licensed Holistic Esthetician",
  "6+ Years in Practice",
  "Professional Beekeeper",
  "Clean, Non-Toxic Formulas",
  "Solo Chair — Always Jasmine",
];

export function TrustBadges() {
  return (
    <section className="border-b border-ink/10 bg-cream py-10">
      <Container>
        <div className="flex flex-wrap items-center justify-center gap-3">
          {badges.map((label, i) => (
            <Reveal key={label} delay={i * 0.06} y={10}>
              <Badge>{label}</Badge>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
