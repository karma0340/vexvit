"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Check, X } from "lucide-react";
import { CASE_STUDIES, CaseStudy } from "@/data/work";
import { TextReveal } from "@/components/ui/TextReveal";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { TechnoObjectReveal } from "@/components/motion/TechnoObjectReveal";
import { FlashStateTrack } from "@/components/motion/FlashStateTrack";

gsap.registerPlugin(ScrollTrigger);

const SECTOR_THUMB: Record<CaseStudy["sector"], string> = {
  "E-Commerce": "/illustrations/quick-groceries.png",
  Hospitality: "/illustrations/hotel-travel.png",
  Healthcare: "/illustrations/pharmacy-care.png",
  Enterprise: "/illustrations/dev-studio.png",
  Lifestyle: "/illustrations/glass-rocket.png",
};

export function WorkShowcaseSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackWrapperRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [selectedCase, setSelectedCase] = useState<CaseStudy | null>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (
      prefersReduced ||
      !sectionRef.current ||
      !trackWrapperRef.current ||
      !trackRef.current
    )
      return;

    const mm = gsap.matchMedia();

    mm.add("(min-width: 1024px)", () => {
      const track = trackRef.current;
      const wrapper = trackWrapperRef.current;
      if (!track || !wrapper) return;

      const getDistance = () =>
        Math.max(0, track.scrollWidth - wrapper.clientWidth + 48);

      gsap.to(track, {
        x: () => -getDistance(),
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 16%",
          end: () => `+=${getDistance() + 200}`,
          pin: true,
          scrub: 0.75,
          invalidateOnRefresh: true,
        },
      });
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      id="work"
      ref={sectionRef}
      className="relative bg-[#f5efe6] text-[#131418] py-14 sm:py-20 overflow-hidden"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="text-xs font-medium text-blue-600">Selected Work</p>
            <TextReveal
              as="h2"
              text="Shipped platforms across retail, hospitality & health."
              className="mt-1.5 text-2xl sm:text-4xl font-semibold text-[#131418] display-tracking"
            />
          </div>

          <div className="flex flex-wrap items-center gap-3 self-start sm:self-auto">
            <FlashStateTrack
              states={["intro", "idle", "hover"]}
              activeState={selectedCase ? 2 : 1}
              theme="light"
              className="hidden sm:inline-flex"
            />
            <Link
              href="/work"
              className="clean-btn-light rounded-full px-4 py-2 text-xs font-medium text-[#131418] inline-flex items-center gap-1.5"
            >
              <span>All case studies</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>

        <div
          ref={trackWrapperRef}
          className="mt-8 overflow-x-auto lg:overflow-visible no-scrollbar snap-x snap-mandatory lg:snap-none"
        >
          <div ref={trackRef} className="flex gap-4 w-max pb-3 lg:pb-0">
            {CASE_STUDIES.map((cs) => (
              <div
                key={cs.slug}
                className="snap-start w-[290px] sm:w-[340px] shrink-0"
              >
                <SpotlightCard
                  variant="skeuo"
                  onClick={() => setSelectedCase(cs)}
                  className="h-full p-6 cursor-pointer"
                >
                  <div className="flex h-full flex-col justify-between gap-5">
                    <div>
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <span className="text-xs text-[#5c5852]">
                            {cs.sector} · {cs.year}
                          </span>
                          <p className="mt-3 text-3xl font-semibold text-[#131418]">
                            {cs.impactMetric}
                          </p>
                          <p className="text-xs text-emerald-700 font-medium">
                            {cs.impactLabel}
                          </p>
                        </div>
                        <TechnoObjectReveal className="shrink-0">
                          <Image
                            src={SECTOR_THUMB[cs.sector]}
                            alt={cs.sector}
                            width={64}
                            height={64}
                            sizes="64px"
                            className="h-16 w-16 object-contain"
                          />
                        </TechnoObjectReveal>
                      </div>

                      <h3 className="mt-4 text-lg font-semibold text-[#131418] group-hover:text-blue-600 transition-colors">
                        {cs.client}
                      </h3>
                      <p className="mt-1 text-xs text-[#5c5852] line-clamp-2">
                        {cs.headline}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-black/[0.06] flex items-center justify-between text-xs font-medium text-[#131418]">
                      <span>View details</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </div>
                  </div>
                </SpotlightCard>
              </div>
            ))}
          </div>
        </div>
      </div>

      <AnimatePresence>
        {selectedCase && (
          <div
            className="fixed inset-0 z-[80] flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-label={selectedCase.client}
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedCase(null)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              className="relative z-10 w-full max-w-lg rounded-3xl spatial-frame p-6 text-white"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="text-xs text-blue-400">
                    {selectedCase.sector} · {selectedCase.year}
                  </span>
                  <h3 className="mt-1 text-xl font-semibold">
                    {selectedCase.client}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedCase(null)}
                  aria-label="Close modal"
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-slate-200 cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <p className="mt-3 text-sm text-slate-300 leading-relaxed">
                {selectedCase.summary}
              </p>

              <div className="mt-4 rounded-2xl spatial-card p-4 flex items-center justify-between">
                <span className="text-xs text-slate-300">
                  {selectedCase.impactLabel}
                </span>
                <span className="text-2xl font-semibold text-emerald-400">
                  {selectedCase.impactMetric}
                </span>
              </div>

              <ul className="mt-4 space-y-2">
                {selectedCase.deliverables.map((d) => (
                  <li
                    key={d}
                    className="flex items-center gap-2 text-xs text-slate-200"
                  >
                    <Check className="h-3.5 w-3.5 text-emerald-400" />
                    <span>{d}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between">
                <Link
                  href="/work"
                  onClick={() => setSelectedCase(null)}
                  className="text-xs text-slate-400 hover:text-white"
                >
                  All case studies
                </Link>
                <Link
                  href={`/contact?ref=${selectedCase.slug}`}
                  onClick={() => setSelectedCase(null)}
                  className="rounded-full bg-white px-4 py-2 text-xs font-medium text-[#131418] inline-flex items-center gap-1"
                >
                  <span>Build similar</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
