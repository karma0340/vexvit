"use client";

import React from "react";
import { motion, useReducedMotion } from "motion/react";

/**
 * Calm concentric expanding signal rings inspired by Magic UI Ripple.
 */
export function SignalRippleBg({ className = "" }: { className?: string }) {
  const prefersReduced = useReducedMotion();
  const rings = [220, 340, 460, 580];

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden flex items-center justify-center ${className}`}
    >
      {rings.map((size, i) => (
        <motion.div
          key={size}
          style={{ width: size, height: size }}
          animate={
            prefersReduced
              ? undefined
              : {
                  scale: [1, 1.06, 1],
                  opacity: [0.22 - i * 0.04, 0.36 - i * 0.05, 0.22 - i * 0.04],
                }
          }
          transition={{
            duration: 5 + i * 0.8,
            repeat: Infinity,
            ease: "easeInOut",
            delay: i * 0.35,
          }}
          className="absolute rounded-full border border-white/15 bg-white/[0.015]"
        />
      ))}
    </div>
  );
}
