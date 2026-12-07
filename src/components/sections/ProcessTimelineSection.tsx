"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PROCESS_STEPS } from "@/data/faq";
import { TextReveal } from "@/components/ui/TextReveal";
import { AuroraBeamsBg } from "@/components/backgrounds/AuroraBeamsBg";
import { RiveScene } from "@/components/rive/RiveScene";
import { FlashStateTrack } from "@/components/motion/FlashStateTrack";
import { SmoothScrollReveal } from "@/components/motion/SmoothScrollReveal";

gsap.registerPlugin(ScrollTrigger);

export function ProcessTimelineSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const [litIndex, setLitIndex] = useState<number>(0);

  // Distinct Mechanic #5: Aceternity Tracing Beam Timeline scrubbing steps 0 -> 3 sequentially
  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced || !containerRef.current || !progressBarRef.current)
      return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        progressBarRef.current,
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: "none",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 75%",
            end: "bottom 55%",
            scrub: true,
            onUpdate: (self) => {
              const step = Math.min(
                PROCESS_STEPS.length - 1,
                Math.floor(self.progress * PROCESS_STEPS.length)
              );
              setLitIndex(step);
            },
          },
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="relative bg-[#0b0e14] text-white py-14 sm:py-20 overflow-hidden">
      <AuroraBeamsBg className="opacity-70" />
      <SmoothScrollReveal>
        <div
          ref={containerRef}
          className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6"
        >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="text-xs font-medium text-blue-400">Launch Path</p>
            <TextReveal
              as="h2"
              text="Demo to App Store in 4 steps."
              className="mt-1.5 text-2xl sm:text-4xl font-semibold text-white display-tracking leading-[1.18]"
            />
          </div>

          <div className="h-16 w-16 rounded-2xl spatial-card p-1.5 overflow-hidden self-start sm:self-auto">
            <RiveScene
              src="/rive/rocket-demo.riv"
              artboard="New Artboard"
              animations="Animation 1"
              fit="contain"
            />
          </div>
        </div>

        {/* Illuminated Tracing Beam Bar */}
        <div className="mt-7 h-[2px] w-full rounded-full bg-white/10 overflow-hidden">
          <div
            ref={progressBarRef}
            className="h-full w-full origin-left bg-gradient-to-r from-blue-500 via-cyan-400 to-emerald-400 shadow-[0_0_12px_rgba(34,211,238,0.6)]"
          />
        </div>

        <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
          {PROCESS_STEPS.map((item, idx) => {
            const isLit = idx <= litIndex;
            const isCurrent = idx === litIndex;
            return (
              <div
                key={item.step}
                data-rive-interactive="true"
                onMouseEnter={() => setLitIndex(idx)}
                className={`rounded-3xl p-5 flex flex-col justify-between gap-4 transition-all duration-300 cursor-pointer ${
                  isCurrent
                    ? "spatial-frame border-cyan-400/45 -translate-y-1"
                    : isLit
                      ? "spatial-card border-white/15"
                      : "spatial-card opacity-55"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-medium text-blue-400">
                      {item.step}
                    </span>
                    <span className="text-emerald-400 font-medium">
                      {item.duration}
                    </span>
                  </div>
                  <h3 className="mt-3 text-base font-semibold text-white">
                    {item.title}
                  </h3>
                </div>
                <FlashStateTrack
                  states={["intro", "idle", "live"]}
                  activeState={isCurrent ? 2 : isLit ? 1 : 0}
                  theme="dark"
                />
              </div>
            );
          })}
        </div>
        </div>
      </SmoothScrollReveal>
    </section>
  );
}
