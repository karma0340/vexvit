"use client";

import React, { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from "motion/react";

interface VelocityTextProps {
  text?: string;
  theme?: "dark" | "light";
  className?: string;
}

/**
 * Hover.dev Velocity Text (Scroll) — kinetic large display type whose horizontal
 * position and skew react cleanly to browser scroll speed.
 */
export function VelocityText({
  text = "White-label suites · Custom web & mobile · AI systems · Shipped in days ·",
  theme = "dark",
  className = "",
}: VelocityTextProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const scrollVelocity = useVelocity(scrollYProgress);
  const smoothVelocity = useSpring(scrollVelocity, {
    stiffness: 320,
    damping: 36,
  });

  const skewX = useTransform(smoothVelocity, [-1.5, 0, 1.5], [14, 0, -14]);
  const xShift = useTransform(scrollYProgress, [0, 1], [0, -320]);

  return (
    <div
      ref={containerRef}
      className={`w-full overflow-hidden py-4 select-none ${className}`}
    >
      <motion.p
        style={prefersReduced ? undefined : { skewX, x: xShift }}
        className={`origin-bottom-left whitespace-nowrap text-3xl sm:text-5xl font-semibold tracking-tight ${
          theme === "dark" ? "text-white/90" : "text-[#1F241B]/85"
        }`}
      >
        {text} {text}
      </motion.p>
    </div>
  );
}
