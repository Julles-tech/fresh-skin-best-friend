"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

/**
 * The recurring "margin note from Jasmine" motif — a handwritten aside in
 * the brand script face, used sparingly to carry the best-friend voice.
 * Writes itself in (a clip-path reveal with a traveling pen-tip) as it
 * scrolls into view, rather than just fading — see `HandwrittenNote` for
 * the bigger, scrim-backed hero variant of the same idea.
 */
export function ScriptNote({
  children,
  className,
  rotate = "-2deg",
}: {
  children: React.ReactNode;
  className?: string;
  rotate?: string;
}) {
  return (
    <span
      className="relative inline-block"
      style={{ transform: `rotate(${rotate})` }}
    >
      <motion.span
        initial={{ clipPath: "inset(0 100% 0 0)" }}
        whileInView={{ clipPath: "inset(0 0% 0 0)" }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{ duration: 1, ease: [0.65, 0, 0.35, 1] }}
        className={cn(
          "relative block whitespace-nowrap pr-[0.2em] font-script text-2xl leading-none text-honey sm:text-3xl",
          className
        )}
      >
        {children}
        <motion.span
          aria-hidden="true"
          initial={{ left: "0%", opacity: 1 }}
          whileInView={{ left: "calc(100% - 0.2em)", opacity: [1, 1, 0] }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 1, ease: [0.65, 0, 0.35, 1] }}
          className="pointer-events-none absolute top-1/2 h-[0.9em] w-[2px] -translate-y-1/2 rounded-full bg-honey/70"
        />
      </motion.span>
    </span>
  );
}
