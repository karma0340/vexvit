"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import {
  PRODUCT_SUITES,
  ProductSuite,
  SuiteCategory,
} from "@/data/products";
import { TextReveal } from "@/components/ui/TextReveal";
import { SuitePreviewDrawer } from "@/components/ui/SuitePreviewDrawer";
import { RiveScene } from "@/components/rive/RiveScene";
import { FlashStateTrack } from "@/components/motion/FlashStateTrack";
import { TiltCard } from "@/components/motion/TiltCard";
import { PastelHangingCloud } from "@/components/illustrations/PlayfulCharms";

gsap.registerPlugin(ScrollTrigger);

const CATEGORIES: ("All" | SuiteCategory)[] = [
  "All",
  "Super App",
  "Commerce",
  "Mobility",
  "Services",
  "AI",
];

// Alternating Wix wh-1241 pastel card surfaces
const FOLDER_COLORS = [
  { card: "bg-white", tab: "bg-white", badge: "bg-[#F4EEDC] text-[#1F241B]" },
  { card: "bg-[#DDD2FA]", tab: "bg-[#DDD2FA]", badge: "bg-white/70 text-[#1F241B]" },
  { card: "bg-[#CBEB9E]", tab: "bg-[#CBEB9E]", badge: "bg-white/75 text-[#1F241B]" },
  { card: "bg-[#D5E8FA]", tab: "bg-[#D5E8FA]", badge: "bg-white/75 text-[#1F241B]" },
];

export function SuitesBentoSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [selectedCategory, setSelectedCategory] = useState<
    "All" | SuiteCategory
  >("All");
  const [previewSuite, setPreviewSuite] = useState<ProductSuite | null>(null);
  const [hoveredSlug, setHoveredSlug] = useState<string | null>(null);

  const filteredSuites = useMemo(() => {
    if (selectedCategory === "All") return PRODUCT_SUITES;
    return PRODUCT_SUITES.filter((s) => s.category === selectedCategory);
  }, [selectedCategory]);

  // Smooth slow Scrollax differential parallax scroll on every folder card
  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      const cards =
        sectionRef.current?.querySelectorAll<HTMLElement>("[data-scrollax-card]");
      if (!cards || cards.length === 0) return;

      cards.forEach((card, idx) => {
        const offsetY = 44 + (idx % 3) * 26;
        gsap.fromTo(
          card,
          { y: offsetY, scale: 0.965 },
          {
            y: 0,
            scale: 1,
            ease: "none",
            scrollTrigger: {
              trigger: card,
              start: "top 98%",
              end: "top 58%",
              scrub: 1.15,
            },
          }
        );
      });
    }, sectionRef);

    ScrollTrigger.refresh();
    return () => ctx.revert();
  }, [selectedCategory]);

  return (
    <section
      id="suites"
      ref={sectionRef}
      className="relative bg-[#FAF5E6] text-[#1F241B] py-14 sm:py-20 overflow-x-clip"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="max-w-lg">
            <p className="text-xs font-medium text-blue-600">
              White-Label Suites
            </p>
            <TextReveal
              as="h2"
              text="Eight launch-ready platforms."
              className="mt-1.5 text-2xl sm:text-4xl font-semibold text-[#1F241B] display-tracking leading-[1.18]"
            />
          </div>

          <div className="flex items-center gap-4 self-start sm:self-auto">
            <PastelHangingCloud className="hidden sm:block h-20 w-20 animate-bob shrink-0" />
            <Link
              href="/products"
              className="clean-btn-light rounded-full px-4 py-2 text-xs font-medium text-[#1F241B] inline-flex items-center gap-1.5"
            >
              <span>Compare all</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>

        {/* Filter Pills + Rive State Strip */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            {CATEGORIES.map((cat) => {
              const active = cat === selectedCategory;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`relative rounded-full px-3.5 sm:px-4 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                    active ? "text-white" : "clean-btn-light text-[#53584D]"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="suite-filter-pill"
                      className="absolute inset-0 rounded-full bg-[#1F241B]"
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
            className="inline-flex"
          />
        </div>

        {/* Wix Pastel Tabbed Folder Cards with Smooth Scrollax Parallax */}
        <div className="mt-9 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-5 gap-y-7 sm:gap-y-9">
          {filteredSuites.map((suite, idx) => {
            const isFeatured =
              selectedCategory === "All" && suite.slug === "all-in-one";
            const tone = FOLDER_COLORS[idx % FOLDER_COLORS.length];

            return (
              <div
                key={suite.slug}
                data-scrollax-card
                className={`will-change-transform ${isFeatured ? "sm:col-span-2" : ""}`}
              >
                <TiltCard maxTilt={4}>
                  <div
                    role="button"
                    tabIndex={0}
                    onClick={() => setPreviewSuite(suite)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setPreviewSuite(suite);
                      }
                    }}
                    onMouseEnter={() => setHoveredSlug(suite.slug)}
                    onMouseLeave={() =>
                      setHoveredSlug((prev) =>
                        prev === suite.slug ? null : prev
                      )
                    }
                    className="group relative h-full cursor-pointer pt-4"
                  >
                    {/* Top-Left Folder Tab Notch */}
                    <div
                      className={`inline-flex items-center gap-2 rounded-t-2xl px-4 py-1.5 text-[11px] font-semibold text-[#1F241B] border border-b-0 border-black/[0.06] ${tone.tab}`}
                    >
                      <span>{suite.category}</span>
                      <span className="opacity-45">·</span>
                      <span>{suite.launchTime}</span>
                    </div>

                    {/* Folder Body */}
                    <div
                      className={`relative rounded-b-3xl rounded-tr-3xl p-5 sm:p-6 border border-black/[0.06] shadow-[0_14px_30px_-14px_rgba(31,36,27,0.12)] transition-shadow duration-300 group-hover:shadow-[0_22px_40px_-14px_rgba(31,36,27,0.18)] ${tone.card}`}
                    >
                      <div className="flex items-center justify-between gap-4">
                        <div className="min-w-0 flex-1 space-y-2.5">
                          <h3 className="text-base sm:text-xl font-semibold text-[#1F241B] display-tracking group-hover:text-blue-700 transition-colors">
                            {suite.name}
                          </h3>

                          <span
                            className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-medium ${tone.badge}`}
                          >
                            <span>Open UI</span>
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </span>
                        </div>

                        <div className="h-16 w-16 sm:h-24 sm:w-24 shrink-0 flex items-center justify-center rounded-2xl bg-white/75 overflow-hidden p-1.5">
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
                        </div>
                      </div>
                    </div>
                  </div>
                </TiltCard>
              </div>
            );
          })}
        </div>
      </div>

      <SuitePreviewDrawer
        suite={previewSuite}
        onClose={() => setPreviewSuite(null)}
      />
    </section>
  );
}
