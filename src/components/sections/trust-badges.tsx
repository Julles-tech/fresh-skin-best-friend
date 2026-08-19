import { Container } from "@/components/ui/container";
import { Badge } from "@/components/ui/badge";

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
          {badges.map((label) => (
            <Badge key={label}>{label}</Badge>
          ))}
        </div>
      </Container>
    </section>
  );
}
