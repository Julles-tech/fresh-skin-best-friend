import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { TiltCard } from "@/components/ui/tilt-card";
import { ServiceDetailCard } from "@/components/sections/service-detail-card";
import type { AddOn, ServiceCategory } from "@/lib/data/services";

export function ServiceMenuSection({
  category,
  categoryLabel,
  tint = "cream",
  addOns,
}: {
  category: ServiceCategory;
  categoryLabel: string;
  tint?: "cream" | "sand";
  addOns?: AddOn[];
}) {
  return (
    <section
      id={category.id}
      className={`scroll-mt-24 border-b border-ink/10 py-16 sm:py-20 ${
        tint === "sand" ? "bg-sand" : "bg-cream"
      }`}
    >
      <Container>
        <Reveal>
          <h2 className="font-display text-3xl font-medium text-ink sm:text-4xl">{category.title}</h2>
          {category.note && (
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink-soft">{category.note}</p>
          )}
        </Reveal>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {category.items.map((item, i) => (
            <Reveal key={item.id} delay={(i % 3) * 0.08} className="h-full">
              <TiltCard>
                <ServiceDetailCard service={item} categoryLabel={categoryLabel} addOns={addOns} />
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
