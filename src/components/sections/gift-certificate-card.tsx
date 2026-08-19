"use client";

import { useState } from "react";
import { Check, Gift, ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCart } from "@/lib/cart-context";
import { formatPrice } from "@/lib/utils";

type GiftCertificate = {
  id: string;
  amount: number;
  total: number;
  blurb: string;
};

export function GiftCertificateCard({ gift }: { gift: GiftCertificate }) {
  const { addItem } = useCart();
  const [justAdded, setJustAdded] = useState(false);

  const handleAddToCart = () => {
    addItem({
      serviceId: gift.id,
      name: `$${gift.amount} Gift Certificate`,
      category: "Gift Certificate",
      duration: "Digital gift certificate",
      price: gift.total,
      addOns: [],
    });
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1400);
  };

  return (
    <div className="flex h-full flex-col items-center rounded-card border border-ink/10 bg-sand p-6 text-center transition-colors hover:border-honey">
      <Gift className="mb-3 h-6 w-6 text-honey" />
      <p className="font-display text-2xl font-medium text-ink">${gift.amount}</p>
      <p className="mt-1 text-xs text-ink-soft/70">{formatPrice(gift.total)} total w/ tax</p>
      <p className="mt-2 flex-1 text-xs leading-relaxed text-ink-soft">{gift.blurb}</p>
      <Button
        type="button"
        size="sm"
        variant={justAdded ? "outline" : "honey"}
        className="mt-4 w-full"
        onClick={handleAddToCart}
        disabled={justAdded}
      >
        {justAdded ? (
          <>
            <Check className="h-4 w-4" /> Added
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
