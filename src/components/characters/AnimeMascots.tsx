"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "motion/react";

interface MascotProps {
  className?: string;
  label?: string;
}

/**
 * Giphy-style animated Cyber Builder Chibi (for Spatial Dark & Hero panels)
 */
export function CyberBuilderChibi({
  className = "",
  label = "Ready to ship!",
}: MascotProps) {
  const [wink, setWink] = useState(false);

  return (
    <motion.div
      onMouseEnter={() => setWink(true)}
      onMouseLeave={() => setWink(false)}
      onClick={() => setWink((v) => !v)}
      whileHover={{ scale: 1.06, rotate: -2 }}
      whileTap={{ scale: 0.95 }}
      className={`relative inline-flex flex-col items-center select-none cursor-pointer ${className}`}
    >
      <AnimatePresence>
        {wink && (
          <motion.div
            initial={{ opacity: 0, y: 6, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 4, scale: 0.9 }}
            className="mb-1.5 rounded-full bg-indigo-500 px-2.5 py-0.5 text-[10px] font-mono text-white shadow-lg whitespace-nowrap"
          >
            {label}
          </motion.div>
        )}
      </AnimatePresence>

      <motion.svg
        width="88"
        height="88"
        viewBox="0 0 100 100"
        fill="none"
        animate={{ y: [0, -5, 0] }}
        transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
        aria-hidden="true"
      >
        {/* Glow */}
        <circle cx="50" cy="52" r="38" fill="#6366F1" fillOpacity="0.18" />
        {/* Headphones arc */}
        <path
          d="M22 50C22 33 34 21 50 21C66 21 78 33 78 50"
          stroke="#818CF8"
          strokeWidth="6"
          strokeLinecap="round"
        />
        {/* Ear cups */}
        <rect x="15" y="43" width="11" height="20" rx="5.5" fill="#4F46E5" />
        <rect x="74" y="43" width="11" height="20" rx="5.5" fill="#4F46E5" />
        {/* Head */}
        <rect x="24" y="28" width="52" height="44" rx="22" fill="#FFE0C4" />
        {/* Hair bang */}
        <path
          d="M26 42C29 29 41 24 53 25C65 26 73 33 74 42C66 36 58 39 50 35C42 39 33 37 26 42Z"
          fill="#1E1B4B"
        />
        {/* Cheeks */}
        <circle cx="34" cy="54" r="3.5" fill="#FF7E6B" fillOpacity="0.55" />
        <circle cx="66" cy="54" r="3.5" fill="#FF7E6B" fillOpacity="0.55" />
        {/* Eyes */}
        <motion.ellipse
          cx="39"
          cy="48"
          rx="3.2"
          ry={wink ? 0.8 : 4.2}
          fill="#111827"
          animate={!wink ? { scaleY: [1, 1, 0.12, 1] } : undefined}
          transition={{ duration: 3.4, repeat: Infinity, times: [0, 0.9, 0.95, 1] }}
        />
        <motion.ellipse
          cx="61"
          cy="48"
          rx="3.2"
          ry="4.2"
          fill="#111827"
          animate={{ scaleY: [1, 1, 0.12, 1] }}
          transition={{ duration: 3.4, repeat: Infinity, times: [0, 0.9, 0.95, 1] }}
        />
        {/* Smile */}
        <path
          d="M44 57C47 60 53 60 56 57"
          stroke="#111827"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        {/* Body hoodie */}
        <path
          d="M31 73C31 68 38 66 50 66C62 66 69 68 69 73L73 88H27L31 73Z"
          fill="#4F46E5"
        />
        {/* Waving hand */}
        <motion.circle
          cx="80"
          cy="70"
          r="6"
          fill="#FFE0C4"
          animate={{ y: [0, -5, 0], rotate: [0, 14, 0] }}
          transition={{ duration: 1.1, repeat: Infinity, ease: "easeInOut" }}
        />
      </motion.svg>
    </motion.div>
  );
}

/**
 * Giphy-style animated Delivery / Wallet Mascot (for Light Skeuomorphic Maximalism)
 */
