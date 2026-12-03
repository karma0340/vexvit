"use client";

import React from "react";

export type FlashStatePhase = "intro" | "idle" | "hover";

interface FlashStateTrackProps {
  /** Custom labels for the three Rive-style state pills (defaults to intro / idle / hover) */
  states?: [string, string, string];
  /** Currently active state index (0 = intro, 1 = idle, 2 = hover) or phase name */
  activeState?: FlashStatePhase | 0 | 1 | 2;
  /** Visual surface polarity */
  theme?: "dark" | "light";
  /** Optional click handler to cycle/inspect a state */
  onSelectState?: (index: 0 | 1 | 2) => void;
  className?: string;
}

const PHASE_TO_INDEX: Record<FlashStatePhase, 0 | 1 | 2> = {
  intro: 0,
  idle: 1,
  hover: 2,
};

export function FlashStateTrack({
  states = ["intro", "idle", "hover"],
  activeState = "idle",
  theme = "dark",
  onSelectState,
  className = "",
}: FlashStateTrackProps) {
  const activeIdx =
    typeof activeState === "number" ? activeState : PHASE_TO_INDEX[activeState];

  const isDark = theme === "dark";

  return (
    <div
      className={`inline-flex items-center gap-1 select-none ${className}`}
      aria-label="Animation state sequence"
    >
      {states.map((label, i) => {
        const isActive = i === activeIdx;
        const idx = i as 0 | 1 | 2;

        return (
          <React.Fragment key={label}>
            {i > 0 && (
              <span
                aria-hidden="true"
                className={`h-[1px] w-2.5 sm:w-3.5 transition-colors duration-300 ${
                  i <= activeIdx
                    ? isDark
                      ? "bg-cyan-400/70"
                      : "bg-blue-600/60"
                    : isDark
                      ? "bg-white/15"
                      : "bg-black/15"
                }`}
              />
            )}

            <button
              type="button"
              onClick={
                onSelectState
                  ? (e) => {
                      e.stopPropagation();
                      onSelectState(idx);
                    }
                  : undefined
              }
              tabIndex={onSelectState ? 0 : -1}
              className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 font-mono text-[10px] tracking-wide transition-all duration-300 ${
                onSelectState ? "cursor-pointer" : "pointer-events-none"
              } ${
                isActive
                  ? isDark
                    ? "bg-cyan-400/15 text-cyan-200 border border-cyan-400/45 shadow-[0_0_16px_rgba(34,211,238,0.22)]"
                    : "bg-[#131418] text-white border border-[#131418] shadow-sm"
                  : isDark
                    ? "bg-white/[0.04] text-slate-400 border border-white/10 hover:border-white/25"
                    : "bg-black/[0.04] text-[#5c5852] border border-black/10 hover:border-black/25"
              }`}
            >
              <span
                aria-hidden="true"
                className={`h-1.5 w-1.5 rounded-full transition-colors duration-300 ${
                  isActive
                    ? isDark
                      ? "bg-cyan-400"
                      : "bg-emerald-400"
                    : isDark
                      ? "bg-slate-500"
                      : "bg-[#9c968d]"
                }`}
              />
              <span>{label}</span>
            </button>
          </React.Fragment>
        );
      })}
    </div>
  );
}
