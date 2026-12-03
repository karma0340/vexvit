"use client";

import React, { useState } from "react";
import { ArrowUpRight, Check } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { DesignGrowthIllustration } from "@/components/illustrations/StudioIllustrations";

export default function PartnerPage() {
  const [dealsPerQuarter, setDealsPerQuarter] = useState(3);
  const [avgDealValue, setAvgDealValue] = useState(4500);

  const partnerRate = dealsPerQuarter >= 5 ? 0.22 : 0.15;
  const quarterlyEarnings = Math.round(
    dealsPerQuarter * avgDealValue * partnerRate
  );

  return (
    <>
      <PageHero
        eyebrow="Partner Program"
        title="Co-sell white-label suites or refer custom builds."
        description="Manage the client relationship—our in-house pod handles demos, deployment, and SLA support."
        backHref="/"
        backLabel="Back to home"
      />

      <section className="bg-[#f5efe6] text-[#131418] py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-6 clean-skeuo-card rounded-3xl p-6 sm:p-7">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-medium text-blue-600">Partner Simulator</p>
                <h2 className="mt-1.5 text-2xl font-semibold text-[#131418] display-tracking">
                  Estimate quarterly payout
                </h2>
              </div>
              <DesignGrowthIllustration className="h-14 w-14 shrink-0" />
            </div>

            <div className="mt-5 space-y-4">
              <div className="clean-skeuo-well rounded-2xl p-4">
                <div className="flex justify-between text-xs sm:text-sm font-medium">
                  <span className="text-[#5c5852]">Launches / Quarter</span>
                  <span className="font-mono text-[#131418]">{dealsPerQuarter} deals</span>
                </div>
                <input
                  type="range"
                  min={1}
                  max={10}
                  value={dealsPerQuarter}
                  onChange={(e) => setDealsPerQuarter(Number(e.target.value))}
                  className="mt-2.5 w-full accent-blue-600 cursor-pointer"
                />
              </div>

              <div className="clean-skeuo-well rounded-2xl p-4">
                <div className="flex justify-between text-xs sm:text-sm font-medium">
                  <span className="text-[#5c5852]">Avg Deal Value (USD)</span>
                  <span className="font-mono text-[#131418]">
                    ${avgDealValue.toLocaleString()}
                  </span>
                </div>
                <input
                  type="range"
                  min={2000}
                  max={15000}
                  step={500}
                  value={avgDealValue}
                  onChange={(e) => setAvgDealValue(Number(e.target.value))}
                  className="mt-2.5 w-full accent-blue-600 cursor-pointer"
                />
              </div>
            </div>

            <div className="mt-6 rounded-2xl bg-[#0e1118] text-white p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="text-xs text-slate-400">
                  Payout ({Math.round(partnerRate * 100)}% Tier)
                </p>
                <p className="mt-0.5 text-2xl sm:text-3xl font-semibold tabular-nums">
                  ${quarterlyEarnings.toLocaleString()} / qtr
                </p>
              </div>
              <MagneticButton href="/contact?service=partner" variant="white" size="md">
                <span>Apply Now</span>
                <ArrowUpRight className="h-4 w-4" />
              </MagneticButton>
            </div>
          </div>

          <div className="lg:col-span-6 space-y-3.5">
            {[
              {
                title: "White-Label Co-Branding",
                desc: "Present live demos under your agency deck with zero Vexvit branding in client builds.",
              },
              {
                title: "Dedicated Solutions Architect",
                desc: "Join client discovery calls with our technical leads to scope accurate timelines.",
              },
              {
                title: "Recurring Care Revenue Share",
                desc: "Earn ongoing commissions when clients stay on monthly maintenance or cloud retainers.",
              },
            ].map((perk) => (
              <div key={perk.title} className="clean-skeuo-card rounded-2xl p-5">
                <div className="flex items-start gap-3">
                  <Check className="h-4 w-4 text-emerald-600 shrink-0 mt-1" />
                  <div>
                    <h3 className="text-base font-semibold text-[#131418]">
                      {perk.title}
                    </h3>
                    <p className="mt-1 text-xs sm:text-sm text-[#5c5852]">
                      {perk.desc}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
