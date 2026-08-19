"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { testimonials } from "@/lib/data/testimonials";

const AUTO_ADVANCE_MS = 6000;

export function TestimonialsCarousel() {
  const [[index, direction], setSlide] = useState<[number, number]>([0, 1]);
  const [paused, setPaused] = useState(false);
  const active = testimonials[index];

  const go = (dir: 1 | -1) => {
    setSlide(([i]) => [(i + dir + testimonials.length) % testimonials.length, dir]);
  };

  const goManual = (dir: 1 | -1) => {
    setPaused(true);
    go(dir);
  };

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => go(1), AUTO_ADVANCE_MS);
    return () => clearInterval(timer);
  }, [paused]);

  return (
    <section className="border-b border-ink/10 bg-sage py-20 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow="From the Chair"
          title="What clients say after."
          tone="cream"
          align="center"
        />

        <div className="relative mx-auto mt-14 max-w-2xl" style={{ perspective: 1200 }}>
          <Quote className="mx-auto mb-6 h-9 w-9 text-honey-light" aria-hidden="true" />
          <div className="min-h-[10rem]">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.figure
                key={index}
                custom={direction}
                initial={{ opacity: 0, rotateY: direction * 45, filter: "blur(4px)" }}
                animate={{ opacity: 1, rotateY: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, rotateY: direction * -45, filter: "blur(4px)" }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                style={{ transformStyle: "preserve-3d" }}
                className="text-center"
              >
                <blockquote className="text-balance font-display text-xl font-medium leading-snug text-cream sm:text-2xl">
                  &ldquo;{active.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-5 text-sm text-cream/70">
                  {active.name} &middot; {active.context}
                </figcaption>
              </motion.figure>
            </AnimatePresence>
          </div>

          <div className="mt-10 flex items-center justify-center gap-4">
            <button
              onClick={() => goManual(-1)}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-cream/25 text-cream transition-all hover:-translate-x-0.5 hover:bg-cream/10"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <div className="flex gap-2">
              {testimonials.map((t, i) => (
                <button
                  key={t.name}
                  onClick={() => {
                    setPaused(true);
                    setSlide([i, i > index ? 1 : -1]);
                  }}
                  aria-label={`Show testimonial ${i + 1}`}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    i === index ? "w-6 bg-honey" : "w-1.5 bg-cream/30 hover:bg-cream/50"
                  }`}
                />
              ))}
            </div>
            <button
              onClick={() => goManual(1)}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-cream/25 text-cream transition-all hover:translate-x-0.5 hover:bg-cream/10"
              aria-label="Next testimonial"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </Container>
    </section>
  );
}
