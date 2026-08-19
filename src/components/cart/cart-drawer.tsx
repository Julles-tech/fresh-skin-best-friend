"use client";

import { useState } from "react";
import Link from "next/link";
import { ShoppingBag, X, Trash2, ArrowRight } from "lucide-react";
import { Sheet, SheetTrigger, SheetContent, SheetTitle, SheetClose } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { useCart } from "@/lib/cart-context";
import { formatPrice, cn } from "@/lib/utils";

export function CartButton({ className }: { className?: string }) {
  const { count } = useCart();
  const [open, setOpen] = useState(false);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <button
          type="button"
          aria-label={`Open cart, ${count} item${count === 1 ? "" : "s"}`}
          className={cn(
            "relative inline-flex h-11 w-11 items-center justify-center rounded-full text-ink transition-colors hover:bg-sage/10",
            className
          )}
        >
          <ShoppingBag className="h-5 w-5" />
          {count > 0 && (
            <span className="absolute -right-0.5 -top-0.5 flex h-5 w-5 items-center justify-center rounded-full bg-honey text-[10px] font-semibold text-ink">
              {count}
            </span>
          )}
        </button>
      </SheetTrigger>
      <SheetContent>
        <CartPanel onNavigate={() => setOpen(false)} />
      </SheetContent>
    </Sheet>
  );
}

function CartPanel({ onNavigate }: { onNavigate: () => void }) {
  const { items, removeItem, subtotal, clearCart } = useCart();

  return (
    <>
      <div className="flex items-center justify-between border-b border-ink/10 px-6 py-5">
        <SheetTitle>Your Cart</SheetTitle>
        <SheetClose className="inline-flex h-9 w-9 items-center justify-center rounded-full text-ink-soft transition-colors hover:bg-sage/10 hover:text-sage-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage">
          <X className="h-4 w-4" />
          <span className="sr-only">Close cart</span>
        </SheetClose>
      </div>

      <div className="flex-1 overflow-y-auto px-6 py-5">
        {items.length === 0 ? (
          <div className="flex h-full flex-col items-center justify-center text-center">
            <ShoppingBag className="mb-3 h-8 w-8 text-ink-soft/40" />
            <p className="text-sm text-ink-soft">Your cart is empty.</p>
            <p className="mt-1 text-xs text-ink-soft/70">Add a service from the menu to get started.</p>
          </div>
        ) : (
          <ul className="space-y-5">
            {items.map((item) => (
              <li key={item.cartId} className="border-b border-ink/10 pb-5 last:border-0">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-display text-base font-medium text-ink">{item.name}</p>
                    <p className="mt-0.5 text-xs uppercase tracking-wide text-ink-soft/70">
                      {item.category} &middot; {item.duration}
                    </p>
                  </div>
                  <div className="flex shrink-0 items-start gap-2">
                    <span className="text-sm font-semibold text-sage-dark">{formatPrice(item.price)}</span>
                    <button
                      type="button"
                      onClick={() => removeItem(item.cartId)}
                      aria-label={`Remove ${item.name} from cart`}
                      className="text-ink-soft/50 transition-colors hover:text-clay"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
                {item.addOns.length > 0 && (
                  <ul className="mt-2.5 space-y-1.5 border-l border-honey/40 pl-3">
                    {item.addOns.map((addOn) => (
                      <li key={addOn.id} className="flex items-center justify-between text-xs text-ink-soft">
                        <span>
                          + {addOn.name} <span className="text-ink-soft/60">({addOn.duration})</span>
                        </span>
                        <span>{formatPrice(addOn.price)}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
        )}
      </div>

      {items.length > 0 && (
        <div className="border-t border-ink/10 px-6 py-5">
          <div className="flex items-center justify-between text-sm">
            <span className="font-medium text-ink-soft">Subtotal</span>
            <span className="font-display text-xl font-medium text-ink">{formatPrice(subtotal)}</span>
          </div>
          <Button asChild variant="honey" size="lg" className="mt-4 w-full" onClick={onNavigate}>
            <Link href="/book">
              Continue to Booking <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
          <button
            type="button"
            onClick={clearCart}
            className="mt-3 w-full text-center text-xs font-semibold uppercase tracking-wide text-ink-soft/60 hover:text-clay"
          >
            Clear cart
          </button>
        </div>
      )}
    </>
  );
}
