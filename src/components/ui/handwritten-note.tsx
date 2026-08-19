"use client";

import { motion } from "framer-motion";
import { useReducedMotion } from "@/lib/use-reduced-motion";
import { cn } from "@/lib/utils";

/**
 * A bigger, load-bearing version of ScriptNote for moments that need to win
 * against a busy background (a photo, the 3D scene) — a cream scrim keeps it
 * legible, and the text "writes itself" in via a clip-path reveal with a
 * traveling pen-tip, rather than a plain fade.
 */
export function HandwrittenNote({
  children,
  className,
  rotate = "-2deg",
  delay = 0.4,
}: {
  children: React.ReactNode;
  className?: string;
  rotate?: string;
  delay?: number;
}) {
  const reducedMotion = useReducedMotion();

  return (
    <span
      className={cn(
        "relative inline-block rounded-2xl bg-cream/90 px-6 py-4 shadow-[0_12px_36px_rgba(34,31,26,0.14)] ring-1 ring-ink/5 backdrop-blur-sm",
        className
      )}
      style={{ transform: `rotate(${rotate})` }}
    >
      {reducedMotion ? (
        <span className="block whitespace-nowrap pr-[0.2em] font-script text-honey">{children}</span>
      ) : (
        <motion.span
          initial={{ clipPath: "inset(0 100% 0 0)" }}
          animate={{ clipPath: "inset(0 0% 0 0)" }}
          transition={{ duration: 1.2, ease: [0.65, 0, 0.35, 1], delay }}
          // Extra right-hand padding keeps the clip-path's resting edge past the
          // text's advance width — Caveat's italic tails (the "!" especially)
          // draw past that box and were getting sliced off without this slack.
          className="relative block whitespace-nowrap pr-[0.2em] font-script text-honey"
        >
          {children}
          <motion.span
            aria-hidden="true"
            initial={{ left: "0%", opacity: 1 }}
            animate={{ left: "calc(100% - 0.2em)", opacity: [1, 1, 0] }}
            transition={{ duration: 1.2, ease: [0.65, 0, 0.35, 1], delay }}
            className="pointer-events-none absolute top-1/2 h-[1.3em] w-[2px] -translate-y-1/2 rounded-full bg-honey/70"
          />
        </motion.span>
      )}
    </span>
  );
}
