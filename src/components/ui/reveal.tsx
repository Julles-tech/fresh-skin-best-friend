"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

/**
 * Scroll-triggered fade-up, used to bring section headings and card grids
 * to life as the visitor scrolls rather than having the whole page just
 * sit there fully rendered. `delay` (seconds) lets a `.map()` cascade a
 * grid in, one card after another. Reduced-motion is handled once, app-wide,
 * by the `MotionConfig reducedMotion="user"` wrapper in layout.tsx — not
 * re-checked per component.
 */
export function Reveal({
  children,
  className,
  delay = 0,
  y = 20,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay }}
      className={cn(className)}
    >
      {children}
    </motion.div>
  );
}
