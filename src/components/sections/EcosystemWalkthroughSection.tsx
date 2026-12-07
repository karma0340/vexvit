"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useInView } from "motion/react";
import { LayoutDashboard, LucideIcon, Smartphone, Store } from "lucide-react";
import { TextReveal } from "@/components/ui/TextReveal";
import { RiveScene } from "@/components/rive/RiveScene";
import { InteractiveGridBg } from "@/components/backgrounds/InteractiveGridBg";
import { FlashStateTrack } from "@/components/motion/FlashStateTrack";

interface WalkthroughFeature {
  id: number;
  index: string;
  callout: string;
  title: string;
  description: string;
  icon: LucideIcon;
  illustration?: string;
  useRiveRocket?: boolean;
  metrics: { label: string; value: string }[];
  chips: string[];
}

const FEATURES: WalkthroughFeature[] = [
  {
    id: 0,
    index: "01",
    callout: "Customer Surface",
    title: "2-tap ordering & live map",
    description: "Native iOS, Android & web storefront unified with wallet checkout.",
    icon: Smartphone,
    illustration: "/illustrations/food-delivery.png",
    metrics: [
      { label: "Checkout", value: "2 Taps" },
      { label: "Live Map", value: "Sub-second" },
    ],
    chips: ["Digital Wallet", "Live Tracking"],
  },
  {
    id: 1,
    index: "02",
    callout: "Partner & Driver",
    title: "Merchant KDS & route dispatch",
    description: "Instant kitchen ticket sync with automated rider batch routing.",
    icon: Store,
    illustration: "/illustrations/taxi-route.png",
    metrics: [
      { label: "Accept", value: "< 1.4s" },
      { label: "Routing", value: "Auto Batch" },
    ],
    chips: ["Smart Dispatch", "Proof of Drop"],
  },
  {
    id: 2,
    index: "03",
    callout: "Admin Console",
    title: "Zone rules & live telemetry",
    description: "Real-time geofencing, surge pricing rules & automated tax payouts.",
    icon: LayoutDashboard,
    useRiveRocket: true,
    metrics: [
      { label: "Geofencing", value: "Polygon" },
      { label: "Payouts", value: "Automated" },
    ],
    chips: ["Surge Rules", "GST Export"],
  },
];

function SwapFeatureTrigger({
  feature,
  setFeatureInView,
  isActive,
}: {
  feature: WalkthroughFeature;
  setFeatureInView: (f: WalkthroughFeature) => void;
  isActive: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, {
    margin: "-150px 0px -150px 0px",
  });

  useEffect(() => {
    if (isInView) {
      setFeatureInView(feature);
    }
  }, [isInView, feature, setFeatureInView]);

  return (
    <div
      ref={ref}
      onClick={() => setFeatureInView(feature)}
      className={`relative z-10 w-full rounded-3xl p-5 sm:p-7 transition-all duration-300 cursor-pointer ${
        isActive
          ? "bg-white/[0.06] border border-white/15 opacity-100"
          : "bg-transparent border border-transparent opacity-50 hover:opacity-80"
      }`}
    >
      <div className="space-y-3">
        <span className="inline-block rounded-full bg-blue-500/15 px-3 py-1 text-xs font-medium text-blue-300 border border-blue-400/20">
          {feature.index} · {feature.callout}
        </span>
        <h3 className="text-xl sm:text-2xl lg:text-3xl font-semibold text-white display-tracking leading-snug">
          {feature.title}
        </h3>
        <p className="text-sm text-slate-300 leading-relaxed max-w-md">
          {feature.description}
        </p>

        {/* Inline preview on mobile (< md) directly below active copy for clear responsive parity */}
        <div className="block md:hidden pt-3">
          <ExampleFeatureCard feature={feature} />
        </div>
      </div>
    </div>
  );
}

