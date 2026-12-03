"use client";

import React, { useEffect, useRef, useState } from "react";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";

interface VelocityMarqueeProps {
  items: string[];
  reverse?: boolean;
  speed?: number;
  theme?: "cream" | "spatial";
  className?: string;
}

export function VelocityMarquee({
  items,
  reverse = false,
  speed = 34,
  theme = "cream",
  className = "",
}: VelocityMarqueeProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const { scrollDirection, velocity } = useSmoothScroll();
  const [hovered, setHovered] = useState(false);
  const offsetRef = useRef(0);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    let rafId = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      if (trackRef.current) {
        const halfWidth = trackRef.current.scrollWidth / 2;
        if (halfWidth > 0) {
          const baseDir = reverse ? 1 : -1;
          const scrollBoost = Math.min(2, Math.abs(velocity) * 0.06);
          const dirMultiplier =
            scrollDirection === "up" ? -baseDir : baseDir;
          const effectiveSpeed = hovered ? speed * 0.25 : speed * (1 + scrollBoost);

          offsetRef.current += dirMultiplier * effectiveSpeed * dt;

          if (offsetRef.current <= -halfWidth) {
            offsetRef.current += halfWidth;
          } else if (offsetRef.current >= 0) {
            offsetRef.current -= halfWidth;
          }

          trackRef.current.style.transform = `translate3d(${offsetRef.current}px, 0, 0)`;
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [hovered, reverse, scrollDirection, speed, velocity]);

  const doubled = [...items, ...items];
  const isSpatial = theme === "spatial";

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={`relative w-full overflow-hidden select-none ${className}`}
    >
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-y-0 left-0 z-10 w-12 sm:w-24 bg-gradient-to-r ${
          isSpatial ? "from-[#050816]" : "from-[#f5efe6]"
        } to-transparent`}
      />
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-y-0 right-0 z-10 w-12 sm:w-24 bg-gradient-to-l ${
          isSpatial ? "from-[#050816]" : "from-[#f5efe6]"
        } to-transparent`}
      />
      <div ref={trackRef} className="flex w-max items-center gap-2.5 will-change-transform py-1">
        {doubled.map((item, idx) => (
          <div
            key={`${item}-${idx}`}
            className={`inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-medium whitespace-nowrap ${
              isSpatial
                ? "spatial-pill text-slate-200"
                : "bg-white/85 border border-black/[0.07] text-[#3a3733] shadow-[0_2px_6px_rgba(24,20,14,0.04)]"
            }`}
          >
            <span className="h-1.5 w-1.5 rounded-full bg-blue-600/70" />
            <span>{item}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
