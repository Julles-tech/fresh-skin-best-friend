import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { siteConfig } from "@/lib/site-config";
import type { ServiceCategory } from "@/lib/data/services";

export function ServiceMenuSection({
  category,
  tint = "cream",
}: {
  category: ServiceCategory;
  tint?: "cream" | "sand";
}) {
  return (
    <section
      id={category.id}
      className={`scroll-mt-24 border-b border-ink/10 py-16 sm:py-20 ${
        tint === "sand" ? "bg-sand" : "bg-cream"
      }`}
    >
      <Container>
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <h2 className="font-display text-3xl font-medium text-ink sm:text-4xl">{category.title}</h2>
          <Button asChild size="sm" variant="honey" className="shrink-0">
            <a href={siteConfig.bookingUrl}>Book This</a>
          </Button>
        </div>
        {category.note && (
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink-soft">{category.note}</p>
        )}

        <div className="mt-10 divide-y divide-ink/10 border-y border-ink/10">
          {category.items.map((item) => (
            <div
              key={item.name}
              className="flex flex-col justify-between gap-1 py-5 sm:flex-row sm:items-center sm:gap-4"
            >
              <div className="sm:max-w-xl">
                <div className="flex items-baseline gap-3">
                  <h3 className="font-display text-lg font-medium text-ink">{item.name}</h3>
                  <span className="shrink-0 text-xs uppercase tracking-wide text-ink-soft/70">
                    {item.duration}
                  </span>
                </div>
                <p className="mt-1 text-sm leading-relaxed text-ink-soft">{item.description}</p>
              </div>
              <span className="shrink-0 font-display text-lg font-medium text-sage-dark">
                {item.price}
              </span>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