function ExampleFeatureCard({
  feature,
  onSelectIndex,
}: {
  feature: WalkthroughFeature;
  onSelectIndex?: (idx: number) => void;
}) {
  const ActiveIcon = feature.icon;

  return (
    <div className="w-full rounded-3xl spatial-frame border border-white/12 p-5 sm:p-7 shadow-2xl">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-white/10">
        <div className="flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-500/20 text-blue-300">
            <ActiveIcon className="h-4 w-4" />
          </span>
          <div>
            <p className="text-[11px] text-slate-400">
              Layer {feature.index} of 03
            </p>
            <p className="text-sm font-semibold text-white">{feature.callout}</p>
          </div>
        </div>

        <FlashStateTrack
          states={["customer", "fleet", "admin"]}
          activeState={feature.id as 0 | 1 | 2}
          theme="dark"
          onSelectState={onSelectIndex ? (idx) => onSelectIndex(idx) : undefined}
        />
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={feature.id}
          initial={{ opacity: 0, y: 16, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -16, scale: 0.97 }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          className="mt-5 grid grid-cols-1 sm:grid-cols-12 gap-5 items-center"
        >
          <div className="sm:col-span-7 space-y-4">
            <div className="grid grid-cols-2 gap-3">
              {feature.metrics.map((metric) => (
                <div
                  key={metric.label}
                  className="rounded-2xl spatial-card border border-white/10 p-3.5"
                >
                  <p className="text-[11px] text-slate-400">{metric.label}</p>
                  <p className="mt-1 text-base sm:text-xl font-semibold text-white">
                    {metric.value}
                  </p>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-2">
              {feature.chips.map((chip) => (
                <span
                  key={chip}
                  className="rounded-full bg-white/[0.06] border border-white/10 px-3 py-1 text-xs text-slate-200"
                >
                  {chip}
                </span>
              ))}
            </div>
          </div>

          <div className="sm:col-span-5 flex items-center justify-center rounded-2xl spatial-card border border-white/10 p-4 h-44 sm:h-48">
            {feature.useRiveRocket ? (
              <RiveScene
                src="/rive/rocket-demo.riv"
                artboard="New Artboard"
                animations="Animation 1"
                fit="contain"
              />
            ) : feature.illustration ? (
              <Image
                src={feature.illustration}
                alt={feature.callout}
                width={150}
                height={150}
                sizes="150px"
                className="h-32 w-32 object-contain animate-bob"
              />
            ) : null}
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

/**
 * Hover.dev Swap Column Features architecture:
 * Scroll-driven feature bands trigger smooth sticky visual swaps without
 * noisy rotating border gradients.
 */
export function EcosystemWalkthroughSection() {
  const [featureInView, setFeatureInView] = useState<WalkthroughFeature>(
    FEATURES[0]
  );

  return (
    <section
      id="walkthrough"
      className="relative bg-[#050816] text-white py-16 sm:py-24 overflow-x-clip"
    >
      <InteractiveGridBg variant="dark" />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-lg mb-8 md:mb-12">
          <p className="text-xs font-medium text-blue-400">
            Connected Architecture
          </p>
          <TextReveal
            as="h2"
            text="Three surfaces in sync."
            className="mt-1.5 text-2xl sm:text-4xl font-semibold text-white display-tracking leading-[1.18]"
          />
        </div>

        <div className="relative grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Sticky Right-Hand Swapping Visual Window (md+) */}
          <div className="hidden md:block md:col-span-7 md:sticky md:top-28 order-2">
            <ExampleFeatureCard
              feature={featureInView}
              onSelectIndex={(idx) =>
                setFeatureInView(FEATURES[idx] ?? FEATURES[0])
              }
            />
          </div>

          {/* Left-Hand Scroll Feature Bands triggering column swaps */}
          <div className="md:col-span-5 order-1 space-y-6 md:space-y-12 md:py-4">
            {FEATURES.map((feat) => (
              <SwapFeatureTrigger
                key={feat.id}
                feature={feat}
                isActive={featureInView.id === feat.id}
                setFeatureInView={setFeatureInView}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
