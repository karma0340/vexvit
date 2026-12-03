"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Check } from "lucide-react";
import { AuroraBeamsBg } from "@/components/backgrounds/AuroraBeamsBg";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";

gsap.registerPlugin(ScrollTrigger);

const SHOWCASE_MODES = [
  {
    id: "all-in-one",
    label: "Super App",
    headline: "Unified multi-service wallet & dispatch",
    statA: { k: "Go-Live", v: "10–14 Days" },
    statB: { k: "Surfaces", v: "iOS · Android · Web" },
    highlights: [
      "Food, Ride, Quick Commerce, Services & Stays in one app",
      "Shared customer wallet, loyalty & city geofencing",
    ],
    image: "/illustrations/glass-rocket.png",
  },
  {
    id: "food",
    label: "Food",
    headline: "Multi-restaurant ordering & kitchen KDS",
    statA: { k: "Go-Live", v: "5–7 Days" },
    statB: { k: "Dispatch", v: "Auto-Batched" },
    highlights: [
      "Merchant prep queues & thermal KOT receipts",
      "Live courier GPS route with step-by-step ETA",
    ],
    image: "/illustrations/food-delivery.png",
  },
  {
    id: "taxi",
    label: "Taxi",
    headline: "Ride-hailing, fleet & dynamic surge zones",
    statA: { k: "Go-Live", v: "7–10 Days" },
    statB: { k: "Match Speed", v: "1.4s" },
    highlights: [
      "Cab, bike, rental & airport flat-rate corridors",
      "OTP trip verification, SOS & daily driver payouts",
    ],
    image: "/illustrations/taxi-route.png",
  },
  {
    id: "quick-commerce",
    label: "Commerce",
    headline: "10-minute dark-store bin picking & delivery",
    statA: { k: "Go-Live", v: "7–10 Days" },
    statB: { k: "Fill Rate", v: "99.1%" },
    highlights: [
      "Barcode aisle picking & instant substitute approval",
      "Real-time SKU stock sync across dark stores",
    ],
    image: "/illustrations/quick-groceries.png",
  },
] as const;

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const showcaseRef = useRef<HTMLDivElement>(null);
  const { scrollTo } = useSmoothScroll();
  const [activeId, setActiveId] = useState<string>("all-in-one");

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced || !sectionRef.current || !showcaseRef.current) return;

    const ctx = gsap.context(() => {
      gsap.to(showcaseRef.current, {
        y: 28,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const current =
    SHOWCASE_MODES.find((m) => m.id === activeId) ?? SHOWCASE_MODES[0];

  return (
    <section
      ref={sectionRef}
      className="relative bg-[#0b0e14] text-white pt-26 pb-10 sm:pt-32 sm:pb-12 overflow-hidden"
    >
      <AuroraBeamsBg />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Editorial Column (clean typography, zero eyebrow pill clutter) */}
          <div className="lg:col-span-6 space-y-5">
            <p className="text-xs sm:text-sm font-medium text-blue-400">
              White-label platforms & custom engineering
            </p>

            <h1 className="text-4xl sm:text-5xl lg:text-[3.4rem] font-semibold text-white display-tracking leading-[1.06]">
              Launch digital platforms in days, not months.
            </h1>

            <p className="text-sm sm:text-base text-slate-300/90 max-w-lg leading-relaxed">
              Deploy branded Food, Taxi, Quick Commerce, Pharmacy, Services,
              Hotels, and Super Apps—or partner with our in-house pod for bespoke
              Web, Mobile, Cloud, and AI systems.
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

          {/* Right Authentic Interactive Product Showcase */}
          <div ref={showcaseRef} className="lg:col-span-6">
            <div className="rounded-[26px] spatial-frame p-5 sm:p-6">
              {/* Clean Showcase Tabs */}
              <div className="grid grid-cols-4 gap-1 rounded-xl bg-black/30 p-1">
                {SHOWCASE_MODES.map((mode) => {
                  const active = mode.id === activeId;
                  return (
                    <button
                      key={mode.id}
                      type="button"
                      onClick={() => setActiveId(mode.id)}
                      className={`relative rounded-lg py-2 text-xs font-medium transition-colors cursor-pointer ${
                        active
                          ? "text-white"
                          : "text-slate-400 hover:text-slate-200"
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="hero-showcase-tab"
                          className="absolute inset-0 rounded-lg bg-blue-600"
                          transition={{
                            type: "spring",
                            stiffness: 380,
                            damping: 30,
                          }}
                        />
                      )}
                      <span className="relative z-10">{mode.label}</span>
                    </button>
                  );
                })}
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={current.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.22 }}
                  className="mt-5 grid grid-cols-1 sm:grid-cols-12 gap-5 items-center"
                >
                  <div className="sm:col-span-7 space-y-4">
                    <h2 className="text-lg sm:text-xl font-semibold text-white leading-snug">
                      {current.headline}
                    </h2>

                    <div className="grid grid-cols-2 gap-2.5">
                      <div className="rounded-xl bg-white/[0.04] p-3">
                        <p className="text-[11px] text-slate-400">
                          {current.statA.k}
                        </p>
                        <p className="mt-0.5 text-sm font-semibold text-white">
                          {current.statA.v}
                        </p>
                      </div>
                      <div className="rounded-xl bg-white/[0.04] p-3">
                        <p className="text-[11px] text-slate-400">
                          {current.statB.k}
                        </p>
                        <p className="mt-0.5 text-sm font-semibold text-emerald-400">
                          {current.statB.v}
                        </p>
                      </div>
                    </div>

                    <ul className="space-y-2">
                      {current.highlights.map((h) => (
                        <li
                          key={h}
                          className="flex items-start gap-2 text-xs text-slate-300"
                        >
                          <Check className="h-3.5 w-3.5 text-emerald-400 shrink-0 mt-0.5" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>

                    <Link
                      href={`/products/${current.id}`}
                      className="inline-flex items-center gap-1 text-xs font-medium text-blue-400 hover:text-blue-300"
                    >
                      <span>View {current.label} architecture</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>

                  <div className="sm:col-span-5 flex items-center justify-center rounded-2xl bg-white/[0.03] p-4 min-h-[180px]">
                    <Image
                      src={current.image}
                      alt={current.label}
                      width={160}
                      height={160}
                      priority
                      sizes="160px"
                      className="h-36 w-36 object-contain"
                    />
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>

      {/* Smooth curved transition into Warm Sand body */}
      <div
        aria-hidden="true"
        className="relative z-10 mt-10 h-6 w-full rounded-t-[32px] bg-[#f5efe6]"
      />
    </section>
  );
}
