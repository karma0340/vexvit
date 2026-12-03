"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { TextReveal } from "@/components/ui/TextReveal";
import { AuroraBeamsBg } from "@/components/backgrounds/AuroraBeamsBg";
import { InteractiveGridBg } from "@/components/backgrounds/InteractiveGridBg";
import { SignalRippleBg } from "@/components/backgrounds/SignalRippleBg";

interface PageHeroProps {
  eyebrow: string;
  title: string;
  description: string;
  backHref?: string;
  backLabel?: string;
  backgroundVariant?: "aurora" | "grid" | "ripple";
  children?: React.ReactNode;
}

export function PageHero({
  eyebrow,
  title,
  description,
  backHref,
  backLabel = "Back",
  backgroundVariant = "aurora",
  children,
}: PageHeroProps) {
  return (
    <section className="relative bg-[#0b0e14] text-white pt-24 pb-6 sm:pt-28 sm:pb-8 overflow-hidden">
      {backgroundVariant === "grid" ? (
        <InteractiveGridBg variant="dark" />
      ) : backgroundVariant === "ripple" ? (
        <SignalRippleBg />
      ) : (
        <AuroraBeamsBg />
      )}

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
        <div className="rounded-[26px] spatial-frame p-6 sm:p-9">
          {backHref && (
            <Link
              href={backHref}
              className="mb-4 inline-flex items-center gap-1.5 text-xs text-slate-400 hover:text-white transition-colors"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>{backLabel}</span>
            </Link>
          )}

          <p className="text-xs font-medium text-blue-400">{eyebrow}</p>

          <TextReveal
            as="h1"
            immediate
            delay={0.04}
            text={title}
            className="mt-2 max-w-3xl text-3xl sm:text-5xl font-semibold text-white display-tracking leading-[1.08]"
          />

          <p className="mt-3 max-w-2xl text-sm sm:text-base text-slate-300 leading-relaxed">
            {description}
          </p>

          {children && <div className="mt-5">{children}</div>}
        </div>
      </div>

      <div
        aria-hidden="true"
        className="relative z-10 mt-8 h-6 w-full rounded-t-[32px] bg-[#f5efe6]"
      />
    </section>
  );
}
