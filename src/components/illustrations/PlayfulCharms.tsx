"use client";

import React from "react";

interface CharmProps {
  className?: string;
}

/**
 * Playful pastel cloud mobile inspired by editorial illustrated templates.
 */
export function PastelHangingCloud({ className = "h-24 w-24" }: CharmProps) {
  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <circle cx="60" cy="10" r="3" fill="#2A3022" />
      <path
        d="M46 42 C48 20, 56 12, 60 10 C64 12, 72 20, 74 42"
        stroke="#6B6456"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <path
        d="M41 42 C38 36, 44 33, 46 39 C49 34, 53 38, 47 42"
        stroke="#6B6456"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M71 42 C68 36, 74 33, 76 39 C79 34, 83 38, 77 42"
        stroke="#6B6456"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M36 69 C28 69, 22 63, 22 55 C22 48, 28 42, 35 42 C37 33, 45 27, 54 27 C61 27, 67 31, 70 36 C73 33, 77 32, 81 32 C89 32, 95 38, 95 46 C99 48, 102 53, 102 58 C102 64, 96 69, 89 69 Z"
        fill="#D2C2FB"
      />
      <path
        d="M45 50 C46 46, 51 46, 52 50"
        stroke="#5E5348"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <path
        d="M73 50 C74 46, 79 46, 80 50"
        stroke="#5E5348"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <line x1="42" y1="69" x2="42" y2="95" stroke="#6B6456" strokeWidth="1.4" />
      <ellipse cx="42" cy="79" rx="2.8" ry="4.5" fill="#6B563E" />
      <circle cx="42" cy="94" r="3" fill="#B5A188" />

      <line x1="60" y1="69" x2="60" y2="100" stroke="#6B6456" strokeWidth="1.4" />
      <circle cx="60" cy="80" r="3" fill="#D2C2FB" />
      <path
        d="M60 91 L62.6 96.4 L68.5 97.1 L64.1 101.2 L65.3 107 L60 104.2 L54.7 107 L55.9 101.2 L51.5 97.1 L57.4 96.4 Z"
        fill="#393D2D"
      />

      <line x1="78" y1="69" x2="78" y2="96" stroke="#6B6456" strokeWidth="1.4" />
      <rect x="74.5" y="75" width="7" height="7" rx="1.6" fill="#C4B094" />
      <ellipse cx="78" cy="95" rx="2.5" ry="4.5" fill="#6B563E" />
    </svg>
  );
}

/**
 * Minimal pastel ringed planet charm for wide cream editorial bands.
 */
export function MinimalRingedPlanet({ className = "h-16 w-16" }: CharmProps) {
  return (
    <svg
      viewBox="0 0 88 88"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <circle cx="44" cy="44" r="20" fill="#D2C2FB" />
      <ellipse
        cx="44"
        cy="45"
        rx="32"
        ry="9"
        transform="rotate(14 44 45)"
        stroke="#B59B7E"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path
        d="M27 36 C32 27, 44 23, 54 27"
        stroke="#EDE7FE"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <line x1="36" y1="64" x2="36" y2="75" stroke="#B6A8E4" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="44" y1="65" x2="44" y2="79" stroke="#B6A8E4" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="52" y1="64" x2="52" y2="74" stroke="#B6A8E4" strokeWidth="1.5" strokeLinecap="round" />
      <circle cx="36" cy="76" r="1.8" fill="#B6A8E4" />
      <circle cx="44" cy="80" r="1.8" fill="#B6A8E4" />
      <circle cx="52" cy="75" r="1.8" fill="#B6A8E4" />
    </svg>
  );
}
