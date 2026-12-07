"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion, useScroll, useTransform } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";
import { RiveScene } from "@/components/rive/RiveScene";
import { TechnoObjectReveal } from "@/components/motion/TechnoObjectReveal";
import { FlashStateTrack } from "@/components/motion/FlashStateTrack";
import { VelocityText } from "@/components/motion/VelocityText";

gsap.registerPlugin(ScrollTrigger);

const HIDDEN_RIVE_NODES = [
  "about",
  "contacts",
  "pricing",
  "partners",
  "sign in",
];

export function HeroLaptopBand() {
  const bandRef = useRef<HTMLDivElement>(null);
  const { scrollTo } = useSmoothScroll();
  const [siteIndex, setSiteIndex] = useState<number>(1);

  const { scrollYProgress } = useScroll({
    target: bandRef,
    offset: ["start start", "end start"],
  });

  // Hover.dev Smooth Scroll Hero parallax + 3D perspective flatten
  const heroCopyY = useTransform(scrollYProgress, [0, 0.42], [0, -34]);
  const heroCopyOpacity = useTransform(scrollYProgress, [0, 0.42], [1, 0.2]);
  const stageScale = useTransform(scrollYProgress, [0, 0.55], [0.96, 1.05]);
  const stageRotateX = useTransform(scrollYProgress, [0, 0.48], [6, 0]);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced || !bandRef.current) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: bandRef.current,
        start: "top top",
        end: "bottom bottom",
        scrub: true,
        onUpdate: (self) => {
          const nextSite = self.progress > 0.35 ? 2 : 1;
          setSiteIndex((prev) => (prev === nextSite ? prev : nextSite));
        },
      });
    }, bandRef);

    return () => ctx.revert();
  }, []);

  const riveNumberInputs = useMemo(
    () => ({ "site number": siteIndex, pages: siteIndex }),
    [siteIndex]
  );

  return (
    <div
      ref={bandRef}
      className="relative md:min-h-[168svh] bg-[#050816] text-white overflow-x-clip"
    >
      {/* Desktop & Tablet (md+): Full-Width Sticky Isometric Laptop Rive Background */}
      <div
        aria-hidden="true"
        className="hidden md:block pointer-events-none absolute inset-0 z-0"
      >
        <div
          className="sticky top-0 h-[100svh] w-full overflow-hidden"
          style={{ perspective: "1200px" }}
        >
          <motion.div
            style={{ scale: stageScale, rotateX: stageRotateX }}
            className="absolute inset-0 will-change-transform origin-center"
          >
            <div className="absolute inset-0 translate-x-[7.5%]">
              <RiveScene
                src="/rive/websites-switch.riv"
                artboard="Websites Switch "
                stateMachine="State Machine 1"
                numberInputs={riveNumberInputs}
                hideNodes={HIDDEN_RIVE_NODES}
                fit="cover"
                alignment="right"
              />
            </div>
          </motion.div>

          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(90deg, #050816 0%, #050816 46%, rgba(5,8,22,0.97) 51%, rgba(5,8,22,0.18) 56%, rgba(5,8,22,0) 60%)",
            }}
          />

          <div
            className="absolute inset-y-0 right-0 w-28"
            style={{
              background:
                "linear-gradient(270deg, #050816 0%, #050816 28%, rgba(5,8,22,0.82) 54%, rgba(5,8,22,0) 100%)",
            }}
          />

          <div
            className="absolute inset-x-0 top-0 h-40"
            style={{
              background:
                "linear-gradient(180deg, #050816 0%, #050816 58%, rgba(5,8,22,0.96) 78%, rgba(5,8,22,0) 100%)",
            }}
          />
          <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#050816] to-transparent" />
        </div>
      </div>

      {/* SECTION 1: Smooth Scroll Parallax Hero */}
      <section className="relative z-10 pt-24 pb-6 md:min-h-[90svh] md:pt-32 md:pb-16 flex flex-col justify-center">
        <div className="mx-auto max-w-6xl w-full px-4 sm:px-6">
          <motion.div
            style={{ y: heroCopyY, opacity: heroCopyOpacity }}
            className="max-w-lg md:max-w-xl space-y-4 will-change-transform"
          >
            <p className="text-xs font-medium text-blue-400">
              Suites & Engineering
            </p>

            <h1 className="text-3xl sm:text-5xl lg:text-[3.25rem] font-semibold text-white display-tracking leading-[1.15]">
              Launch digital platforms in days.
            </h1>

            <p className="text-sm sm:text-base text-slate-300 max-w-md leading-relaxed">
              White-label Food, Taxi, Commerce & custom AI systems.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <MagneticButton
                onClick={() => scrollTo("#suites")}
                variant="white"
                size="md"
              >
                <span>Explore Suites</span>
                <ArrowUpRight className="h-4 w-4" />
              </MagneticButton>

              <MagneticButton
                onClick={() => scrollTo("#estimator")}
                variant="spatial"
                size="md"
              >
                <span>Estimate Build</span>
              </MagneticButton>
            </div>
          </motion.div>

          {/* Mobile (< md): Clean Framed Rive Laptop Below Text */}
          <div
            aria-hidden="true"
            className="md:hidden relative mt-6 h-[240px] w-full overflow-hidden rounded-3xl border border-white/10 bg-[#050816]"
          >
            <div className="absolute inset-0 scale-[1.28] translate-x-[12%] translate-y-[4%]">
              <RiveScene
                src="/rive/websites-switch.riv"
                artboard="Websites Switch "
                stateMachine="State Machine 1"
                numberInputs={riveNumberInputs}
                hideNodes={HIDDEN_RIVE_NODES}
                fit="contain"
                alignment="right"
              />
            </div>
            <div
              className="absolute inset-x-0 top-0 h-14"
              style={{
                background:
                  "linear-gradient(180deg, #050816 0%, #050816 42%, rgba(5,8,22,0) 100%)",
              }}
            />
            <div
              className="absolute inset-y-0 left-0 w-24"
              style={{
                background:
                  "linear-gradient(90deg, #050816 0%, #050816 45%, rgba(5,8,22,0) 100%)",
              }}
            />
            <div
              className="absolute inset-y-0 right-0 w-6"
              style={{
                background:
                  "linear-gradient(270deg, #050816 0%, rgba(5,8,22,0) 100%)",
              }}
            />
          </div>
        </div>
      </section>

      {/* SECTION 2: Visual Proof Metrics + Hover.dev Velocity Text (No Capsule Pill Row) */}
      <section className="relative z-10 py-8 md:min-h-[78svh] md:py-16 flex flex-col justify-between">
        <div className="mx-auto max-w-6xl w-full px-4 sm:px-6">
          <div className="max-w-2xl lg:max-w-3xl space-y-5">
            <div className="max-w-lg space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-xs font-medium text-blue-400">
                  Built for speed
                </p>
                <FlashStateTrack
                  states={["intro", "idle", "live"]}
                  activeState={siteIndex > 1 ? 2 : 1}
                  theme="dark"
                />
              </div>
              <h2 className="text-2xl sm:text-4xl font-semibold text-white display-tracking leading-[1.18]">
                Ready to brand & ship.
              </h2>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4">
              <div className="rounded-3xl spatial-frame p-4 sm:p-5 flex flex-col justify-between gap-3">
                <span className="text-xs text-slate-400">Suites</span>
                <p className="text-2xl sm:text-3xl font-semibold text-white">
                  <AnimatedCounter value={8} suffix="+" />
                </p>
                <span className="text-[11px] font-medium text-emerald-400">
                  Web · iOS · Android
                </span>
              </div>

              <div className="rounded-3xl spatial-frame p-4 sm:p-5 flex flex-col justify-between gap-3">
                <span className="text-xs text-slate-400">Cloud SLA</span>
                <p className="text-2xl sm:text-3xl font-semibold text-white">
                  <AnimatedCounter value={99.9} decimals={1} suffix="%" />
                </p>
                <div className="h-1.5 w-full rounded-full bg-white/10 overflow-hidden">
                  <div className="h-full w-[94%] rounded-full bg-gradient-to-r from-emerald-400 to-blue-500" />
                </div>
              </div>

              <div className="col-span-2 sm:col-span-1 rounded-3xl spatial-frame p-4 sm:p-5 flex items-center justify-between gap-3">
                <div>
                  <span className="text-[11px] font-medium text-amber-300">
                    Go-Live
                  </span>
                  <p className="mt-1 text-2xl font-semibold text-white">
                    5–14d
                  </p>
                </div>
                <TechnoObjectReveal className="h-14 w-14 shrink-0 flex items-center justify-center rounded-2xl bg-white/[0.06] p-1">
                  <Image
                    src="/illustrations/food-delivery.png"
                    alt="Rapid app delivery"
                    width={56}
                    height={56}
                    sizes="56px"
                    className="h-full w-full object-contain"
                  />
                </TechnoObjectReveal>
              </div>
            </div>
          </div>
        </div>

        {/* Clean Scroll-Reactive Velocity Typography (replaces capsule pill line) */}
        <div className="mt-8 md:mt-10 border-t border-white/10 pt-2">
          <VelocityText
            text="White-label suites · Custom Web & Mobile · AI & Cloud systems · Ship in days ·"
            theme="dark"
          />
        </div>
      </section>

      <div
        aria-hidden="true"
        className="relative z-10 h-7 w-full rounded-t-[32px] bg-[#FAF5E6]"
      />
    </div>
  );
}
