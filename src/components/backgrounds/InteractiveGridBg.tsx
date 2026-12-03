"use client";

import React, { useRef, useState } from "react";

/**
 * Cursor-reactive architectural grid inspired by Magic UI Interactive Grid Pattern.
 * Radial mask keeps edges clean and organic.
 */
export function InteractiveGridBg({
  variant = "dark",
  className = "",
}: {
  variant?: "dark" | "light";
  className?: string;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [pointer, setPointer] = useState({ x: -400, y: -400, active: false });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    setPointer({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      active: true,
    });
  };

  const isDark = variant === "dark";
  const lineColor = isDark
    ? "rgba(255, 255, 255, 0.055)"
    : "rgba(19, 20, 24, 0.055)";
  const glowColor = isDark
    ? "rgba(59, 130, 246, 0.16)"
    : "rgba(37, 99, 235, 0.08)";

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setPointer((p) => ({ ...p, active: false }))}
      aria-hidden="true"
      className={`absolute inset-0 overflow-hidden ${className}`}
    >
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundSize: "48px 48px",
          backgroundImage: `linear-gradient(to right, ${lineColor} 1px, transparent 1px), linear-gradient(to bottom, ${lineColor} 1px, transparent 1px)`,
          maskImage:
            "radial-gradient(ellipse 80% 70% at 50% 45%, black 35%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 80% 70% at 50% 45%, black 35%, transparent 100%)",
        }}
      />

      <div
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: pointer.active ? 1 : 0,
          background: `radial-gradient(360px circle at ${pointer.x}px ${pointer.y}px, ${glowColor}, transparent 70%)`,
        }}
      />
    </div>
  );
}
