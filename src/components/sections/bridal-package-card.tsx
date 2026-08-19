"use client";

import { useState } from "react";
import { Check, Gift, ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCart } from "@/lib/cart-context";
import { formatPrice, cn } from "@/lib/utils";
import type { AddOn } from "@/lib/data/services";

type BridalPackage = {
  id: string;
  name: string;
  price: number;
  priceLabel: string;
  duration: string;
  description: string;
  includes: string[];
  giftIncluded: boolean;
  featured: boolean;
};

export function BridalPackageCard({ pkg, addOns }: { pkg: BridalPackage; addOns: AddOn[] }) {
  const { addItem } = useCart();
  const [selected, setSelected] = useState<string[]>([]);
  const [justAdded, setJustAdded] = useState(false);

  const chosenAddOns = addOns.filter((a) => selected.includes(a.id));
  const total = pkg.price + chosenAddOns.reduce((sum, a) => sum + a.price, 0);

  const toggleAddOn = (id: string) => {
    setSelected((prev) => (prev.includes(id) ? prev.filter((a) => a !== id) : [...prev, id]));
  };

  const handleAddToCart = () => {
    addItem({
      serviceId: pkg.id,
      name: pkg.name,
      category: "Bridal Experience",
      duration: pkg.duration,
      price: pkg.price,
      addOns: chosenAddOns,
    });
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1400);
  };

  return (
    <div
      className={cn(
        "flex h-full flex-col rounded-card border p-8",
        pkg.featured
          ? "border-honey bg-cream shadow-[0_20px_50px_rgba(198,138,62,0.18)] lg:-translate-y-3"
          : "border-ink/10 bg-cream"
      )}
    >
      {pkg.giftIncluded && (
        <span className="mb-4 inline-flex w-fit items-center gap-1.5 rounded-full bg-honey/15 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-clay">
          <Gift className="h-3.5 w-3.5" /> Includes bridal gift
        </span>
      )}
      <h3 className="font-display text-2xl font-medium text-ink">{pkg.name}</h3>
      <p className="mt-1 text-xs uppercase tracking-wide text-ink-soft/70">{pkg.duration}</p>
      <p className="mt-4 text-3xl font-display font-medium text-sage-dark">{pkg.priceLabel}</p>
      <p className="mt-4 text-sm leading-relaxed text-ink-soft">{pkg.description}</p>
      <ul className="mt-6 flex-1 space-y-2.5">
        {pkg.includes.map((item) => (
          <li key={item} className="flex items-start gap-2.5 text-sm text-ink-soft">
            <Check className="mt-0.5 h-4 w-4 shrink-0 text-sage" />
            {item}
          </li>
        ))}
      </ul>

      {addOns.length > 0 && (
        <div className="mt-6 border-t border-ink/10 pt-5">
          <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-ink-soft">Add-ons</p>
          <div className="space-y-1">
            {addOns.map((addOn) => {
              const checked = selected.includes(addOn.id);
              return (
                <label
                  key={addOn.id}
                  className={cn(
                    "flex cursor-pointer items-center justify-between gap-3 rounded-xl px-3 py-2 text-sm transition-colors",
                    checked ? "bg-honey/12" : "hover:bg-sand"
                  )}
                >
                  <span className="flex items-center gap-2.5">
                    <span
                      className={cn(
                        "flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition-colors",
                        checked ? "border-sage bg-sage text-cream" : "border-ink/25 text-transparent"
                      )}
                    >
                      <Check className="h-3.5 w-3.5" />
                    </span>
                    <input
                      type="checkbox"
                      className="sr-only"
                      checked={checked}
                      onChange={() => toggleAddOn(addOn.id)}
                    />
                    <span>
                      <span className="block text-ink">{addOn.name}</span>
                      <span className="block text-xs text-ink-soft/70">{addOn.duration}</span>
                    </span>
                  </span>
                  <span className="shrink-0 font-medium text-sage-dark">+{formatPrice(addOn.price)}</span>
                </label>
              );
            })}
          </div>
        </div>
      )}

      <div className="mt-6 flex items-center justify-between border-t border-ink/10 pt-5">
        <span className="text-sm font-medium text-ink-soft">Total</span>
        <span className="font-display text-xl font-medium text-ink">{formatPrice(total)}</span>
      </div>

      <Button
        type="button"
        variant={pkg.featured ? "honey" : "outline"}
        className="mt-5"
        onClick={handleAddToCart}
        disabled={justAdded}
      >
        {justAdded ? (
          <>
            <Check className="h-4 w-4" /> Added to Cart
          </>
        ) : (
          <>
            <ShoppingBag className="h-4 w-4" /> Add to Cart
          </>
        )}
      </Button>
    </div>
  );
}
