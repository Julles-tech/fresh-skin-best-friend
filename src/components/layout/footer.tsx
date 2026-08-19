import Link from "next/link";
import { MapPin, Phone, Mail } from "lucide-react";
import { Logo } from "./logo";
import { InstagramIcon, FacebookIcon } from "@/components/ui/social-icons";
import { ScriptNote } from "@/components/ui/script-note";
import { footerLinks, siteConfig } from "@/lib/site-config";

export function Footer() {
  return (
    <footer className="border-t border-ink/10 bg-sand">
      <div className="mx-auto w-full max-w-6xl px-6 py-16 sm:px-8">
        <div className="grid gap-12 md:grid-cols-[1.3fr_1fr_1fr]">
          <div>
            <Logo />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-ink-soft">
              {siteConfig.description}
            </p>
            <ScriptNote className="mt-5 block">see you in the chair soon</ScriptNote>
            <div className="mt-6 flex gap-3">
              <a
                href={siteConfig.social.instagram}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-ink/15 text-ink-soft transition-all duration-300 hover:-translate-y-1 hover:border-sage hover:text-sage-dark hover:shadow-md"
                aria-label="Fresh Skin Best Friend on Instagram"
              >
                <InstagramIcon />
              </a>
              <a
                href={siteConfig.social.facebook}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-ink/15 text-ink-soft transition-all duration-300 hover:-translate-y-1 hover:border-sage hover:text-sage-dark hover:shadow-md"
                aria-label="Fresh Skin Best Friend on Facebook"
              >
                <FacebookIcon />
              </a>
            </div>
          </div>

          <div>
            <h3 className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-ink-soft">Explore</h3>
            <ul className="space-y-2.5">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-ink-soft transition-colors hover:text-sage-dark">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-ink-soft">Visit</h3>
            <ul className="space-y-3 text-sm text-ink-soft">
              <li className="flex gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-sage" />
                <span>
                  {siteConfig.address.line1}
                  <br />
                  {siteConfig.address.city}, {siteConfig.address.state} {siteConfig.address.zip}
                </span>
              </li>
              <li className="flex gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-sage" />
                <a href={siteConfig.phoneHref} className="hover:text-sage-dark">{siteConfig.phone}</a>
              </li>
              <li className="flex gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-sage" />
                <a href={`mailto:${siteConfig.email}`} className="hover:text-sage-dark break-all">
                  {siteConfig.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-ink/10 pt-6 text-xs text-ink-soft sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; {new Date().getFullYear()} {siteConfig.legalName}. All rights reserved.</p>
          <p>Flowood, MS &middot; Serving the Jackson metro</p>
        </div>
      </div>
    </footer>
  );
}
