"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AnimatePresence, motion } from "motion/react";
import { Check, LayoutDashboard, LucideIcon, Smartphone, Store } from "lucide-react";
import { TextReveal } from "@/components/ui/TextReveal";
import { RiveScene } from "@/components/rive/RiveScene";
import { TechnoObjectReveal } from "@/components/motion/TechnoObjectReveal";
import { InteractiveGridBg } from "@/components/backgrounds/InteractiveGridBg";
import { FlashStateTrack } from "@/components/motion/FlashStateTrack";

gsap.registerPlugin(ScrollTrigger);

interface WalkthroughStage {
  index: string;
  role: string;
  icon: LucideIcon;
  title: string;
  summary: string;
  illustration?: string;
  useRiveRocket?: boolean;
  metrics: { label: string; value: string }[];
  points: string[];
}

const STAGES: WalkthroughStage[] = [
  {
    index: "01",
    role: "Customer App",
    icon: Smartphone,
    title: "2-tap ordering, wallet & live GPS tracking",
    summary:
      "Fast iOS & Android apps branded with your identity, local payment gateways, and push updates.",
    illustration: "/illustrations/food-delivery.png",
    metrics: [
      { label: "Checkout", value: "2 Taps" },
      { label: "Live Map", value: "Sub-second" },
    ],
    points: [
      "Unified login, digital wallet & promo coupons",
      "Real-time tracking from prep to doorstep",
    ],
  },
  {
    index: "02",
    role: "Partner & Driver",
    icon: Store,
    title: "Merchant KDS, barcode picking & route dispatch",
    summary:
      "Turn restaurants, dark stores, technicians, and fleets into a synchronized network.",
    illustration: "/illustrations/taxi-route.png",
    metrics: [
      { label: "Match Speed", value: "1.4 sec" },
      { label: "Accuracy", value: "99.1%" },
    ],
    points: [
      "Auto-routed jobs, surge heatmaps & OTP handover",
      "Automated daily ledger & bank payout requests",
    ],
  },
  {
    index: "03",
    role: "Admin Command",
    icon: LayoutDashboard,
    title: "City polygons, commissions & live SLA telemetry",
    summary:
      "Manage pricing rules, tax invoices, fleet heatmaps, and campaigns from one console.",
    useRiveRocket: true,
    metrics: [
      { label: "Geofencing", value: "Polygon" },
      { label: "Settlements", value: "Automated" },
    ],
    points: [
      "Custom commission tiers & surge fees by city zone",
      "Live anomaly alerts & exportable GST reports",
    ],
  },
];

