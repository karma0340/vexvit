"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";

interface MagneticButtonProps {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  variant?:
    | "primary"
    | "secondary"
    | "ghost"
    | "dark"
    | "skeuo-light"
    | "skeuo-coral"
    | "spatial"
    | "white";
  size?: "sm" | "md" | "lg";
  shimmer?: boolean;
  className?: string;
  type?: "button" | "submit" | "reset";
  ariaLabel?: string;
}

export function MagneticButton({
  children,
  href,
  onClick,
  variant = "primary",
  size = "md",
  shimmer = false,
  className = "",
  type = "button",
  ariaLabel,
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const [pos, setPos] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReduced || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = (e.clientX - rect.left - rect.width / 2) * 0.14;
    const y = (e.clientY - rect.top - rect.height / 2) * 0.14;
    setPos({ x, y });
  };

  const handleMouseLeave = () => {
    setPos({ x: 0, y: 0 });
  };

  const sizeClasses = {
    sm: "px-3.5 py-2 text-xs",
    md: "px-5 py-2.5 text-sm",
    lg: "px-6 py-3 text-sm",
  }[size];

  const variantClasses = {
    primary: "clean-btn-blue text-white hover:brightness-105",
    "skeuo-coral": "clean-btn-blue text-white hover:brightness-105",
    white:
      "bg-white text-[#131418] hover:bg-slate-100 shadow-[0_6px_20px_rgba(0,0,0,0.2)]",
    "skeuo-light": "clean-btn-light text-[#131418] hover:brightness-[0.98]",
    spatial: "spatial-pill text-white hover:bg-white/14",
    secondary: "spatial-pill text-white hover:bg-white/14",
    dark: "clean-btn-ink text-white hover:brightness-110",
    ghost:
      "bg-transparent text-[#131418] hover:bg-black/5 border border-black/10",
  }[variant];

  const inner = (
    <span className="relative z-10 inline-flex items-center justify-center gap-2 font-medium tracking-tight">
      {children}
    </span>
  );

  const sharedClass = `group relative inline-flex items-center justify-center overflow-hidden rounded-full cursor-pointer select-none transition-all duration-200 ${sizeClasses} ${variantClasses} ${className}`;

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{ x: pos.x, y: pos.y }}
      transition={{ type: "spring", stiffness: 320, damping: 24, mass: 0.4 }}
      className="inline-block"
    >
      {href ? (
        <Link href={href} className={sharedClass} aria-label={ariaLabel}>
          {shimmer && (
            <span
              aria-hidden="true"
              className="animate-shimmer pointer-events-none absolute inset-y-0 left-0 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/20 to-transparent"
            />
          )}
          {inner}
        </Link>
      ) : (
        <button
          type={type}
          onClick={onClick}
          className={sharedClass}
          aria-label={ariaLabel}
        >
          {shimmer && (
            <span
              aria-hidden="true"
              className="animate-shimmer pointer-events-none absolute inset-y-0 left-0 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/20 to-transparent"
            />
          )}
          {inner}
        </button>
      )}
    </motion.div>
  );
}
