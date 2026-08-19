"use client";

import { useState } from "react";
import { ArrowRight, Check, ShoppingBag, PlusCircle } from "lucide-react";
import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { useCart } from "@/lib/cart-context";
import { formatPrice, cn } from "@/lib/utils";
import type { Service, AddOn } from "@/lib/data/services";

export function ServiceDetailCard({
  service,
  categoryLabel,
  addOns,
}: {
  service: Service;
  categoryLabel: string;
  addOns?: AddOn[];
}) {
  const { addItem } = useCart();
  const [open, setOpen] = useState(false);
  const [selectedAddOns, setSelectedAddOns] = useState<string[]>([]);
  const [justAdded, setJustAdded] = useState(false);

  const chosenAddOns = (addOns ?? []).filter((a) => selectedAddOns.includes(a.id));
  const total = service.price + chosenAddOns.reduce((sum, a) => sum + a.price, 0);

  const toggleAddOn = (id: string) => {
    setSelectedAddOns((prev) => (prev.includes(id) ? prev.filter((a) => a !== id) : [...prev, id]));
  };

  const handleAddToCart = () => {
    addItem({
      serviceId: service.id,
      name: service.name,
      category: categoryLabel,
      duration: service.duration,
      price: service.price,
      addOns: chosenAddOns,
    });
    setJustAdded(true);
    setTimeout(() => {
      setJustAdded(false);
      setOpen(false);
      setSelectedAddOns([]);
    }, 900);
  };

  return (
    <Dialog
      open={open}
      onOpenChange={(next) => {
        setOpen(next);
        if (!next) {
          setSelectedAddOns([]);
          setJustAdded(false);
        }
      }}
    >
      <DialogTrigger asChild>
        <button
          type="button"
          className="group flex h-full w-full flex-col justify-between rounded-card border border-ink/10 bg-cream p-6 text-left shadow-[0_1px_2px_rgba(34,31,26,0.04)] transition-shadow hover:shadow-[0_8px_30px_rgba(34,31,26,0.08)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage focus-visible:ring-offset-2 focus-visible:ring-offset-cream"
        >
          <div>
            <div className="flex items-baseline justify-between gap-3">
              <h3 className="font-display text-lg font-medium text-ink">{service.name}</h3>
            </div>
            <p className="mt-1 text-xs uppercase tracking-wide text-ink-soft/70">{service.duration}</p>
            <p className="mt-2.5 text-sm leading-relaxed text-ink-soft">{service.description}</p>
          </div>
          <div className="mt-5 flex items-center justify-between border-t border-ink/10 pt-4">
            <span className="font-display text-lg font-medium text-sage-dark">{formatPrice(service.price)}</span>
            <span className="inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-wide text-honey group-hover:text-clay">
              Details &amp; add-ons
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
            </span>
          </div>
        </button>
      </DialogTrigger>

      <DialogContent className="max-w-lg">
        <DialogTitle>{service.name}</DialogTitle>
        <p className="mt-1 text-xs uppercase tracking-wide text-ink-soft/70">
          {categoryLabel} &middot; {service.duration}
        </p>
        <DialogDescription>{service.description}</DialogDescription>

        {addOns && addOns.length > 0 && (
          <div className="mt-6 border-t border-ink/10 pt-5">
            <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-ink-soft">
              Add-ons for this appointment
            </p>
            <div className="max-h-56 space-y-1 overflow-y-auto pr-1">
              {addOns.map((addOn) => {
                const checked = selectedAddOns.includes(addOn.id);
                return (
                  <label
                    key={addOn.id}
                    className={cn(
                      "flex cursor-pointer items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-sm transition-colors",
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
          <span className="font-display text-2xl font-medium text-ink">{formatPrice(total)}</span>
        </div>

        <Button
          type="button"
          variant="honey"
          size="lg"
          className="mt-5 w-full"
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
        {addOns && addOns.length > 0 && (
          <p className="mt-2.5 flex items-center justify-center gap-1.5 text-xs text-ink-soft/60">
            <PlusCircle className="h-3 w-3" /> Add-ons are optional — check any you&rsquo;d like included.
          </p>
        )}
      </DialogContent>
    </Dialog>
  );
}
