"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Check, X } from "lucide-react";
import { CASE_STUDIES, CaseStudy } from "@/data/work";
import { PageHero } from "@/components/ui/PageHero";
import { SpotlightCard } from "@/components/ui/SpotlightCard";

const SECTORS = [
  "All",
  "E-Commerce",
  "Hospitality",
  "Healthcare",
  "Enterprise",
  "Lifestyle",
] as const;

const SECTOR_THUMB: Record<CaseStudy["sector"], string> = {
  "E-Commerce": "/illustrations/quick-groceries.png",
  Hospitality: "/illustrations/hotel-travel.png",
  Healthcare: "/illustrations/pharmacy-care.png",
  Enterprise: "/illustrations/dev-studio.png",
  Lifestyle: "/illustrations/glass-rocket.png",
};

export default function WorkPage() {
  const [sector, setSector] = useState<(typeof SECTORS)[number]>("All");
  const [selected, setSelected] = useState<CaseStudy | null>(null);

  const filtered = useMemo(() => {
    if (sector === "All") return CASE_STUDIES;
    return CASE_STUDIES.filter((c) => c.sector === sector);
  }, [sector]);

  return (
    <>
      <PageHero
        eyebrow="Portfolio"
        title="Shipped platforms across retail, hospitality, health & B2B."
        description="Real-world digital products engineered for speed, conversion, and operational scale."
        backHref="/"
        backLabel="Back to home"
      />

      <section className="bg-[#f5efe6] text-[#131418] py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-wrap gap-2 mb-7">
            {SECTORS.map((item) => {
              const active = sector === item;
              return (
                <button
                  key={item}
                  type="button"
                  onClick={() => setSector(item)}
                  className={`relative rounded-full px-4 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                    active ? "text-white" : "clean-btn-light text-[#5c5852]"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="work-sector-pill"
                      className="absolute inset-0 rounded-full bg-[#131418]"
                      transition={{ type: "spring", stiffness: 360, damping: 28 }}
                    />
                  )}
                  <span className="relative z-10">{item}</span>
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filtered.map((cs) => (
              <motion.div key={cs.slug} layout>
                <SpotlightCard
                  variant="skeuo"
                  onClick={() => setSelected(cs)}
                  className="h-full p-6 cursor-pointer"
                >
                  <div className="flex h-full flex-col justify-between gap-4">
                    <div>
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <div className="flex items-center gap-2 text-xs text-[#5c5852]">
                            <span>{cs.sector}</span>
                            <span>·</span>
                            <span>{cs.year}</span>
                          </div>
                          <p className="mt-4 text-3xl font-semibold text-[#131418]">
                            {cs.impactMetric}
                          </p>
                          <p className="text-xs text-emerald-700 font-medium">
                            {cs.impactLabel}
                          </p>
                        </div>
                        <Image
                          src={SECTOR_THUMB[cs.sector]}
                          alt={cs.sector}
                          width={56}
                          height={56}
                          className="h-14 w-14 object-contain shrink-0"
                        />
                      </div>

                      <h2 className="mt-4 text-lg font-semibold text-[#131418] display-tracking">
                        {cs.client}
                      </h2>
                      <p className="mt-1 text-xs sm:text-sm text-[#5c5852]">
                        {cs.headline}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-black/[0.06] flex items-center justify-between text-xs font-medium text-[#131418]">
                      <span>Inspect build</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </div>
                  </div>
                </SpotlightCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <AnimatePresence>
        {selected && (
          <div
            className="fixed inset-0 z-[80] flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelected(null)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              className="relative z-10 w-full max-w-lg rounded-3xl spatial-frame p-6 text-white"
            >
              <div className="flex items-start justify-between">
                <div>
                  <span className="text-xs text-blue-400">
                    {selected.sector} · {selected.year}
                  </span>
                  <h3 className="mt-1 text-xl font-semibold">
                    {selected.client}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-slate-200 cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <p className="mt-3 text-sm text-slate-300 leading-relaxed">
                {selected.summary}
              </p>
              <ul className="mt-4 space-y-1.5">
                {selected.deliverables.map((d) => (
                  <li
                    key={d}
                    className="flex items-center gap-2 text-xs text-slate-200"
                  >
                    <Check className="h-3.5 w-3.5 text-emerald-400" />
                    <span>{d}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-5 pt-4 border-t border-white/10 flex justify-end">
                <Link
                  href={`/contact?ref=${selected.slug}`}
                  onClick={() => setSelected(null)}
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
    </>
  );
}
