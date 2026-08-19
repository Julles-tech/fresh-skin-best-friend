"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { CheckCircle2, AlertCircle, Loader2 } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

const serviceOptions = [
  "Facial",
  "Green PEEL® Peel",
  "Waxing",
  "Bridal Experience",
  "Membership",
  "Gift Certificate",
  "Something else",
];

const contactSchema = z.object({
  name: z.string().min(2, "Enter your full name"),
  email: z.string().email("Enter a valid email"),
  phone: z.string().optional(),
  serviceInterest: z.string().min(1, "Choose what you're interested in"),
  message: z.string().min(10, "Give us a few more details (10+ characters)"),
});

type ContactFormValues = z.infer<typeof contactSchema>;

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = async (values: ContactFormValues) => {
    setStatus("idle");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      if (!res.ok) throw new Error("Request failed");
      setStatus("success");
      reset();
    } catch {
      setStatus("error");
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <Label htmlFor="name">Full name</Label>
          <Input id="name" placeholder="Jane Doe" {...register("name")} aria-invalid={!!errors.name} />
          {errors.name && <p className="mt-1.5 text-xs text-clay">{errors.name.message}</p>}
        </div>
        <div>
          <Label htmlFor="email">Email</Label>
          <Input id="email" type="email" placeholder="you@email.com" {...register("email")} aria-invalid={!!errors.email} />
          {errors.email && <p className="mt-1.5 text-xs text-clay">{errors.email.message}</p>}
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <Label htmlFor="phone">Phone (optional)</Label>
          <Input id="phone" type="tel" placeholder="(601) 555-0100" {...register("phone")} />
        </div>
        <div>
          <Label htmlFor="serviceInterest">Interested in</Label>
          <select
            id="serviceInterest"
            defaultValue=""
            {...register("serviceInterest")}
            aria-invalid={!!errors.serviceInterest}
            className="h-12 w-full rounded-xl border border-ink/15 bg-cream px-4 text-sm text-ink transition-colors focus:border-sage focus:outline-none focus:ring-2 focus:ring-sage/20"
          >
            <option value="" disabled>
              Choose one
            </option>
            {serviceOptions.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
          {errors.serviceInterest && (
            <p className="mt-1.5 text-xs text-clay">{errors.serviceInterest.message}</p>
          )}
        </div>
      </div>

      <div>
        <Label htmlFor="message">Message</Label>
        <Textarea
          id="message"
          rows={5}
          placeholder="Tell us about your skin, your event, or what you're hoping to book..."
          {...register("message")}
          aria-invalid={!!errors.message}
        />
        {errors.message && <p className="mt-1.5 text-xs text-clay">{errors.message.message}</p>}
      </div>

      <Button type="submit" variant="honey" size="lg" disabled={isSubmitting} className="w-full sm:w-auto">
        {isSubmitting ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" /> Sending...
          </>
        ) : (
          "Send Message"
        )}
      </Button>

      {status === "success" && (
        <p className="flex items-center gap-2 text-sm font-medium text-sage-dark">
          <CheckCircle2 className="h-4 w-4" /> Message sent — we&rsquo;ll reply within one business day.
        </p>
      )}
      {status === "error" && (
        <p className="flex items-center gap-2 text-sm font-medium text-clay">
          <AlertCircle className="h-4 w-4" /> Something went wrong. Please try again or call the studio directly.
        </p>
      )}
    </form>
  );
}
