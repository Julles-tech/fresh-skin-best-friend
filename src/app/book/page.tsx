import type { Metadata } from "next";
import { FlaskConical } from "lucide-react";
import { Container } from "@/components/ui/container";
import { BookingMock } from "@/components/sections/booking-mock";

export const metadata: Metadata = {
  title: "Book Your Visit",
  description: "Request an appointment at Fresh Skin Best Friend in Flowood, MS.",
  robots: { index: false, follow: false },
};

export default function BookPage() {
  return (
    <section className="border-b border-ink/10 bg-cream py-20 sm:py-24">
      <Container className="max-w-xl">
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-honey">
          Book &amp; Contact
        </p>
        <h1 className="text-balance font-display text-4xl font-medium leading-[1.05] text-ink sm:text-5xl">
          Book your visit.
        </h1>

        <div className="mt-6 flex items-start gap-2.5 rounded-xl border border-honey/30 bg-honey/10 px-4 py-3 text-xs leading-relaxed text-clay">
          <FlaskConical className="mt-0.5 h-4 w-4 shrink-0" />
          <span>
            Prototype page — this demo flow doesn&rsquo;t book a real
            appointment. It&rsquo;s here to show what booking could look
            like once real scheduling is wired up.
          </span>
        </div>

        <div className="mt-8">
          <BookingMock />
        </div>
      </Container>
    </section>
  );
}
