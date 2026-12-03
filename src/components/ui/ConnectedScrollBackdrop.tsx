"use client";

import React from "react";
import { motion, useScroll, useTransform } from "motion/react";

/**
 * Connected floating scroll aura & geometric ribbon that bridges dark Spatial
 * and warm cream Skeuomorphic sections continuously as the user scrolls.
 */
export function ConnectedScrollBackdrop() {
  const { scrollYProgress } = useScroll();
  const orbY = useTransform(scrollYProgress, [0, 1], ["0%", "75%"]);
  const orbRotate = useTransform(scrollYProgress, [0, 1], [0, 180]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      <motion.div
        style={{ y: orbY, rotate: orbRotate }}
        className="absolute -right-24 top-24 h-72 w-72 rounded-full bg-gradient-to-tr from-indigo-500/12 via-coral-500/8 to-cyan-400/10 blur-3xl"
      />
    </div>
  );
}
