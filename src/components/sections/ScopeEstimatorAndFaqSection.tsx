"use client";

import React, { useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Check, ChevronDown } from "lucide-react";
import { FAQ_ITEMS } from "@/data/faq";
import { TextReveal } from "@/components/ui/TextReveal";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { ScrollSection } from "@/components/motion/ScrollSection";
import { MobileEcosystemIllustration } from "@/components/illustrations/StudioIllustrations";
import { FlashStateTrack } from "@/components/motion/FlashStateTrack";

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
      className="relative bg-[#faf8f4] text-[#131418] py-14 sm:py-20 border-t border-black/[0.06]"
    >
      <ScrollSection className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Sleek Scope Estimator */}
          <div
            data-animate-item
            className="lg:col-span-6 clean-skeuo-card rounded-3xl p-6 sm:p-7"
          >
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-xs font-medium text-blue-600">
                  Scope Estimator
                </p>
                <h2 className="mt-1 text-2xl font-semibold text-[#131418] display-tracking">
                  Configure your launch stack.
                </h2>
              </div>
              <div className="h-16 w-16 shrink-0 rounded-2xl bg-[#f5efe6] flex items-center justify-center p-1.5">
                <MobileEcosystemIllustration className="h-12 w-12" />
              </div>
            </div>

            <div className="mt-5 space-y-5">
              <div>
                <p className="text-xs font-medium text-[#5c5852] mb-2">
                  1. Foundation
                </p>
                <div className="grid grid-cols-3 gap-2">
                  {BASE_MODELS.map((m) => {
                    const active = baseModel === m.id;
                    return (
                      <button
                        key={m.id}
                        type="button"
                        onClick={() => setBaseModel(m.id)}
                        className={`rounded-2xl px-3 py-2.5 text-left transition-all cursor-pointer ${
                          active
                            ? "bg-[#131418] text-white"
                            : "clean-btn-light text-[#131418]"
                        }`}
                      >
                        <p className="text-xs font-medium">{m.label}</p>
                        <p
                          className={`text-[10px] ${
                            active ? "text-slate-300" : "text-[#5c5852]"
                          }`}
                        >
                          {m.tier}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <p className="text-xs font-medium text-[#5c5852] mb-2">
                  2. Target Surfaces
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
              className="mt-6 rounded-2xl bg-[#0e1118] text-white p-5 space-y-4 border border-white/10"
            >
              <div className="flex items-center justify-between gap-2 pb-3 border-b border-white/10">
                <span className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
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

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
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

          {/* Clean Hairline FAQ */}
          <div data-animate-item className="lg:col-span-6">
            <p className="text-xs font-medium text-blue-600">Asked Often</p>
            <TextReveal
              as="h2"
              text="Common questions."
              className="mt-1.5 text-2xl sm:text-3xl font-semibold text-[#131418] display-tracking"
            />

            <div className="mt-6 divide-y divide-black/[0.08] border-y border-black/[0.08]">
              {FAQ_ITEMS.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={item.question}>
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                      aria-expanded={isOpen}
                      className="w-full py-4 flex items-center justify-between gap-4 text-left cursor-pointer"
                    >
                      <span className="text-sm font-medium text-[#131418]">
                        {item.question}
                      </span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-[#5c5852] transition-transform duration-300 ${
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
                          <p className="pb-4 text-xs sm:text-sm text-[#5c5852] leading-relaxed">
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
      </ScrollSection>
    </section>
  );
}
