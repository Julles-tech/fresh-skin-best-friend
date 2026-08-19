"use client";

import { useState } from "react";
import Image from "next/image";
import { Check, ShoppingBag } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useCart } from "@/lib/cart-context";
import { formatPrice } from "@/lib/utils";

type Product = {
  id: string;
  name: string;
  price: number;
  image: string;
  description: string;
  flagship?: boolean;
};

export function ProductCard({ product }: { product: Product }) {
  const { addItem } = useCart();
  const [justAdded, setJustAdded] = useState(false);

  const handleAddToCart = () => {
    addItem({
      serviceId: product.id,
      name: product.name,
      category: "Fresh Luxe Organics",
      duration: "One-time purchase",
      price: product.price,
      addOns: [],
    });
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1400);
  };

  return (
    <Card className="flex h-full flex-col">
      <div className="hex-clip relative mb-5 aspect-square w-full">
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(min-width: 1024px) 360px, (min-width: 640px) 45vw, 90vw"
          className="object-cover"
        />
      </div>
      {product.flagship && (
        <span className="mb-2 w-fit rounded-full bg-honey/15 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-clay">
          Flagship
        </span>
      )}
      <h3 className="font-display text-lg font-medium text-ink">{product.name}</h3>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-soft">{product.description}</p>
      <div className="mt-5 flex items-center justify-between border-t border-ink/10 pt-4">
        <span className="font-display text-lg font-medium text-sage-dark">{formatPrice(product.price)}</span>
        <Button type="button" size="sm" variant="outline" onClick={handleAddToCart} disabled={justAdded}>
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
    </Card>
  );
}
