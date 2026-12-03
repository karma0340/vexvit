"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";

export function TechnoLoader() {
  const [visible, setVisible] = useState(true);
  const [progress, setProgress] = useState(18);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const alreadyShown = sessionStorage.getItem("vexvit_booted") === "1";

    if (prefersReduced || alreadyShown) {
      const id = requestAnimationFrame(() => setVisible(false));
      return () => cancelAnimationFrame(id);
    }

    const t1 = setTimeout(() => setProgress(64), 110);
    const t2 = setTimeout(() => setProgress(100), 280);
    const t3 = setTimeout(() => {
      sessionStorage.setItem("vexvit_booted", "1");
      setVisible(false);
    }, 520);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#090c14] text-white px-6"
          aria-hidden="true"
        >
          <div className="w-full max-w-xs space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-[#090c14] text-xs font-bold">
                  V
                </span>
                <span className="text-sm font-semibold tracking-tight">
                  Vexvit
                </span>
              </div>
              <span className="font-mono text-xs text-blue-400 tabular-nums">
                {progress}%
              </span>
            </div>

            <div className="h-1 w-full overflow-hidden rounded-full bg-white/10">
              <motion.div
                className="h-full rounded-full bg-gradient-to-r from-blue-500 via-cyan-400 to-emerald-400"
                initial={{ width: "12%" }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.2, ease: "easeOut" }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
