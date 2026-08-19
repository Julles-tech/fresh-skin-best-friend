"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, ChevronDown, ArrowRight } from "lucide-react";
import { Logo } from "./logo";
import { Button } from "@/components/ui/button";
import { CartButton } from "@/components/cart/cart-drawer";
import { navLinks, siteConfig } from "@/lib/site-config";
import { cn } from "@/lib/utils";

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  // Close menus on navigation — derived during render (not an effect) so a
  // route change never causes a stray extra commit with menus still open.
  const [lastPathname, setLastPathname] = useState(pathname);
  if (pathname !== lastPathname) {
    setLastPathname(pathname);
    setMobileOpen(false);
    setOpenMenu(null);
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full transition-all duration-300",
        scrolled
          ? "border-b border-ink/10 bg-cream/90 shadow-[0_2px_20px_rgba(34,31,26,0.06)] backdrop-blur-md"
          : "border-b border-transparent bg-cream/40 backdrop-blur-sm"
      )}
    >
      <div className="mx-auto flex h-20 w-full max-w-6xl items-center justify-between px-6 sm:px-8">
        <Link href="/" aria-label={`${siteConfig.legalName} home`}>
          <Logo />
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
          {navLinks.map((link) => (
            <div
              key={link.href}
              className="relative"
              onMouseEnter={() => "menu" in link && setOpenMenu(link.label)}
              onMouseLeave={() => "menu" in link && setOpenMenu(null)}
            >
              <Link
                href={link.href}
                onFocus={() => "menu" in link && setOpenMenu(link.label)}
                className={cn(
                  "flex items-center gap-1 whitespace-nowrap rounded-full px-3 py-2 text-sm font-medium text-ink-soft transition-colors hover:bg-sage/10 hover:text-sage-dark xl:px-4",
                  pathname === link.href && "text-sage-dark"
                )}
              >
                {link.label}
                {"menu" in link && (
                  <ChevronDown className="h-3.5 w-3.5 opacity-60" aria-hidden="true" />
                )}
              </Link>

              {"menu" in link && (
                <AnimatePresence>
                  {openMenu === link.label && (
                    <motion.div
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 6 }}
                      transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                      className="absolute left-1/2 top-full w-72 -translate-x-1/2 pt-3"
                    >
                      <div className="overflow-hidden rounded-2xl border border-ink/10 bg-cream shadow-[0_16px_40px_rgba(34,31,26,0.12)]">
                        {link.menu?.map((item) => (
                          <Link
                            key={item.href}
                            href={item.href}
                            className="flex items-center justify-between gap-3 border-b border-ink/5 px-5 py-3.5 text-sm transition-colors last:border-0 hover:bg-sage/8"
                          >
                            <span>
                              <span className="block font-medium text-ink">{item.label}</span>
                              <span className="block text-xs text-ink-soft">{item.blurb}</span>
                            </span>
                            <ArrowRight className="h-3.5 w-3.5 shrink-0 text-sage" aria-hidden="true" />
                          </Link>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              )}
            </div>
          ))}
        </nav>

        <div className="flex items-center gap-1 sm:gap-3">
          <CartButton />
          <Button asChild size="sm" variant="honey" className="hidden sm:inline-flex">
            <a href={siteConfig.bookingUrl}>Book Now</a>
          </Button>
          <button
            className="inline-flex h-11 w-11 items-center justify-center rounded-full text-ink hover:bg-sage/10 lg:hidden"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden border-t border-ink/10 bg-cream lg:hidden"
          >
            <nav className="flex flex-col px-6 py-4" aria-label="Mobile">
              {navLinks.map((link) => (
                <div key={link.href} className="border-b border-ink/5 py-1 last:border-0">
                  <Link
                    href={link.href}
                    className="block py-3 font-display text-lg text-ink"
                  >
                    {link.label}
                  </Link>
                  {"menu" in link && (
                    <div className="flex flex-col gap-1 pb-3 pl-4">
                      {link.menu?.map((item) => (
                        <Link key={item.href} href={item.href} className="py-1.5 text-sm text-ink-soft">
                          {item.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              <Button asChild variant="honey" className="mt-5 w-full">
                <a href={siteConfig.bookingUrl}>Book Now</a>
              </Button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
