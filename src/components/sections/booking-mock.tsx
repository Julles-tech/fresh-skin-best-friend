"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, Info, Phone, Mail, Trash2, ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  bodyTreatment,
  eyebrowServices,
  facialTreatments,
  hairRemovalServices,
  holisticTreatments,
  organicSkinPeel,
} from "@/lib/data/services";
import { bridalPackages } from "@/lib/data/bridal";
import { memberships } from "@/lib/data/membership";
import { siteConfig } from "@/lib/site-config";
import { useCart } from "@/lib/cart-context";
import { cn, formatPrice } from "@/lib/utils";

const serviceGroups = [
  { label: "Body Treatment", items: bodyTreatment.items.map((i) => i.name) },
  { label: "Eyebrow Services", items: eyebrowServices.items.map((i) => i.name) },
  { label: "Facial Treatments", items: facialTreatments.items.map((i) => i.name) },
  { label: "Hair Removal Services", items: hairRemovalServices.items.map((i) => i.name) },
  { label: "Holistic Treatments", items: holisticTreatments.items.map((i) => i.name) },
  { label: "Organic Skin Peel", items: organicSkinPeel.items.map((i) => i.name) },
  { label: "Bridal", items: bridalPackages.map((p) => p.name) },
  { label: "Membership", items: memberships.map((m) => `${m.name} Membership`) },
];

const timeSlots = ["10:00 AM", "11:30 AM", "1:00 PM", "2:30 PM", "4:00 PM", "5:30 PM"];

export function BookingMock() {
  const { items, subtotal, removeItem, clearCart } = useCart();
  const hasCartItems = items.length > 0;

  const [service, setService] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [submittedSummary, setSubmittedSummary] = useState<{ label: string; date: string; time: string | null }>({
    label: "",
    date: "",
    time: null,
  });

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const label = hasCartItems
      ? `${items.length} service${items.length === 1 ? "" : "s"} from your cart`
      : service || "your service";
    setSubmittedSummary({ label, date, time });
    setSubmitted(true);
    if (hasCartItems) clearCart();
  };

  if (submitted) {
    return (
      <div className="rounded-card border border-ink/10 bg-cream p-8 text-center sm:p-10">
        <CheckCircle2 className="mx-auto mb-4 h-10 w-10 text-sage" />
        <h2 className="font-display text-2xl font-medium text-ink">Request &ldquo;received&rdquo;</h2>
        <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-ink-soft">
          This is a prototype, so nothing was actually booked — {submittedSummary.label}
          {submittedSummary.date ? ` on ${submittedSummary.date}` : ""}
          {submittedSummary.time ? ` at ${submittedSummary.time}` : ""} was never sent
          anywhere. To book for real, reach the studio directly:
        </p>
        <div className="mt-6 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
          <Button asChild variant="honey">
            <a href={siteConfig.phoneHref}>
              <Phone className="h-4 w-4" /> {siteConfig.phone}
            </a>
          </Button>
          <Button asChild variant="outline">
            <a href={`mailto:${siteConfig.email}`}>
              <Mail className="h-4 w-4" /> {siteConfig.email}
            </a>
          </Button>
        </div>
        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="mt-6 text-xs font-semibold uppercase tracking-wide text-sage-dark hover:text-sage"
        >
          Start over
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="rounded-card border border-ink/10 bg-cream p-8 sm:p-10">
      {hasCartItems ? (
        <div>
          <div className="flex items-center gap-2">
            <ShoppingBag className="h-4 w-4 text-honey" />
            <Label className="mb-0">Services from your cart</Label>
          </div>
          <ul className="mt-3 space-y-3 rounded-xl border border-ink/10 bg-sand p-4">
            {items.map((item) => (
              <li key={item.cartId} className="flex items-start justify-between gap-3 text-sm">
                <div>
                  <p className="font-medium text-ink">{item.name}</p>
                  <p className="text-xs text-ink-soft/70">
                    {item.category} &middot; {item.duration}
                  </p>
                  {item.addOns.length > 0 && (
                    <p className="mt-1 text-xs text-ink-soft/70">
                      + {item.addOns.map((a) => a.name).join(", ")}
                    </p>
                  )}
                </div>
                <div className="flex shrink-0 items-center gap-2">
                  <span className="font-medium text-sage-dark">
                    {formatPrice(item.price + item.addOns.reduce((s, a) => s + a.price, 0))}
                  </span>
                  <button
                    type="button"
                    onClick={() => removeItem(item.cartId)}
                    aria-label={`Remove ${item.name}`}
                    className="text-ink-soft/50 hover:text-clay"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </li>
            ))}
          </ul>
          <div className="mt-2 flex items-center justify-between px-1 text-sm">
            <span className="font-medium text-ink-soft">Subtotal</span>
            <span className="font-display text-lg font-medium text-ink">{formatPrice(subtotal)}</span>
          </div>
        </div>
      ) : (
        <div>
          <Label htmlFor="service">Service</Label>
          <select
            id="service"
            required
            value={service}
            onChange={(e) => setService(e.target.value)}
            className="h-12 w-full rounded-xl border border-ink/15 bg-cream px-4 text-sm text-ink transition-colors focus:border-sage focus:outline-none focus:ring-2 focus:ring-sage/20"
          >
            <option value="" disabled>
              Choose a service
            </option>
            {serviceGroups.map((group) => (
              <optgroup key={group.label} label={group.label}>
                {group.items.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </optgroup>
            ))}
          </select>
        </div>
      )}

      <div className="mt-6">
        <Label htmlFor="date">Date</Label>
        <Input
          id="date"
          type="date"
          required
          value={date}
          onChange={(e) => setDate(e.target.value)}
          min={new Date().toISOString().split("T")[0]}
        />
      </div>

      <div className="mt-6">
        <Label>Time</Label>
        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
          {timeSlots.map((slot) => (
            <button
              key={slot}
              type="button"
              onClick={() => setTime(slot)}
              aria-pressed={time === slot}
              className={cn(
                "h-11 rounded-xl border text-sm font-medium transition-colors",
                time === slot
                  ? "border-sage bg-sage text-cream"
                  : "border-ink/15 text-ink-soft hover:border-sage hover:text-sage-dark"
              )}
            >
              {slot}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <div>
          <Label htmlFor="bm-name">Full name</Label>
          <Input id="bm-name" placeholder="Jane Doe" required />
        </div>
        <div>
          <Label htmlFor="bm-email">Email</Label>
          <Input id="bm-email" type="email" placeholder="you@email.com" required />
        </div>
      </div>
      <div className="mt-5">
        <Label htmlFor="bm-phone">Phone</Label>
        <Input id="bm-phone" type="tel" placeholder="(601) 555-0100" required />
      </div>

      <Button type="submit" variant="honey" size="lg" className="mt-8 w-full" disabled={!time}>
        Request This Appointment
      </Button>
      {!time && (
        <p className="mt-2.5 flex items-center justify-center gap-1.5 text-xs text-ink-soft/70">
          <Info className="h-3.5 w-3.5" /> Pick a time slot to continue.
        </p>
      )}
    </form>
  );
}
