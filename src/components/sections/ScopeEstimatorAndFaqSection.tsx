"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Check, ChevronDown } from "lucide-react";
import { FAQ_ITEMS } from "@/data/faq";
import { TextReveal } from "@/components/ui/TextReveal";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { MobileEcosystemIllustration } from "@/components/illustrations/StudioIllustrations";
import { FlashStateTrack } from "@/components/motion/FlashStateTrack";
import { SmoothScrollReveal } from "@/components/motion/SmoothScrollReveal";

gsap.registerPlugin(ScrollTrigger);

const BASE_MODELS = [
  { id: "suite", label: "White-Label Suite", days: 7, tier: "Rapid Launch" },
  { id: "hybrid", label: "Suite + Custom", days: 14, tier: "Growth Custom" },
  { id: "bespoke", label: "Custom Build", days: 28, tier: "Full Studio" },
] as const;

const SURFACES = [
  { id: "ios", label: "iOS App", days: 2 },
  { id: "android", label: "Android App", days: 2 },
  { id: "web", label: "Web Store", days: 3 },
  { id: "admin", label: "Admin Console", days: 0 },
] as const;

const ADDONS = [
  { id: "ai", label: "AI Copilot", days: 5 },
  { id: "payments", label: "Payments & KYC", days: 2 },
  { id: "cloud", label: "AWS Auto-Scale", days: 2 },
] as const;

export function ScopeEstimatorAndFaqSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const leftColRef = useRef<HTMLDivElement>(null);
  const rightColRef = useRef<HTMLDivElement>(null);

  const [baseModel, setBaseModel] = useState<"suite" | "hybrid" | "bespoke">(
    "suite"
  );
  const [selectedSurfaces, setSelectedSurfaces] = useState<string[]>([
    "ios",
    "android",
    "admin",
  ]);
  const [selectedAddons, setSelectedAddons] = useState<string[]>(["payments"]);
  const [openFaq, setOpenFaq] = useState<number>(0);

  // Distinct Mechanic #7: Opposite Lateral Split Slide-In (L <- -> R)
  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      if (leftColRef.current) {
        gsap.from(leftColRef.current, {
          x: -24,
          opacity: 0.2,
          duration: 0.6,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 82%",
            once: true,
          },
        });
      }
      if (rightColRef.current) {
        gsap.from(rightColRef.current, {
          x: 24,
          opacity: 0.2,
          duration: 0.6,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 82%",
            once: true,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const toggleItem = (
    id: string,
    list: string[],
    setter: React.Dispatch<React.SetStateAction<string[]>>
  ) => {
    setter(
      list.includes(id)
        ? list.length > 1
          ? list.filter((i) => i !== id)
          : list
        : [...list, id]
    );
  };

  const estimate = useMemo(() => {
    const modelObj =
      BASE_MODELS.find((m) => m.id === baseModel) ?? BASE_MODELS[0];
    const surfaceDays = SURFACES.filter((s) =>
      selectedSurfaces.includes(s.id)
    ).reduce((acc, s) => acc + s.days, 0);
    const addonDays = ADDONS.filter((a) =>
      selectedAddons.includes(a.id)
    ).reduce((acc, a) => acc + a.days, 0);
    const totalDays = modelObj.days + surfaceDays + addonDays;
    return {
      tier: modelObj.tier,
      minDays: Math.max(5, totalDays - 2),
      maxDays: totalDays + 3,
      query: `model=${baseModel}&surfaces=${selectedSurfaces.join(",")}&addons=${selectedAddons.join(",")}`,
    };
  }, [baseModel, selectedSurfaces, selectedAddons]);

  return (
    <section
      id="estimator"
      ref={sectionRef}
      className="relative bg-[#FAF5E6] text-[#1F241B] py-14 sm:py-20 border-t border-black/[0.06] overflow-x-clip"
    >
      <SmoothScrollReveal className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          {/* Sleek Scope Estimator with BorderBeam Output */}
          <div
            ref={leftColRef}
            className="md:col-span-6 clean-skeuo-card rounded-3xl p-5 sm:p-7"
          >
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-xs font-medium text-blue-600">
                  Scope Estimator
                </p>
                <h2 className="mt-1 text-2xl font-semibold text-[#1F241B] display-tracking">
                  Configure your stack.
                </h2>
              </div>
              <div className="h-14 w-14 shrink-0 rounded-2xl bg-[#FAF5E6] flex items-center justify-center p-1.5">
                <MobileEcosystemIllustration className="h-10 w-10" />
              </div>
            </div>

            <div className="mt-5 space-y-5">
              <div>
                <p className="text-xs font-medium text-[#5c5852] mb-2">
                  1. Foundation
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  {BASE_MODELS.map((m) => {
                    const active = baseModel === m.id;
                    return (
                      <button
                        key={m.id}
                        type="button"
                        onClick={() => setBaseModel(m.id)}
                        className={`rounded-2xl px-3 py-2.5 text-left transition-all cursor-pointer ${
                          active
                            ? "clean-btn-ink text-white"
                            : "clean-btn-light text-[#5c5852]"
                        }`}
                      >
                        <p className="text-xs font-semibold">{m.label}</p>
                        <p className="text-[11px] opacity-75">~{m.days}d base</p>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <p className="text-xs font-medium text-[#5c5852] mb-2">
                  2. Surfaces
                </p>
                <div className="flex flex-wrap gap-2">
                  {SURFACES.map((s) => {
                    const active = selectedSurfaces.includes(s.id);
                    return (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() =>
                          toggleItem(
                            s.id,
                            selectedSurfaces,
                            setSelectedSurfaces
                          )
                        }
                        className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium cursor-pointer ${
                          active
                            ? "bg-[#131418] text-white"
                            : "clean-btn-light text-[#5c5852]"
                        }`}
                      >
                        {active && <Check className="h-3 w-3 text-emerald-400" />}
                        <span>{s.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <p className="text-xs font-medium text-[#5c5852] mb-2">
                  3. Modules
                </p>
                <div className="flex flex-wrap gap-2">
                  {ADDONS.map((a) => {
                    const active = selectedAddons.includes(a.id);
                    return (
                      <button
                        key={a.id}
                        type="button"
                        onClick={() =>
                          toggleItem(a.id, selectedAddons, setSelectedAddons)
                        }
                        className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium cursor-pointer ${
                          active
                            ? "bg-blue-600 text-white"
                            : "clean-btn-light text-[#5c5852]"
                        }`}
                      >
                        {active && <Check className="h-3 w-3" />}
                        <span>{a.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div
              data-rive-interactive="true"
              className="relative mt-6 rounded-2xl bg-[#0e1118] text-white p-5 space-y-4 overflow-hidden border border-white/10"
            >

              <div className="relative z-10 flex items-center justify-between gap-2 pb-3 border-b border-white/10">
                <span className="text-[11px] font-medium text-slate-400">
                  Build State
                </span>
                <FlashStateTrack
                  states={["stack", "surfaces", "launch"]}
                  activeState={
                    selectedAddons.length > 0
                      ? 2
                      : selectedSurfaces.length > 0
                        ? 1
                        : 0
                  }
                  theme="dark"
                />
              </div>

              <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <p className="text-xs text-slate-400">Estimated Go-Live</p>
                  <p className="mt-0.5 text-2xl font-semibold tabular-nums">
                    {estimate.minDays}–{estimate.maxDays} Days
                  </p>
                  <p className="text-xs text-emerald-400">{estimate.tier}</p>
                </div>
                <MagneticButton
                  href={`/contact?${estimate.query}`}
                  variant="white"
                  size="md"
                >
                  <span>Book Demo</span>
                  <ArrowUpRight className="h-4 w-4" />
                </MagneticButton>
              </div>
            </div>
          </div>

          {/* Focused 4-Question FAQ */}
          <div ref={rightColRef} className="md:col-span-6">
            <p className="text-xs font-medium text-blue-600">FAQ</p>
            <TextReveal
              as="h2"
              text="Common questions."
              className="mt-1.5 text-2xl sm:text-3xl font-semibold text-[#1F241B] display-tracking leading-[1.18]"
            />

            <div className="mt-6 divide-y divide-black/[0.08] border-y border-black/[0.08]">
              {FAQ_ITEMS.slice(0, 4).map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={item.question}>
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                      aria-expanded={isOpen}
                      className="w-full py-4 flex items-center justify-between gap-4 text-left cursor-pointer"
                    >
                      <span className="text-sm font-medium text-[#1F241B]">
                        {item.question}
                      </span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-[#53584D] transition-transform duration-300 ${
                          isOpen ? "rotate-180 text-blue-600" : ""
                        }`}
                      />
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.22 }}
                          className="overflow-hidden"
                        >
                          <p className="pb-4 text-xs sm:text-sm text-[#53584D] leading-relaxed">
                            {item.answer}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </SmoothScrollReveal>
    </section>
  );
}