export function DeliveryDashSticker({
  className = "",
  label = "10-day go-live!",
}: MascotProps) {
  const [boost, setBoost] = useState(false);

  return (
    <motion.div
      onMouseEnter={() => setBoost(true)}
      onMouseLeave={() => setBoost(false)}
      whileHover={{ scale: 1.07 }}
      className={`relative inline-flex flex-col items-center select-none cursor-pointer ${className}`}
    >
      <div className="mb-1 rounded-full border border-amber-300 bg-amber-100 px-2.5 py-0.5 text-[10px] font-mono font-semibold text-amber-900 shadow-sm">
        {label}
      </div>
      <motion.svg
        width="84"
        height="72"
        viewBox="0 0 110 90"
        fill="none"
        animate={{ x: boost ? [0, 5, 0] : [0, 2, 0], y: [0, -3, 0] }}
        transition={{ duration: boost ? 0.6 : 2.2, repeat: Infinity }}
        aria-hidden="true"
      >
        {/* Speed lines */}
        <motion.line
          x1="4"
          y1="44"
          x2="18"
          y2="44"
          stroke="#FF5A36"
          strokeWidth="3"
          strokeLinecap="round"
          animate={{ opacity: [0.3, 1, 0.3], x: [-3, 2, -3] }}
          transition={{ duration: 0.8, repeat: Infinity }}
        />
        <motion.line
          x1="8"
          y1="54"
          x2="22"
          y2="54"
          stroke="#F59E0B"
          strokeWidth="3"
          strokeLinecap="round"
          animate={{ opacity: [1, 0.3, 1], x: [-2, 3, -2] }}
          transition={{ duration: 0.8, repeat: Infinity }}
        />
        {/* Scooter body */}
        <rect x="26" y="42" width="22" height="18" rx="4" fill="#FF5A36" />
        <path d="M46 56H78L70 38H58L50 56Z" fill="#10B981" />
        {/* Driver helmet head */}
        <circle cx="56" cy="24" r="11" fill="#1E293B" />
        <path d="M58 20H67C67 25 63 29 58 29V20Z" fill="#38BDF8" />
        {/* Wheels */}
        <motion.circle
          cx="38"
          cy="69"
          r="9"
          fill="#141210"
          stroke="#E7DFD1"
          strokeWidth="3"
          animate={{ rotate: 360 }}
          transition={{ duration: 1.4, repeat: Infinity, ease: "linear" }}
        />
        <motion.circle
          cx="76"
          cy="69"
          r="9"
          fill="#141210"
          stroke="#E7DFD1"
          strokeWidth="3"
          animate={{ rotate: 360 }}
          transition={{ duration: 1.4, repeat: Infinity, ease: "linear" }}
        />
        {/* Floating coin */}
        <motion.circle
          cx="88"
          cy="22"
          r="7"
          fill="#F59E0B"
          stroke="#FEF3C7"
          strokeWidth="2"
          animate={{ y: [0, -6, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        />
      </motion.svg>
    </motion.div>
  );
}

/**
 * Giphy-style AI Companion Orb Bot
 */
export function AiCompanionBot({
  className = "",
  label = "AI Copilot Active",
}: MascotProps) {
  return (
    <motion.div
      whileHover={{ scale: 1.08, rotate: 3 }}
      className={`inline-flex flex-col items-center select-none ${className}`}
    >
      <motion.svg
        width="72"
        height="72"
        viewBox="0 0 90 90"
        fill="none"
        animate={{ y: [0, -6, 0] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        aria-hidden="true"
      >
        <circle cx="45" cy="48" r="34" fill="#06B6D4" fillOpacity="0.16" />
        {/* Antenna */}
        <line x1="45" y1="14" x2="45" y2="24" stroke="#67E8F9" strokeWidth="3" />
        <motion.circle
          cx="45"
          cy="12"
          r="4"
          fill="#10B981"
          animate={{ opacity: [0.5, 1, 0.5], scale: [0.9, 1.2, 0.9] }}
          transition={{ duration: 1.6, repeat: Infinity }}
        />
        {/* Bot Pod */}
        <rect
          x="21"
          y="24"
          width="48"
          height="42"
          rx="18"
          fill="#0F172A"
          stroke="#38BDF8"
          strokeWidth="2.5"
        />
        {/* Visor */}
        <rect x="28" y="34" width="34" height="18" rx="9" fill="#020617" />
        {/* Animated cyan eyes */}
        <motion.circle
          cx="38"
          cy="43"
          r="3.8"
          fill="#22D3EE"
          animate={{ scaleY: [1, 1, 0.15, 1] }}
          transition={{ duration: 2.8, repeat: Infinity, times: [0, 0.88, 0.94, 1] }}
        />
        <motion.circle
          cx="52"
          cy="43"
          r="3.8"
          fill="#22D3EE"
          animate={{ scaleY: [1, 1, 0.15, 1] }}
          transition={{ duration: 2.8, repeat: Infinity, times: [0, 0.88, 0.94, 1] }}
        />
        {/* Smile arc */}
        <path
          d="M40 58C43 60.5 47 60.5 50 58"
          stroke="#38BDF8"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
      </motion.svg>
      <span className="mt-0.5 rounded-full border border-cyan-400/30 bg-cyan-500/10 px-2 py-0.5 text-[10px] font-mono text-cyan-300">
        {label}
      </span>
    </motion.div>
  );
}
