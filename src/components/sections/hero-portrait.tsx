"use client";

import { useRef, type PointerEvent } from "react";
import Image from "next/image";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

/**
 * Jasmine's portrait, hero-side. Arched frame (echoes the arch crop in her
 * own marketing photos), a soft honey/sage glow behind it, a gentle
 * ambient float, and a light pointer-parallax tilt for depth.
 *
 * `src` is optional on purpose: drop a real photo at
 * `public/images/jasmine-portrait.jpg` and pass it in from Hero — until
 * then this renders the same placeholder-gradient treatment used
 * everywhere else on the site.
 */
export function HeroPortrait({ src }: { src?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const spring = { stiffness: 200, damping: 20, mass: 0.6 };
  const sx = useSpring(px, spring);
  const sy = useSpring(py, spring);
  const rotateX = useTransform(sy, [0, 1], [5, -5]);
  const rotateY = useTransform(sx, [0, 1], [-5, 5]);

  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    px.set((e.clientX - rect.left) / rect.width);
    py.set((e.clientY - rect.top) / rect.height);
  };

  const onPointerLeave = () => {
    px.set(0.5);
    py.set(0.5);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 28, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
      className="relative mx-auto w-full max-w-sm"
    >
      {/* Ambient glow */}
      <div
        aria-hidden="true"
        className="absolute inset-[-12%] -z-10 rounded-full bg-[radial-gradient(closest-side,rgba(198,138,62,0.35),rgba(125,125,74,0.18)_60%,transparent_80%)] blur-2xl"
      />

      <div className="animate-drift">
        <div
          ref={ref}
          onPointerMove={onPointerMove}
          onPointerLeave={onPointerLeave}
          style={{ perspective: 1000 }}
        >
          <motion.div
            style={{ rotateX, rotateY }}
            className="relative aspect-[4/5] w-full overflow-hidden rounded-t-full rounded-b-3xl shadow-[0_24px_60px_rgba(34,31,26,0.22)] ring-1 ring-cream/40"
          >
            {src ? (
              <Image
                src={src}
                alt="Jasmine, licensed holistic esthetician and founder of Fresh Skin Best Friend"
                fill
                priority
                sizes="(min-width: 1024px) 384px, 320px"
                className="object-cover"
              />
            ) : (
              <div className="h-full w-full bg-[linear-gradient(160deg,#8c5a3c_0%,#c68a3e_45%,#7d7d4a_100%)]" />
            )}
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}
