"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Check, Plus } from "lucide-react";
import { ENGINEERING_SERVICES } from "@/data/services";
import { TextReveal } from "@/components/ui/TextReveal";
import { ScrollSection } from "@/components/motion/ScrollSection";
import { InteractiveGridBg } from "@/components/backgrounds/InteractiveGridBg";
import { FlashStateTrack } from "@/components/motion/FlashStateTrack";
import {
  SERVICE_ILLUSTRATIONS,
  WebPlatformIllustration,
} from "@/components/illustrations/StudioIllustrations";

export function ServicesKineticSection() {
  const [expandedId, setExpandedId] = useState<string>("web");

  return (
    <section
      id="services"
      className="relative bg-[#faf8f4] text-[#131418] py-14 sm:py-20 border-t border-black/[0.06] overflow-hidden"
    >
      <InteractiveGridBg variant="light" />

      <ScrollSection className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div
            data-animate-item
            className="lg:col-span-4 space-y-5 lg:sticky lg:top-24"
          >
            <div>
              <p className="text-xs font-medium text-blue-600">
                Custom Engineering
              </p>
              <TextReveal
                as="h2"
                text="Bespoke Web, Mobile, AI & Cloud."
                className="mt-1.5 text-2xl sm:text-3xl font-semibold text-[#131418] display-tracking leading-[1.1]"
              />
              <p className="mt-2 text-sm text-[#5c5852]">
                In-house engineering when you need something built from scratch.
              </p>
            </div>

            {/* Interactive Studio Pod with Rive Flash State Sequence */}
            <div
              data-rive-interactive="true"
              className="rounded-3xl bg-[#0e1118] text-white p-5 space-y-4 border border-white/10"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                  Studio Runtime
                </span>
                <FlashStateTrack
                  states={["scope", "build", "ship"]}
                  activeState={expandedId ? 2 : 1}
                  theme="dark"
                />
              </div>

              <div className="flex items-center gap-4">
                <div className="h-22 w-24 shrink-0 rounded-2xl bg-white/[0.04] overflow-hidden flex items-center justify-center p-2">
                  <WebPlatformIllustration className="h-16 w-16" />
                </div>
                <div>
                  <p className="text-sm font-semibold">Dedicated Studio Pod</p>
                  <p className="mt-0.5 text-xs text-slate-400">
                    Designers, mobile devs & cloud architects under one roof.
                  </p>
                </div>
              </div>

              <Link
                href="/services"
                className="inline-flex items-center gap-1 text-xs font-medium text-blue-400 hover:text-blue-300"
              >
                <span>Explore full matrix</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          <div
            data-animate-item
            className="lg:col-span-8 divide-y divide-black/[0.08] border-y border-black/[0.08] bg-[#faf8f4]/80 backdrop-blur-sm"
          >
            {ENGINEERING_SERVICES.map((service) => {
              const isOpen = expandedId === service.id;
              const SvgIllustration = SERVICE_ILLUSTRATIONS[service.id];

              return (
                <div key={service.id}>
                  <button
                    type="button"
                    onClick={() =>
                      setExpandedId((prev) =>
                        prev === service.id ? "" : service.id
                      )
                    }
                    aria-expanded={isOpen}
                    className="w-full py-4 sm:py-5 flex items-center justify-between gap-4 text-left cursor-pointer group"
                  >
                    <div className="flex items-center gap-4 min-w-0">
                      <span className="text-xs font-mono text-[#5c5852]">
                        {service.index}
                      </span>
                      <div className="min-w-0">
                        <h3 className="text-base sm:text-lg font-semibold text-[#131418] group-hover:text-blue-600 transition-colors truncate">
                          {service.title}
                        </h3>
                        <p className="text-xs text-[#5c5852] truncate">
                          {service.tagline}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 shrink-0">
                      <span className="hidden sm:inline text-xs text-[#5c5852]">
                        {service.typicalTimeline}
                      </span>
                      <span
                        className={`flex h-7 w-7 items-center justify-center rounded-full border border-black/10 transition-transform duration-300 ${
                          isOpen
                            ? "rotate-45 bg-[#131418] text-white"
                            : "bg-white text-[#131418]"
                        }`}
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </span>
                    </div>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.24 }}
                        className="overflow-hidden"
                      >
                        <div className="pb-5 pl-8 grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
                          <div className="sm:col-span-9 space-y-3">
                            <p className="text-xs sm:text-sm text-[#5c5852] leading-relaxed">
                              {service.description}
                            </p>
                            <div className="flex flex-wrap gap-1.5">
                              {service.stack.map((tech) => (
                                <span
                                  key={tech}
                                  className="rounded-full bg-[#f5efe6] px-2.5 py-0.5 text-[11px] font-medium text-[#131418]"
                                >
                                  {tech}
                                </span>
                              ))}
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 pt-1">
                              {service.deliverables.map((d) => (
                                <div
                                  key={d}
                                  className="flex items-start gap-2 text-xs text-[#131418]"
                                >
                                  <Check className="h-3.5 w-3.5 text-emerald-600 shrink-0 mt-0.5" />
                                  <span>{d}</span>
                                </div>
                              ))}
                            </div>
                            <div>
                              <Link
                                href={`/contact?service=${service.id}`}
                                className="inline-flex items-center gap-1 text-xs font-medium text-blue-600 hover:text-blue-500"
                              >
                                <span>
                                  Scope {service.title.split("&")[0].trim()}
                                </span>
                                <ArrowUpRight className="h-3.5 w-3.5" />
                              </Link>
                            </div>
                          </div>

                          {SvgIllustration && (
                            <div className="sm:col-span-3 flex items-center justify-center rounded-2xl bg-[#f5efe6] p-3">
                              <SvgIllustration className="h-20 w-20" />
                            </div>
                          )}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </ScrollSection>
    </section>
  );
}
