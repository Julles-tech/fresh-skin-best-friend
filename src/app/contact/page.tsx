import type { Metadata } from "next";
import { MapPin, Phone, Mail, Clock, ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { ScriptNote } from "@/components/ui/script-note";
import { Button } from "@/components/ui/button";
import { ContactForm } from "@/components/sections/contact-form";
import { InstagramIcon, FacebookIcon } from "@/components/ui/social-icons";
import { Reveal } from "@/components/ui/reveal";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Contact & Booking",
  description:
    "Book an appointment, ask a question, or find hours and directions for Fresh Skin Best Friend in Flowood, MS.",
};

export default function ContactPage() {
  return (
    <>
      <section className="border-b border-ink/10 bg-cream py-20 sm:py-24">
        <Container className="max-w-3xl">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-honey">
            Book &amp; Contact
          </p>
          <h1 className="text-balance font-display text-4xl font-medium leading-[1.05] text-ink sm:text-5xl">
            Let&rsquo;s get you on the calendar.
          </h1>
          <p className="mt-6 max-w-xl text-balance leading-relaxed text-ink-soft sm:text-lg">
            Book directly online for the fastest confirmation, or send a
            message below if you have questions first.
          </p>
          <Button asChild size="lg" variant="honey" className="mt-7">
            <a href={siteConfig.bookingUrl}>
              Book Online <ArrowUpRight className="h-4 w-4" />
            </a>
          </Button>
          <ScriptNote className="mt-5 block">real talk, online booking is faster than calling me</ScriptNote>
        </Container>
      </section>

      <section className="bg-sand py-20 sm:py-24">
        <Container className="grid gap-14 lg:grid-cols-[1fr_1.1fr]">
          <Reveal>
            <h2 className="font-display text-2xl font-medium text-ink">Send a message</h2>
            <p className="mt-2 text-sm text-ink-soft">We reply within one business day.</p>
            <div className="mt-8">
              <ContactForm />
            </div>
          </Reveal>

          <Reveal delay={0.12} className="space-y-8">
            <div className="rounded-card border border-ink/10 bg-cream p-8">
              <h2 className="mb-6 font-display text-2xl font-medium text-ink">Visit the Studio</h2>
              <ul className="space-y-4 text-sm text-ink-soft">
                <li className="flex gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-sage" />
                  <span>
                    {siteConfig.address.line1}
                    <br />
                    {siteConfig.address.city}, {siteConfig.address.state} {siteConfig.address.zip}
                  </span>
                </li>
                <li className="flex gap-3">
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-sage" />
                  <a href={siteConfig.phoneHref} className="hover:text-sage-dark">{siteConfig.phone}</a>
                </li>
                <li className="flex gap-3">
                  <Mail className="mt-0.5 h-5 w-5 shrink-0 text-sage" />
                  <a href={`mailto:${siteConfig.email}`} className="hover:text-sage-dark break-all">
                    {siteConfig.email}
                  </a>
                </li>
              </ul>

              <div className="mt-7 flex gap-3 border-t border-ink/10 pt-6">
                <a
                  href={siteConfig.social.instagram}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-ink/15 text-ink-soft transition-all duration-300 hover:-translate-y-1 hover:border-sage hover:text-sage-dark hover:shadow-md"
                  aria-label="Instagram"
                >
                  <InstagramIcon />
                </a>
                <a
                  href={siteConfig.social.facebook}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-ink/15 text-ink-soft transition-all duration-300 hover:-translate-y-1 hover:border-sage hover:text-sage-dark hover:shadow-md"
                  aria-label="Facebook"
                >
                  <FacebookIcon />
                </a>
              </div>
            </div>

            <div className="rounded-card border border-ink/10 bg-cream p-8">
              <h2 className="mb-5 flex items-center gap-2 font-display text-lg font-medium text-ink">
                <Clock className="h-5 w-5 text-sage" /> Hours
              </h2>
              <ul className="space-y-2 text-sm">
                {siteConfig.hours.map((h) => (
                  <li key={h.day} className="flex justify-between border-b border-ink/5 py-1.5 last:border-0">
                    <span className="text-ink-soft">{h.day}</span>
                    <span className={h.time === "Closed" ? "text-ink-soft/50" : "font-medium text-ink"}>
                      {h.time}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* TODO: swap for a real embedded map (Google Maps iframe) once the
               address is confirmed for production. */}
            <div className="flex aspect-[16/9] w-full items-center justify-center rounded-card border border-dashed border-ink/20 bg-sand text-sm text-ink-soft/70">
              Map placeholder — {siteConfig.address.city}, {siteConfig.address.state}
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
