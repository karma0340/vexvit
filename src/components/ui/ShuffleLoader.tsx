"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";

const TILE_PALETTE = [
  "bg-[#DDD2FA]", // Soft Lavender
  "bg-[#CBEB9E]", // Fresh Mint
  "bg-[#38BDF8]", // Cyan Glow
  "bg-[#FAF5E6]", // Warm Cream
  "bg-[#D5E8FA]", // Sky Mist
  "bg-[#FDE68A]", // Soft Butter
];

/**
 * Hover.dev Shuffle Loader — tactile kinetic square shuffle loader
 * tailored to Vexvit's warm cream + obsidian + pastel palette.
 */
export function ShuffleLoader() {
  const [visible, setVisible] = useState(true);
  const [order, setOrder] = useState([0, 1, 2, 3, 4, 5]);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const alreadyShown = sessionStorage.getItem("vexvit_booted") === "1";

    if (prefersReduced || alreadyShown) {
      const id = requestAnimationFrame(() => setVisible(false));
      return () => cancelAnimationFrame(id);
    }

    const interval = setInterval(() => {
      setOrder((prev) => {
        const next = [...prev];
        const a = Math.floor(Math.random() * next.length);
        const b = (a + 1 + Math.floor(Math.random() * 4)) % next.length;
        [next[a], next[b]] = [next[b], next[a]];
        return next;
      });
    }, 170);

    const doneTimer = setTimeout(() => {
      sessionStorage.setItem("vexvit_booted", "1");
      setVisible(false);
    }, 640);

    return () => {
      clearInterval(interval);
      clearTimeout(doneTimer);
    };
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center gap-4 bg-[#050816] text-white"
          aria-hidden="true"
        >
          <div className="grid grid-cols-3 gap-2">
            {order.map((slot) => (
              <motion.div
                key={slot}
                layout
                transition={{
                  type: "spring",
                  stiffness: 420,
                  damping: 26,
                }}
                className={`h-5 w-5 rounded-md ${TILE_PALETTE[slot]} shadow-sm`}
              />
            ))}
          </div>

          <span className="text-xs font-medium tracking-wide text-slate-300">
            Vexvit
          </span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
