"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowUpRight,
  Check,
  Clock,
  LayoutDashboard,
  Smartphone,
  Store,
} from "lucide-react";
import { ProductSuite } from "@/data/products";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { RiveScene } from "@/components/rive/RiveScene";

export function SuiteDetailClient({ suite }: { suite: ProductSuite }) {
  const [activeRole, setActiveRole] = useState<"customer" | "partner" | "admin">(
    "customer"
  );

  const activePanel =
    suite.panels.find((p) => p.role === activeRole) ?? suite.panels[0];

  const roleIcon = (role: "customer" | "partner" | "admin") => {
    if (role === "customer") return <Smartphone className="h-3.5 w-3.5" />;
    if (role === "partner") return <Store className="h-3.5 w-3.5" />;
    return <LayoutDashboard className="h-3.5 w-3.5" />;
  };

  return (
    <div className="bg-[#f5efe6] text-[#131418] py-10 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 space-y-8">
        <div className="rounded-[26px] bg-[#0e1118] text-white p-6 sm:p-8 spatial-frame">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-5 border-b border-white/10">
            <div>
              <p className="text-xs font-medium text-blue-400">
                Interactive Ecosystem
              </p>
              <h2 className="mt-1 text-xl sm:text-2xl font-semibold display-tracking">
                Switch between all 3 live surfaces
              </h2>
            </div>

            <div className="grid grid-cols-3 gap-1 rounded-xl bg-black/25 p-1">
              {suite.panels.map((panel) => {
                const isActive = panel.role === activeRole;
                return (
                  <button
                    key={panel.role}
                    type="button"
                    onClick={() => setActiveRole(panel.role)}
                    className={`relative flex items-center justify-center gap-1.5 rounded-lg px-3 py-2 text-xs font-medium transition-colors cursor-pointer ${
                      isActive
                        ? "text-white"
                        : "text-slate-400 hover:text-slate-200"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="detail-surface-pill"
                        className="absolute inset-0 rounded-lg bg-blue-600"
                        transition={{
                          type: "spring",
                          stiffness: 380,
                          damping: 30,
                        }}
                      />
                    )}
                    <span className="relative z-10 inline-flex items-center gap-1.5">
                      {roleIcon(panel.role)}
                      <span className="truncate">{panel.label}</span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activePanel.role}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center"
            >
              <div className="lg:col-span-6 space-y-3.5">
                <div className="flex items-center gap-4">
                  <div className="h-20 w-20 shrink-0 rounded-2xl spatial-card p-2 flex items-center justify-center overflow-hidden">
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
                        width={72}
                        height={72}
                        className="h-full w-full object-contain"
                      />
                    ) : null}
                  </div>
                  <h3 className="text-xl sm:text-2xl font-semibold display-tracking">
                    {activePanel.headline}
                  </h3>
                </div>
                <ul className="space-y-2">
                  {activePanel.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-sm text-slate-300"
                    >
                      <Check className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="lg:col-span-6 grid grid-cols-2 gap-3">
                {activePanel.metrics.map((m) => (
                  <div key={m.label} className="rounded-2xl spatial-card p-4">
                    <p className="text-xs text-slate-400">{m.label}</p>
                    <p className="mt-1 text-2xl font-semibold text-white">
                      {m.value}
                    </p>
                  </div>
                ))}
                <div className="col-span-2 rounded-2xl spatial-card p-4 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-xs text-slate-300">
                    <Clock className="h-4 w-4 text-emerald-400" />
                    <span>Launch in {suite.launchTime}</span>
                  </div>
                  <Link
                    href={`/contact?suite=${suite.slug}`}
                    className="text-xs font-medium text-blue-400 hover:text-blue-300 inline-flex items-center gap-1"
                  >
                    <span>Book Demo</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="clean-skeuo-card rounded-3xl p-6">
            <p className="text-xs font-medium text-blue-600 mb-3">
              Core Platform Features
            </p>
            <ul className="space-y-2.5">
              {suite.features.map((feature) => (
                <li
                  key={feature}
                  className="flex items-start gap-2 text-sm text-[#3a3733]"
                >
                  <Check className="h-4 w-4 text-blue-600 shrink-0 mt-0.5" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="clean-skeuo-card rounded-3xl p-6 flex flex-col justify-between gap-5">
            <div>
              <p className="text-xs font-medium text-emerald-700 mb-3">
                Included Deliverables
              </p>
              <ul className="space-y-2.5">
                {suite.deliverables.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2 text-sm text-[#3a3733]"
                  >
                    <Check className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-4 border-t border-black/[0.06] flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs text-[#5c5852]">
                Store & cloud deployment included
              </span>
              <MagneticButton
                href={`/contact?suite=${suite.slug}`}
                variant="primary"
                size="md"
              >
                <span>Launch {suite.shortName}</span>
                <ArrowUpRight className="h-4 w-4" />
              </MagneticButton>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
