"use client";

import React, { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";

type CharacterMode = "hidden" | "intro" | "walk" | "stand" | "follow";

const WAYPOINTS_HOME = [
  { p: 0.14, xFrac: 0.5, yFrac: 0.84, label: "Center" },
  { p: 0.24, xFrac: 0.91, yFrac: 0.72, label: "Suites" },
  { p: 0.42, xFrac: 0.08, yFrac: 0.72, label: "Architecture" },
  { p: 0.58, xFrac: 0.91, yFrac: 0.74, label: "Services" },
  { p: 0.74, xFrac: 0.08, yFrac: 0.74, label: "Process" },
  { p: 0.88, xFrac: 0.91, yFrac: 0.74, label: "Work" },
  { p: 0.98, xFrac: 0.91, yFrac: 0.78, label: "Estimator" },
];

function interpolateWaypoint(progress: number, isHome: boolean) {
  if (!isHome) {
    // Inner pages: gently emerge bottom-center then roam smoothly right/left down the page
    const sideShift = Math.sin(progress * Math.PI * 2.5);
    const xFrac = progress < 0.08 ? 0.5 : sideShift >= 0 ? 0.91 : 0.09;
    return { xFrac, yFrac: 0.78, label: "Guide" };
  }

  const pts = WAYPOINTS_HOME;
  if (progress <= pts[0].p) return pts[0];
  if (progress >= pts[pts.length - 1].p) return pts[pts.length - 1];

  for (let i = 0; i < pts.length - 1; i++) {
    const a = pts[i];
    const b = pts[i + 1];
    if (progress >= a.p && progress <= b.p) {
      const t = (progress - a.p) / Math.max(0.001, b.p - a.p);
      // Smoothstep easing for natural walk between docks
      const ease = t * t * (3 - 2 * t);
      return {
        xFrac: a.xFrac + (b.xFrac - a.xFrac) * ease,
        yFrac: a.yFrac + (b.yFrac - a.yFrac) * ease,
        label: t > 0.5 ? b.label : a.label,
      };
    }
  }
  return pts[pts.length - 1];
}

export function ScrollCharacterGuide() {
  const pathname = usePathname();
  const isHome = pathname === "/";

  const rootRef = useRef<HTMLDivElement>(null);
  const rigRef = useRef<HTMLDivElement>(null);
  const headGroupRef = useRef<SVGGElement>(null);
  const eyesGroupRef = useRef<SVGGElement>(null);
  const leftLegRef = useRef<SVGGElement>(null);
  const rightLegRef = useRef<SVGGElement>(null);
  const leftArmRef = useRef<SVGGElement>(null);
  const rightArmRef = useRef<SVGGElement>(null);
  const torsoRef = useRef<SVGGElement>(null);
  const shadowRef = useRef<SVGEllipseElement>(null);

  const [mode, setMode] = useState<CharacterMode>("hidden");
  const [isDarkSurface, setIsDarkSurface] = useState(true);
  const [waving, setWaving] = useState(false);

  const modeRef = useRef<CharacterMode>("hidden");
  const surfaceTimerRef = useRef(0);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    let rafId = 0;
    let pointerX = window.innerWidth * 0.5;
    let pointerY = window.innerHeight * 0.45;
    let hoveringInteractive = false;

    let currentX = window.innerWidth * 0.5;
    let currentY = window.innerHeight * 0.84;
    let lastScrollY = window.scrollY;
    let scrollVelocity = 0;
    let stridePhase = 0;
    let idleClock = 0;
    let facing = 1;
    let eyeX = 0;
    let eyeY = 0;
    let headRot = 0;
    let visible = false;
    let introFrames = 0;
    let waveFrames = 0;

    const onPointerMove = (e: PointerEvent) => {
      pointerX = e.clientX;
      pointerY = e.clientY;
      const target = e.target as HTMLElement | null;
      hoveringInteractive = Boolean(
        target?.closest(
          "[data-rive-interactive], a, button, .clean-skeuo-card, .spatial-card"
        )
      );
    };

    const onCustomWave = () => {
      waveFrames = 44;
      setWaving(true);
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("vexvit:character-wave", onCustomWave);

    const tick = () => {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const docHeight = Math.max(
        1,
        document.documentElement.scrollHeight - vh
      );
      const sy = window.scrollY;
      const progress = Math.min(1, Math.max(0, sy / docHeight));

      const rawVel = sy - lastScrollY;
      lastScrollY = sy;
      scrollVelocity = scrollVelocity * 0.84 + rawVel * 0.16;

      // Stay tucked out of the way on the top HeroLaptopBand (home) or very top of inner pages
      const revealThreshold = isHome ? vh * 1.12 : 90;
      const shouldShow = sy > revealThreshold;

      if (shouldShow && !visible) {
        visible = true;
        introFrames = 32;
        currentX = vw * 0.5;
        currentY = vh + 60;
      } else if (!shouldShow && visible) {
        visible = false;
      }

      if (rootRef.current) {
        if (!visible) {
          rootRef.current.style.opacity = "0";
          rootRef.current.style.pointerEvents = "none";
          if (modeRef.current !== "hidden") {
            modeRef.current = "hidden";
            setMode("hidden");
          }
        } else {
          rootRef.current.style.opacity = "1";
          rootRef.current.style.pointerEvents = "auto";

          const wp = interpolateWaypoint(progress, isHome);
          const targetX = vw * wp.xFrac;
          const targetY = vh * wp.yFrac;

          // Smooth spring follow toward current waypoint
          const dx = targetX - currentX;
          const dy = targetY - currentY;
          currentX += dx * 0.085;
          currentY += dy * 0.085;

          const moveSpeed = Math.hypot(dx, dy) + Math.abs(scrollVelocity) * 0.55;
          const isWalking = moveSpeed > 1.8;

          if (Math.abs(dx) > 1.5) {
            facing = dx >= 0 ? 1 : -1;
          } else {
            facing = pointerX >= currentX ? 1 : -1;
          }

          if (introFrames > 0) introFrames--;
          if (waveFrames > 0) {
            waveFrames--;
            if (waveFrames === 0) setWaving(false);
          }

          const nextMode: CharacterMode =
            introFrames > 0
              ? "intro"
              : isWalking
                ? "walk"
                : hoveringInteractive
                  ? "follow"
                  : "stand";

          if (modeRef.current !== nextMode) {
            modeRef.current = nextMode;
            setMode(nextMode);
          }

          // Sample underlying section background periodically (~every 12 frames) so colors blend seamlessly
          surfaceTimerRef.current++;
          if (surfaceTimerRef.current % 12 === 0 && rootRef.current) {
            const prevPe = rootRef.current.style.pointerEvents;
            rootRef.current.style.pointerEvents = "none";
            const under = document.elementFromPoint(
              Math.min(vw - 20, Math.max(20, currentX)),
              Math.min(vh - 20, Math.max(20, currentY - 24))
            ) as HTMLElement | null;
            rootRef.current.style.pointerEvents = prevPe;

            const darkSection = Boolean(
              under?.closest(".bg-\\[\\#050816\\], .bg-\\[\\#0b0e14\\], .bg-\\[\\#0e1118\\], .bg-\\[\\#090d16\\], footer")
            );
            setIsDarkSurface(darkSection);
          }

          // Update position of container
          rootRef.current.style.transform = `translate3d(${currentX - 44}px, ${currentY - 96}px, 0)`;

          // Articulated limb kinematics
          idleClock += 0.045;
          const strideSpeed = isWalking ? Math.min(0.32, 0.14 + moveSpeed * 0.012) : 0;
          if (isWalking) {
            stridePhase += strideSpeed;
          } else {
            // Smoothly return stride to 0 (standing legs planted)
            stridePhase *= 0.82;
          }

          const legSwing = isWalking ? Math.sin(stridePhase) * 24 : 0;
          const armSwing = isWalking ? Math.sin(stridePhase) * 20 : 0;
          const bobY = isWalking
            ? -Math.abs(Math.cos(stridePhase)) * 4.5
            : Math.sin(idleClock) * 1.6;
          const leanDeg = isWalking ? facing * Math.min(7, moveSpeed * 0.25) : 0;

          // Eye & head cursor tracking
          const relX = (pointerX - currentX) / Math.max(240, vw * 0.4);
          const relY = (pointerY - (currentY - 56)) / Math.max(200, vh * 0.4);
          const targetEyeX = Math.max(-3.8, Math.min(3.8, relX * 4.2));
          const targetEyeY = Math.max(-2.6, Math.min(2.6, relY * 3.0));
          const targetHeadRot = Math.max(-10, Math.min(10, relX * 8));

          eyeX += (targetEyeX - eyeX) * 0.18;
          eyeY += (targetEyeY - eyeY) * 0.18;
          headRot += (targetHeadRot - headRot) * 0.14;

          if (torsoRef.current) {
            torsoRef.current.setAttribute(
              "transform",
              `translate(0 ${bobY.toFixed(2)}) rotate(${leanDeg.toFixed(2)} 44 58)`
            );
          }
          if (headGroupRef.current) {
            headGroupRef.current.setAttribute(
              "transform",
              `rotate(${headRot.toFixed(2)} 44 28)`
            );
          }
          if (eyesGroupRef.current) {
            eyesGroupRef.current.setAttribute(
              "transform",
              `translate(${eyeX.toFixed(2)} ${eyeY.toFixed(2)})`
            );
          }
          if (leftLegRef.current) {
            leftLegRef.current.setAttribute(
              "transform",
              `rotate(${legSwing.toFixed(2)} 39 62)`
            );
          }
          if (rightLegRef.current) {
            rightLegRef.current.setAttribute(
              "transform",
              `rotate(${(-legSwing).toFixed(2)} 49 62)`
            );
          }
          if (leftArmRef.current) {
            const leftArmAngle = isWalking
              ? -armSwing
              : hoveringInteractive
                ? -14 + Math.sin(idleClock * 2) * 4
                : Math.sin(idleClock) * 3;
            leftArmRef.current.setAttribute(
              "transform",
              `rotate(${leftArmAngle.toFixed(2)} 34 44)`
            );
          }
          if (rightArmRef.current) {
            const waveDeg =
              waveFrames > 0
                ? -48 + Math.sin(waveFrames * 0.55) * 22
                : isWalking
                  ? armSwing
                  : hoveringInteractive
                    ? -26 + relY * 14
                    : -Math.sin(idleClock) * 3;
            rightArmRef.current.setAttribute(
              "transform",
              `rotate(${waveDeg.toFixed(2)} 54 44)`
            );
          }
          if (shadowRef.current) {
            const sScale = isWalking ? 0.92 : 1;
            shadowRef.current.setAttribute("rx", (15 * sScale).toFixed(1));
          }
        }
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("vexvit:character-wave", onCustomWave);
    };
  }, [isHome]);

  return (
    <div
      ref={rootRef}
      style={{ opacity: 0, pointerEvents: "none" }}
      className="hidden lg:flex fixed top-0 left-0 z-40 flex-col items-center transition-opacity duration-300 will-change-transform select-none"
    >
      {/* Articulated Interactive Character Rig (SVG kinematics driven at 60fps) */}
      <div
        ref={rigRef}
        role="button"
        tabIndex={0}
        aria-label="Interactive Vexvit companion character — click to wave"
        onClick={() => {
          window.dispatchEvent(new CustomEvent("vexvit:character-wave"));
        }}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            window.dispatchEvent(new CustomEvent("vexvit:character-wave"));
          }
        }}
        className="group relative cursor-pointer focus:outline-none"
      >
        {/* Subtle ambient floor ring matching section luminance */}
        <svg
          width="88"
          height="96"
          viewBox="0 0 88 96"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={`drop-shadow-[0_12px_20px_rgba(5,8,22,0.28)] transition-transform duration-200 group-hover:scale-105 ${
            waving ? "scale-105" : ""
          }`}
        >
          {/* Ground contact shadow */}
          <ellipse
            ref={shadowRef}
            cx="44"
            cy="88"
            rx="15"
            ry="3.6"
            fill={isDarkSurface ? "rgba(34,211,238,0.22)" : "rgba(19,20,24,0.18)"}
          />

          <g ref={torsoRef}>
            {/* Left Leg */}
            <g ref={leftLegRef}>
              <path
                d="M39 62 L37 80"
                stroke={isDarkSurface ? "#94a3b8" : "#1e293b"}
                strokeWidth="4.6"
                strokeLinecap="round"
              />
              <path
                d="M34.5 82.5 H40.5"
                stroke={isDarkSurface ? "#e2e8f0" : "#0f172a"}
                strokeWidth="3.6"
                strokeLinecap="round"
              />
            </g>

            {/* Right Leg */}
            <g ref={rightLegRef}>
              <path
                d="M49 62 L51 80"
                stroke={isDarkSurface ? "#cbd5e1" : "#0f172a"}
                strokeWidth="4.6"
                strokeLinecap="round"
              />
              <path
                d="M48 82.5 H54"
                stroke={isDarkSurface ? "#38bdf8" : "#2563eb"}
                strokeWidth="3.6"
                strokeLinecap="round"
              />
            </g>

            {/* Back/Left Arm */}
            <g ref={leftArmRef}>
              <path
                d="M34 44 C29 50 29 56 31 61"
                stroke={isDarkSurface ? "#64748b" : "#334155"}
                strokeWidth="4.2"
                strokeLinecap="round"
              />
              <circle
                cx="31"
                cy="62"
                r="2.4"
                fill={isDarkSurface ? "#e2e8f0" : "#f8fafc"}
                stroke={isDarkSurface ? "#334155" : "#1e293b"}
                strokeWidth="1.2"
              />
            </g>

            {/* Architectural Jacket Torso */}
            <rect
              x="33.5"
              y="40"
              width="21"
              height="24"
              rx="8"
              fill={isDarkSurface ? "#172036" : "#131418"}
              stroke={isDarkSurface ? "rgba(56,189,248,0.48)" : "rgba(37,99,235,0.35)"}
              strokeWidth="1.4"
            />
            {/* Minimal Core Telemetry Strip on Chest */}
            <rect
              x="40"
              y="46.5"
              width="8"
              height="2.8"
              rx="1.4"
              fill={mode === "follow" || waving ? "#22d3ee" : "#3b82f6"}
            />

            {/* Head & Expressive Cursor-Tracking Eyes */}
            <g ref={headGroupRef}>
              <rect
                x="30"
                y="14"
                width="28"
                height="24"
                rx="11"
                fill={isDarkSurface ? "#0f172a" : "#ffffff"}
                stroke={isDarkSurface ? "rgba(226,232,240,0.65)" : "#131418"}
                strokeWidth="1.6"
              />
              {/* Visor Rim */}
              <rect
                x="33.5"
                y="19"
                width="21"
                height="12"
                rx="6"
                fill="#090d16"
                stroke="rgba(56,189,248,0.4)"
                strokeWidth="1"
              />
              {/* Tracking Pupils */}
              <g ref={eyesGroupRef}>
                <circle cx="39.5" cy="25" r="2.1" fill="#38bdf8" />
                <circle cx="48.5" cy="25" r="2.1" fill="#38bdf8" />
                <circle cx="40.1" cy="24.3" r="0.65" fill="#ffffff" />
                <circle cx="49.1" cy="24.3" r="0.65" fill="#ffffff" />
              </g>
              {/* Subtle Side Node Antenna */}
              <circle
                cx="59.5"
                cy="25"
                r="2.2"
                fill={mode === "walk" ? "#34d399" : "#38bdf8"}
              />
            </g>

            {/* Front/Right Arm (points on hover / waves on click) */}
            <g ref={rightArmRef}>
              <path
                d="M54 44 C59 49 59 55 57 60"
                stroke={isDarkSurface ? "#94a3b8" : "#1e293b"}
                strokeWidth="4.2"
                strokeLinecap="round"
              />
              <circle
                cx="57"
                cy="61"
                r="2.5"
                fill="#38bdf8"
                stroke={isDarkSurface ? "#090d16" : "#ffffff"}
                strokeWidth="1"
              />
            </g>
          </g>
        </svg>
      </div>
    </div>
  );
}
