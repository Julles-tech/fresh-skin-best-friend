import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { ScriptNote } from "@/components/ui/script-note";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";

export default function NotFound() {
  return (
    <section className="flex min-h-[70vh] items-center border-b border-ink/10 bg-cream py-24">
      <Container className="max-w-xl text-center">
        <Reveal>
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-honey">404</p>
          <h1 className="text-balance font-display text-4xl font-medium leading-[1.05] text-ink sm:text-5xl">
            This page wandered off the menu.
          </h1>
          <p className="mt-5 text-balance leading-relaxed text-ink-soft">
            Whatever you were looking for isn&rsquo;t here — but the full
            service menu and booking page definitely are.
          </p>
          <ScriptNote className="mt-5 block">oops, my bad</ScriptNote>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Button asChild variant="honey" size="lg">
              <Link href="/">
                Back to Home <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/services">See Services</Link>
            </Button>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
