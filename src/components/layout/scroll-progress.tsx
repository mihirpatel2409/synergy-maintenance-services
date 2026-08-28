"use client";

import { motion, useScroll } from "framer-motion";

/** Thin top progress bar — no spring (avoids continuous layout work while scrolling). */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();

  return (
    <motion.div
      aria-hidden
      style={{ scaleX: scrollYProgress }}
      className="fixed inset-x-0 top-0 z-[90] h-[3px] origin-left bg-gradient-to-r from-brand-blue via-brand-accent to-brand-emerald"
    />
  );
}
