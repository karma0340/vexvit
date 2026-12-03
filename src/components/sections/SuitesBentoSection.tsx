"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import {
  PRODUCT_SUITES,
  ProductSuite,
  SuiteCategory,
} from "@/data/products";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { TextReveal } from "@/components/ui/TextReveal";
import { SuitePreviewDrawer } from "@/components/ui/SuitePreviewDrawer";
import { RiveScene } from "@/components/rive/RiveScene";
import { ScrollSection } from "@/components/motion/ScrollSection";
import { TechnoObjectReveal } from "@/components/motion/TechnoObjectReveal";
import { FlashStateTrack } from "@/components/motion/FlashStateTrack";

const CATEGORIES: ("All" | SuiteCategory)[] = [
  "All",
  "Super App",
  "Commerce",
  "Mobility",
  "Services",
  "AI",
];

export function SuitesBentoSection() {
  const [selectedCategory, setSelectedCategory] = useState<
    "All" | SuiteCategory
  >("All");
  const [previewSuite, setPreviewSuite] = useState<ProductSuite | null>(null);
  const [hoveredSlug, setHoveredSlug] = useState<string | null>(null);

  const filteredSuites = useMemo(() => {
    if (selectedCategory === "All") return PRODUCT_SUITES;
    return PRODUCT_SUITES.filter((s) => s.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <section
      id="suites"
      className="relative bg-[#f5efe6] text-[#131418] py-14 sm:py-20"
    >
      <ScrollSection className="mx-auto max-w-6xl px-4 sm:px-6">
        <div
          data-animate-item
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-4"
        >
          <div className="max-w-xl">
            <p className="text-xs font-medium text-blue-600">
              White-Label Platforms
            </p>
            <TextReveal
              as="h2"
              text="Eight launch-ready suites."
              className="mt-1.5 text-2xl sm:text-4xl font-semibold text-[#131418] display-tracking leading-[1.1]"
            />
            <p className="mt-2 text-sm text-[#5c5852]">
              Select any platform to inspect its Customer, Partner, and Admin
              surfaces.
            </p>
          </div>

          <Link
            href="/products"
            className="clean-btn-light rounded-full px-4 py-2 text-xs font-medium text-[#131418] inline-flex items-center gap-1.5 self-start sm:self-auto"
          >
            <span>Compare all suites</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        {/* Clean Pill Filters + Rive State Sequence */}
        <div
          data-animate-item
          className="mt-6 flex flex-wrap items-center justify-between gap-3"
        >
          <div className="flex flex-wrap items-center gap-2">
            {CATEGORIES.map((cat) => {
              const active = cat === selectedCategory;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`relative rounded-full px-4 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                    active ? "text-white" : "clean-btn-light text-[#5c5852]"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="suite-filter-pill"
                      className="absolute inset-0 rounded-full bg-[#131418]"
                      transition={{ type: "spring", stiffness: 360, damping: 28 }}
                    />
                  )}
                  <span className="relative z-10">{cat}</span>
                </button>
              );
            })}
          </div>

          <FlashStateTrack
            states={["intro", "idle", "hover"]}
            activeState={hoveredSlug ? "hover" : "idle"}
            theme="light"
            className="hidden sm:inline-flex"
          />
        </div>

        {/* Sleek Suite Cards with Icons8 3D & Rive Visuals */}
        <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredSuites.map((suite) => {
            const isFeatured =
              selectedCategory === "All" && suite.slug === "all-in-one";
            const firstMetric = suite.panels[0]?.metrics[0];

            return (
              <motion.div
                key={suite.slug}
                data-animate-item
                layout
                className={isFeatured ? "sm:col-span-2" : ""}
              >
                <SpotlightCard
                  variant="skeuo"
                  onClick={() => setPreviewSuite(suite)}
                  onMouseEnter={() => setHoveredSlug(suite.slug)}
                  onMouseLeave={() =>
                    setHoveredSlug((prev) => (prev === suite.slug ? null : prev))
                  }
                  className="h-full p-6 cursor-pointer"
                >
                  <div className="flex h-full flex-col justify-between gap-5">
                    <div className="flex items-start justify-between gap-4">
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2 text-xs">
                          <span className="font-medium text-[#5c5852]">
                            {suite.category}
                          </span>
                          <span className="rounded-full bg-[#f5efe6] px-2.5 py-0.5 text-[11px] font-medium text-[#131418]">
                            {suite.launchTime}
                          </span>
                        </div>

                        <h3 className="mt-3 text-lg sm:text-xl font-semibold text-[#131418] display-tracking group-hover:text-blue-600 transition-colors">
                          {suite.name}
                        </h3>
                        <p className="mt-1.5 text-xs sm:text-sm text-[#5c5852] line-clamp-2">
                          {suite.tagline}
                        </p>
                      </div>

                      {/* Icons8 3D PNG or Rive Asset with scroll-emergent reveal */}
                      <TechnoObjectReveal className="h-20 w-20 sm:h-24 sm:w-24 shrink-0 flex items-center justify-center rounded-2xl bg-[#f5efe6]/70 overflow-hidden p-1.5">
                        {suite.riveAsset ? (
                          <RiveScene
                            src={suite.riveAsset.src}
                            artboard={suite.riveAsset.artboard}
                            stateMachine={suite.riveAsset.stateMachine}
                            animations={suite.riveAsset.animations}
                            fit="contain"
                          />
                        ) : suite.illustration ? (
                          <Image
                            src={suite.illustration}
                            alt={suite.name}
                            width={96}
                            height={96}
                            sizes="96px"
                            className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
                          />
                        ) : null}
                      </TechnoObjectReveal>
                    </div>

                    <div className="pt-4 border-t border-black/[0.06] flex items-center justify-between">
                      <span className="text-xs text-[#5c5852]">
                        {firstMetric
                          ? `${firstMetric.label}: ${firstMetric.value}`
                          : "Live preview"}
                      </span>
                      <span className="inline-flex items-center gap-1 text-xs font-medium text-[#131418] group-hover:text-blue-600">
                        <span>Preview</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </span>
                    </div>
                  </div>
                </SpotlightCard>
              </motion.div>
            );
          })}
        </div>
      </ScrollSection>

      <SuitePreviewDrawer
        suite={previewSuite}
        onClose={() => setPreviewSuite(null)}
      />
    </section>
  );
}
