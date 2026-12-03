"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { VelocityMarquee } from "@/components/ui/VelocityMarquee";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";
import { RiveScene } from "@/components/rive/RiveScene";
import { TechnoObjectReveal } from "@/components/motion/TechnoObjectReveal";
import { FlashStateTrack } from "@/components/motion/FlashStateTrack";

gsap.registerPlugin(ScrollTrigger);

const HIDDEN_RIVE_NODES = [
  "about",
  "contacts",
  "pricing",
  "partners",
  "sign in",
];

const STACK_ROW_A = [
  "Food Delivery",
  "Ride & Taxi",
  "Quick Commerce",
  "Rx Pharmacy",
  "Home Services",
  "Hotel Stays",
  "All-in-One Super App",
  "Custom AI Copilots",
];

const STACK_ROW_B = [
  "Next.js App Router",
  "Flutter iOS & Android",
  "React Native",
  "Node.js & PostgreSQL",
  "AWS DevOps",
  "Smart Contracts",
  "Technical SEO",
  "24/7 Care Pod",
];

export function HeroLaptopBand() {
  const bandRef = useRef<HTMLDivElement>(null);
  const bgScaleRef = useRef<HTMLDivElement>(null);
  const { scrollTo } = useSmoothScroll();
  const [siteIndex, setSiteIndex] = useState<number>(1);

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

      if (bgScaleRef.current) {
        gsap.fromTo(
          bgScaleRef.current,
          { scale: 1 },
          {
            scale: 1.07,
            ease: "none",
            scrollTrigger: {
              trigger: bandRef.current,
              start: "top top",
              end: "bottom top",
              scrub: true,
            },
          }
        );
      }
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
      className="relative min-h-[170svh] bg-[#050816] text-white overflow-x-clip"
    >
      {/* Full-Width Sticky Isometric Laptop Video-Like Background across both sections */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
      >
        <div className="sticky top-0 h-[100svh] w-full overflow-hidden">
          <div
            ref={bgScaleRef}
            className="absolute inset-0 will-change-transform"
          >
            {/* Shift right slightly on desktop so the coffee cup + laptop sit cleanly right of the copy and the right card border moves off-edge */}
            <div className="absolute inset-0 lg:translate-x-[7.5%]">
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
          </div>

          {/* Solid-to-transparent left scrim stops cleanly right before the coffee cup so both cup & laptop shine clearly */}
          <div
            className="hidden lg:block absolute inset-0"
            style={{
              background:
                "linear-gradient(90deg, #050816 0%, #050816 46%, rgba(5,8,22,0.97) 51%, rgba(5,8,22,0.18) 56%, rgba(5,8,22,0) 60%)",
            }}
          />

          {/* Mobile/Tablet readable vertical + left scrim */}
          <div
            className="lg:hidden absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(5,8,22,0.92) 0%, rgba(5,8,22,0.72) 52%, rgba(5,8,22,0.88) 100%)",
            }}
          />

          {/* Right edge fade hides the card's vertical cyan/white border line */}
          <div
            className="hidden lg:block absolute inset-y-0 right-0 w-28"
            style={{
              background:
                "linear-gradient(270deg, #050816 0%, #050816 28%, rgba(5,8,22,0.82) 54%, rgba(5,8,22,0) 100%)",
            }}
          />

          {/* Top scrim completely masks baked-in Rive nav links (Pricing, Partners, Sign In) under Vexvit navbar */}
          <div
            className="absolute inset-x-0 top-0 h-40"
            style={{
              background:
                "linear-gradient(180deg, #050816 0%, #050816 52%, rgba(5,8,22,0.94) 70%, rgba(5,8,22,0) 100%)",
            }}
          />
          <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#050816] to-transparent" />
        </div>
      </div>

      {/* SECTION 1: Hero (~92svh) */}
      <section className="relative z-10 min-h-[92svh] pt-28 pb-12 sm:pt-32 sm:pb-16 flex items-center">
        <div className="mx-auto max-w-6xl w-full px-4 sm:px-6">
          <div className="max-w-xl space-y-5">
            <p className="text-xs sm:text-sm font-medium text-blue-400">
              White-label suites & custom engineering
            </p>

            <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-semibold text-white display-tracking leading-[1.06]">
              Launch digital platforms in days, not months.
            </h1>

            <p className="text-sm sm:text-base text-slate-300 max-w-lg leading-relaxed">
              Deploy branded Food, Taxi, Quick Commerce, Pharmacy, Services,
              Hotels & Super Apps—or build custom Web, Mobile, Cloud, and AI
              systems with our in-house team.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <MagneticButton
                onClick={() => scrollTo("#suites")}
                variant="white"
                size="lg"
              >
                <span>Explore 8 Suites</span>
                <ArrowUpRight className="h-4 w-4" />
              </MagneticButton>

              <MagneticButton
                onClick={() => scrollTo("#estimator")}
                variant="spatial"
                size="lg"
              >
                <span>Estimate Build</span>
              </MagneticButton>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: Proof & Velocity Marquee (~78svh -> total ~170svh across both sections) */}
      <section className="relative z-10 min-h-[78svh] py-12 sm:py-16 flex flex-col justify-between">
        <div className="mx-auto max-w-6xl w-full px-4 sm:px-6">
          {/* Keep cards focused on left/two-thirds so the isometric laptop remains prominent on the right */}
          <div className="max-w-3xl space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
              <div>
                <p className="text-xs font-medium text-blue-400">
                  Built for speed & reliability
                </p>
                <h2 className="mt-1.5 text-2xl sm:text-4xl font-semibold text-white display-tracking">
                  Production ecosystems ready to brand.
                </h2>
              </div>
              <FlashStateTrack
                states={["intro", "idle", "live"]}
                activeState={siteIndex > 1 ? 2 : 1}
                theme="dark"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="rounded-3xl spatial-frame p-5 flex flex-col justify-between gap-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-slate-400">Ready Suites</span>
                  <span className="text-[11px] font-medium text-emerald-400">
                    Live
                  </span>
                </div>
                <div>
                  <p className="text-3xl font-semibold text-white">
                    <AnimatedCounter value={8} suffix="+ Suites" />
                  </p>
                  <p className="mt-1 text-xs text-slate-400">
                    Customer, Partner & Admin
                  </p>
                </div>
              </div>

              <div className="rounded-3xl spatial-frame p-5 flex flex-col justify-between gap-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-slate-400">Cloud SLA</span>
                  <span className="text-[11px] font-medium text-blue-400">
                    AWS + Edge
                  </span>
                </div>
                <div>
                  <p className="text-3xl font-semibold text-white">
                    <AnimatedCounter value={99.9} decimals={1} suffix="%" />
                  </p>
                  <div className="mt-2.5 h-1.5 w-full rounded-full bg-white/10 overflow-hidden">
                    <div className="h-full w-[94%] rounded-full bg-gradient-to-r from-emerald-400 to-blue-500" />
                  </div>
                </div>
              </div>

              <div className="rounded-3xl spatial-frame p-5 flex items-center justify-between gap-3">
                <div>
                  <span className="text-[11px] font-medium text-amber-300">
                    Go-Live
                  </span>
                  <p className="mt-2 text-2xl font-semibold text-white">
                    5–14 Days
                  </p>
                  <p className="mt-0.5 text-xs text-slate-400">Store ready</p>
                </div>
                <TechnoObjectReveal className="h-16 w-16 shrink-0 flex items-center justify-center rounded-2xl bg-white/[0.06] p-1">
                  <Image
                    src="/illustrations/food-delivery.png"
                    alt="Rapid app delivery ecosystem"
                    width={64}
                    height={64}
                    sizes="64px"
                    className="h-full w-full object-contain"
                  />
                </TechnoObjectReveal>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width Dual Marquee Strip */}
        <div className="mt-10 space-y-2.5">
          <VelocityMarquee items={STACK_ROW_A} speed={32} theme="spatial" />
          <VelocityMarquee
            items={STACK_ROW_B}
            speed={26}
            reverse
            theme="spatial"
          />
        </div>
      </section>

      {/* Smooth curved transition into Warm Sand Suites section */}
      <div
        aria-hidden="true"
        className="relative z-10 h-7 w-full rounded-t-[32px] bg-[#f5efe6]"
      />
    </div>
  );
}
