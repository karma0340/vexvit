"use client";

import React from "react";
import { motion, useReducedMotion } from "motion/react";

/**
 * Soft volumetric light curtains inspired by React Bits Aurora & Beams.
 * Renders smoothly on GPU without wireframe meshes or noisy particle stars.
 */
export function AuroraBeamsBg({ className = "" }: { className?: string }) {
  const prefersReduced = useReducedMotion();

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      {/* Subtle architectural vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_85%_65%_at_50%_-10%,rgba(37,99,235,0.22),transparent_65%)]" />

      {/* Soft diagonal light beam 1 */}
      <motion.div
        animate={
          prefersReduced
            ? undefined
            : {
                x: ["-4%", "4%", "-4%"],
                opacity: [0.28, 0.44, 0.28],
              }
        }
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -top-32 left-[12%] h-[520px] w-[420px] -rotate-12 rounded-full bg-gradient-to-b from-blue-500/25 via-indigo-500/10 to-transparent blur-[90px]"
      />

      {/* Soft diagonal light beam 2 */}
      <motion.div
        animate={
          prefersReduced
            ? undefined
            : {
                x: ["4%", "-5%", "4%"],
                opacity: [0.18, 0.34, 0.18],
              }
        }
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -top-24 right-[8%] h-[480px] w-[460px] rotate-12 rounded-full bg-gradient-to-b from-emerald-400/15 via-cyan-500/10 to-transparent blur-[100px]"
      />

      {/* Subtle horizon sheen */}
      <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#0b0e14] to-transparent" />
    </div>
  );
}