export function EcosystemWalkthroughSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const triggerRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [activeStage, setActiveStage] = useState(0);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced || !sectionRef.current) return;

    const mm = gsap.matchMedia();

    mm.add("(min-width: 1024px)", () => {
      triggerRefs.current.forEach((el, index) => {
        if (!el) return;
        ScrollTrigger.create({
          trigger: el,
          start: "top center",
          end: "bottom center",
          onEnter: () => setActiveStage(index),
          onEnterBack: () => setActiveStage(index),
        });
      });
    });

    return () => mm.revert();
  }, []);

  const current = STAGES[activeStage] ?? STAGES[0];
  const ActiveIcon = current.icon;

  return (
    <section
      id="walkthrough"
      ref={sectionRef}
      className="relative bg-[#0b0e14] text-white pt-24 pb-16 sm:pt-28 sm:pb-24 overflow-x-clip"
    >
      <InteractiveGridBg variant="dark" />
      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-xl">
          <p className="text-xs font-medium text-blue-400">
            Connected Architecture
          </p>
          <TextReveal
            as="h2"
            text="Three surfaces moving in sync."
            className="mt-1.5 text-2xl sm:text-4xl font-semibold text-white display-tracking leading-[1.1]"
          />
        </div>

        {/* Tablet/Mobile Tabs */}
        <div className="mt-6 flex lg:hidden gap-2 overflow-x-auto no-scrollbar pb-1">
          {STAGES.map((stage, idx) => (
            <button
              key={stage.index}
              type="button"
              onClick={() => setActiveStage(idx)}
              className={`shrink-0 rounded-full px-4 py-2 text-xs font-medium transition-colors cursor-pointer ${
                activeStage === idx
                  ? "bg-white text-[#0e1118]"
                  : "spatial-pill text-slate-300"
              }`}
            >
              {stage.index} · {stage.role}
            </button>
          ))}
        </div>

        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start">
          {/* Narrative Steps */}
          <div className="hidden lg:block lg:col-span-5 space-y-3">
            {STAGES.map((stage, idx) => {
              const isActive = idx === activeStage;
              return (
                <div
                  key={stage.index}
                  ref={(el) => {
                    triggerRefs.current[idx] = el;
                  }}
                  onClick={() => setActiveStage(idx)}
                  className={`min-h-[132px] flex flex-col justify-center rounded-3xl p-5 transition-all duration-300 cursor-pointer ${
                    isActive
                      ? "spatial-frame"
                      : "bg-white/[0.02] opacity-55 hover:opacity-85"
                  }`}
                >
                  <span className="text-xs font-mono text-blue-400">
                    {stage.index} / {stage.role}
                  </span>
                  <h3 className="mt-2 text-lg font-semibold text-white">
                    {stage.title}
                  </h3>
                  <p className="mt-1.5 text-xs text-slate-300 leading-relaxed">
                    {stage.summary}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Pinned Spatial Stage with Live Illustrations / Rive */}
          <div className="lg:col-span-7 lg:sticky lg:top-28">
            <div className="rounded-[26px] spatial-frame p-6 sm:p-8">
              <div className="flex items-center justify-between gap-3 pb-4 border-b border-white/10">
                <div className="flex items-center gap-3">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-600/20 text-blue-400">
                    <ActiveIcon className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-[11px] text-slate-400">
                      Layer {current.index} of 03
                    </p>
                    <p className="text-sm font-semibold text-white">
                      {current.role}
                    </p>
                  </div>
                </div>
                <FlashStateTrack
                  states={["customer", "fleet", "admin"]}
                  activeState={activeStage as 0 | 1 | 2}
                  theme="dark"
                  onSelectState={(idx) => setActiveStage(idx)}
                />
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={current.index}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.22 }}
                  className="mt-5 grid grid-cols-1 sm:grid-cols-12 gap-5 items-center"
                >
                  <div className="sm:col-span-7 space-y-4">
                    <div className="grid grid-cols-2 gap-3">
                      {current.metrics.map((metric) => (
                        <div
                          key={metric.label}
                          className="rounded-2xl spatial-card p-3.5"
                        >
                          <p className="text-[11px] text-slate-400">
                            {metric.label}
                          </p>
                          <p className="mt-1 text-xl font-semibold text-white">
                            {metric.value}
                          </p>
                        </div>
                      ))}
                    </div>

                    <div className="lg:hidden">
                      <h3 className="text-lg font-semibold text-white">
                        {current.title}
                      </h3>
                      <p className="mt-1 text-xs text-slate-300">
                        {current.summary}
                      </p>
                    </div>

                    <ul className="space-y-2">
                      {current.points.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 text-xs sm:text-sm text-slate-200"
                        >
                          <Check className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Visual Stage */}
                  <TechnoObjectReveal className="sm:col-span-5 flex items-center justify-center rounded-2xl spatial-card p-4 h-48">
                    {current.useRiveRocket ? (
                      <RiveScene
                        src="/rive/rocket-demo.riv"
                        artboard="New Artboard"
                        animations="Animation 1"
                        fit="contain"
                      />
                    ) : current.illustration ? (
                      <Image
                        src={current.illustration}
                        alt={current.role}
                        width={160}
                        height={160}
                        sizes="160px"
                        className="h-36 w-36 object-contain animate-bob"
                      />
                    ) : null}
                  </TechnoObjectReveal>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
