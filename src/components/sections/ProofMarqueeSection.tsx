"use client";

import React from "react";
import Image from "next/image";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { VelocityMarquee } from "@/components/ui/VelocityMarquee";
import { ScrollSection } from "@/components/motion/ScrollSection";
import { TechnoObjectReveal } from "@/components/motion/TechnoObjectReveal";
import { RiveScene } from "@/components/rive/RiveScene";

const STACK_ROW_A = [
  "Food Delivery",
  "Ride & Taxi",
  "Quick Commerce",
  "Rx Pharmacy",
  "Home Services",
  "Hotel Stays",
  "All-in-One Super App",
  "Custom AI Copilots",
];

const STACK_ROW_B = [
  "Next.js App Router",
  "Flutter iOS & Android",
  "React Native",
  "Node.js & PostgreSQL",
  "AWS DevOps",
  "Smart Contracts",
  "Technical SEO",
  "24/7 Care Pod",
];

export function ProofMarqueeSection() {
  return (
    <section className="relative bg-[#f5efe6] text-[#131418] py-10 sm:py-14">
      <ScrollSection className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div
            data-animate-item
            className="clean-skeuo-card rounded-3xl p-5 flex flex-col justify-between gap-4"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-[#5c5852]">
                Ready Ecosystems
              </span>
              <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-medium text-emerald-700">
                Live Now
              </span>
            </div>
            <div className="flex items-end justify-between">
              <div>
                <p className="text-3xl font-semibold tracking-tight text-[#131418]">
                  <AnimatedCounter value={8} suffix="+ Suites" />
                </p>
                <p className="mt-1 text-xs text-[#5c5852]">
                  Customer, Partner & Admin included
                </p>
              </div>
              <div className="flex items-end gap-1 h-10">
                {[42, 60, 54, 78, 92, 100].map((h, i) => (
                  <span
                    key={i}
                    style={{ height: `${h}%` }}
                    className={`w-2 rounded-t ${
                      i === 5 ? "bg-blue-600" : "bg-[#e7dfd3]"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>

          <div
            data-animate-item
            className="clean-skeuo-card rounded-3xl p-5 flex flex-col justify-between gap-4"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-[#5c5852]">
                Cloud Reliability
              </span>
              <span className="rounded-full bg-blue-50 px-2.5 py-0.5 text-[11px] font-medium text-blue-700">
                AWS + Edge
              </span>
            </div>
            <div>
              <p className="text-3xl font-semibold tracking-tight text-[#131418]">
                <AnimatedCounter value={99.9} decimals={1} suffix="% SLA" />
              </p>
              <div className="mt-3 h-2 w-full rounded-full clean-skeuo-well overflow-hidden">
                <div className="h-full w-[94%] rounded-full bg-gradient-to-r from-emerald-500 to-blue-600" />
              </div>
            </div>
          </div>

          <div
            data-animate-item
            className="clean-skeuo-card rounded-3xl p-5 flex items-center justify-between gap-3"
          >
            <div>
              <span className="rounded-full bg-amber-50 px-2.5 py-0.5 text-[11px] font-medium text-amber-800">
                Rapid Go-Live
              </span>
              <p className="mt-2.5 text-2xl font-semibold tracking-tight text-[#131418]">
                5–14 Days
              </p>
              <p className="mt-0.5 text-xs text-[#5c5852]">
                Store & brand ready
              </p>
            </div>
            <TechnoObjectReveal className="h-20 w-24 shrink-0 flex items-center justify-center rounded-2xl bg-[#f5efe6] p-1.5">
              <RiveScene
                src="/rive/jctoon-delivery.riv"
                fit="contain"
                fallback={
                  <Image
                    src="/illustrations/food-delivery.png"
                    alt="Rapid app delivery ecosystem"
                    width={88}
                    height={88}
                    sizes="96px"
                    className="h-full w-full object-contain"
                  />
                }
              />
            </TechnoObjectReveal>
          </div>
        </div>
      </ScrollSection>

      {/* Dual Velocity Marquee Rows */}
      <div className="mt-8 space-y-2.5">
        <VelocityMarquee items={STACK_ROW_A} speed={32} theme="cream" />
        <VelocityMarquee items={STACK_ROW_B} speed={26} reverse theme="cream" />
      </div>
    </section>
  );
}
