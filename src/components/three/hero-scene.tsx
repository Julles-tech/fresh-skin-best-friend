"use client";

import dynamic from "next/dynamic";
import { useReducedMotion } from "@/lib/use-reduced-motion";

const HoneyDriftScene = dynamic(
  () => import("./honey-drift-scene").then((mod) => mod.HoneyDriftScene),
  { ssr: false, loading: () => null }
);

/**
 * Ambient 3D backdrop for the hero — soft honey-toned drops drifting behind
 * the headline. Chosen over a literal product render so the hero reads as
 * atmosphere, not a tech demo (see CLAUDE.md for the reasoning). Falls back
 * to a static gradient when the visitor prefers reduced motion.
 */
export function HeroScene() {
  const reducedMotion = useReducedMotion();

  if (reducedMotion) {
    return (
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,rgba(198,138,62,0.18),transparent_55%),radial-gradient(circle_at_20%_70%,rgba(125,125,74,0.14),transparent_55%)]"
      />
    );
  }

  return (
    <div aria-hidden="true" className="absolute inset-0">
      <HoneyDriftScene />
    </div>
  );
}
