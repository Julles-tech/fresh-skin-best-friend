import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { ScriptNote } from "@/components/ui/script-note";

export function FounderTeaser() {
  return (
    <section className="border-b border-ink/10 bg-cream py-20 sm:py-28">
      <Container className="grid items-center gap-12 lg:grid-cols-2">
        <div className="order-2 lg:order-1">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-honey">
            The Person Behind the Chair
          </p>
          <h2 className="text-balance font-display text-3xl font-medium leading-tight text-ink sm:text-4xl">
            One esthetician. One reputation. Every single visit.
          </h2>
          <p className="mt-5 max-w-lg text-balance leading-relaxed text-ink-soft">
            Jasmine built Herban Skin Bar around a simple idea: your skin
            deserves someone who actually pays attention. Between the
            treatment room and her backyard hives, she makes almost
            everything you&rsquo;ll touch here — down to the honey.
          </p>
          <ScriptNote className="mt-4 block">rooted in nature, always</ScriptNote>
          <Link
            href="/about"
            className="mt-7 inline-flex items-center gap-1.5 text-sm font-semibold text-sage-dark hover:text-sage"
          >
            Meet Jasmine <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="order-1 lg:order-2">
          <div className="hex-clip aspect-[4/5] w-full bg-[linear-gradient(155deg,#8c5a3c_0%,#c68a3e_45%,#7d7d4a_100%)] shadow-[0_20px_60px_rgba(140,90,60,0.25)]" />
        </div>
      </Container>
    </section>
  );
}
