"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "motion/react";
import { PROCESS_STEPS } from "@/data/faq";
import { TextReveal } from "@/components/ui/TextReveal";
import { AuroraBeamsBg } from "@/components/backgrounds/AuroraBeamsBg";
import { RiveScene } from "@/components/rive/RiveScene";
import { FlashStateTrack } from "@/components/motion/FlashStateTrack";

gsap.registerPlugin(ScrollTrigger);

export function ProcessTimelineSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const [hoveredStep, setHoveredStep] = useState<number | null>(null);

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
          },
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="relative bg-[#0b0e14] text-white py-14 sm:py-20 overflow-hidden">
      <AuroraBeamsBg className="opacity-70" />
      <div ref={containerRef} className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="text-xs font-medium text-blue-400">Launch Process</p>
            <TextReveal
              as="h2"
              text="From demo to App Store in 4 steps."
              className="mt-1.5 text-2xl sm:text-4xl font-semibold text-white display-tracking"
            />
          </div>

          <div className="flex items-center gap-3 self-start sm:self-auto">
            <div className="h-16 w-16 rounded-2xl spatial-card p-1.5 overflow-hidden">
              <RiveScene
                src="/rive/rocket-demo.riv"
                artboard="New Artboard"
                animations="Animation 1"
                fit="contain"
              />
            </div>
            <Image
              src="/illustrations/glass-rocket.png"
              alt="Vitrum glass rocket"
              width={56}
              height={56}
              className="h-14 w-14 object-contain hidden sm:block animate-bob"
            />
          </div>
        </div>

        <div className="mt-6 h-[2px] w-full rounded-full bg-white/10 overflow-hidden">
          <div
            ref={progressBarRef}
            className="h-full w-full origin-left bg-gradient-to-r from-blue-500 to-emerald-400"
          />
        </div>

        <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {PROCESS_STEPS.map((item, idx) => (
            <motion.div
              key={item.step}
              data-rive-interactive="true"
              onMouseEnter={() => setHoveredStep(idx)}
              onMouseLeave={() =>
                setHoveredStep((prev) => (prev === idx ? null : prev))
              }
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.32, delay: idx * 0.05 }}
              className="rounded-3xl spatial-card p-5 flex flex-col justify-between gap-4 hover:border-cyan-400/35 transition-colors"
            >
              <div>
                <div className="flex items-center justify-between text-xs">
                  <span className="font-mono text-blue-400">{item.step}</span>
                  <span className="text-emerald-400 font-medium">
                    {item.duration}
                  </span>
                </div>
                <h3 className="mt-3 text-base font-semibold text-white">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-xs text-slate-300 leading-relaxed">
                  {item.description}
                </p>
              </div>
              <FlashStateTrack
                states={["intro", "idle", "hover"]}
                activeState={hoveredStep === idx ? "hover" : "idle"}
                theme="dark"
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
