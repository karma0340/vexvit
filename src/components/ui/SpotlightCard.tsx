"use client";

import React, { useRef, useState } from "react";

interface SpotlightCardProps {
  children: React.ReactNode;
  className?: string;
  variant?: "light" | "dark" | "skeuo" | "spatial";
  onClick?: () => void;
  onMouseEnter?: () => void;
  onMouseLeave?: () => void;
}

export function SpotlightCard({
  children,
  className = "",
  variant = "skeuo",
  onClick,
  onMouseEnter,
  onMouseLeave,
}: SpotlightCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [coords, setCoords] = useState({ x: 0, y: 0, active: false });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    setCoords({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      active: true,
    });
  };

  const handleMouseLeave = () => {
    setCoords((prev) => ({ ...prev, active: false }));
    onMouseLeave?.();
  };

  const isDark = variant === "dark" || variant === "spatial";

  const surfaceClass = isDark ? "spatial-card" : "clean-skeuo-card";

  return (
    <div
      ref={cardRef}
      data-rive-interactive="true"
      onMouseMove={handleMouseMove}
      onMouseEnter={onMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      className={`group relative overflow-hidden rounded-3xl transition-all duration-300 ${surfaceClass} ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-px rounded-3xl transition-opacity duration-300"
        style={{
          opacity: coords.active ? 1 : 0,
          background: isDark
            ? `radial-gradient(340px circle at ${coords.x}px ${coords.y}px, rgba(255, 255, 255, 0.08), transparent 65%)`
            : `radial-gradient(340px circle at ${coords.x}px ${coords.y}px, rgba(37, 99, 235, 0.06), transparent 65%)`,
        }}
      />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}
