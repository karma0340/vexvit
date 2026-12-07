import React from "react";
import type { Metadata } from "next";
import { ArrowUpRight, Code2, Cpu, ShieldCheck, Users } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { BRAND_CONTACT } from "@/data/navigation";
import { RiveScene } from "@/components/rive/RiveScene";

export const metadata: Metadata = {
  title: "About Vexvit Engineering Studio",
  description:
    "Meet the in-house product engineering studio shipping white-label platforms and bespoke AI, Web, Mobile & Cloud systems.",
  alternates: { canonical: "/about" },
};

const PILLARS = [
  {
    icon: Users,
    title: "In-House Product Pod",
    desc: "Designers, frontend/mobile engineers, QA testers, and DevOps architects collaborating under one roof.",
  },
  {
    icon: Code2,
    title: "Speed Without Shortcuts",
    desc: "Reusable white-label engines cut months off go-live timelines while keeping clean TypeScript and Flutter codebases.",
  },
  {
    icon: Cpu,
    title: "AI-First Execution",
    desc: "From RAG copilots to automated dispatch and document verification, intelligence is built into the workflow.",
  },
  {
    icon: ShieldCheck,
    title: "Long-Term Ownership",
    desc: "Deploy to your own cloud, App Store, and Play Store accounts with full source-code flexibility and SLA care.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Studio"
        title="Enterprise polish at startup velocity."
        description="Vexvit pairs battle-tested white-label platform architecture with a full-stack custom engineering studio operating globally."
        backHref="/"
        backLabel="Back to home"
      />

      <section className="bg-[#f5efe6] text-[#131418] py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="clean-skeuo-card rounded-3xl p-6"
                >
                  <div className="clean-skeuo-well flex h-10 w-10 items-center justify-center rounded-xl text-blue-600">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h2 className="mt-4 text-lg font-semibold text-[#131418] display-tracking">
                    {pillar.title}
                  </h2>
                  <p className="mt-1.5 text-xs sm:text-sm text-[#5c5852] leading-relaxed">
                    {pillar.desc}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="rounded-3xl bg-[#0e1118] text-white p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="h-16 w-16 rounded-2xl bg-white/[0.05] overflow-hidden shrink-0">
                <RiveScene
                  src="/rive/rocket-demo.riv"
                  artboard="New Artboard"
                  animations="Animation 1"
                  fit="contain"
                />
              </div>
              <div>
                <p className="text-xs text-slate-400">{BRAND_CONTACT.location}</p>
                <h3 className="mt-1 text-xl sm:text-2xl font-semibold display-tracking">
                  Meet the engineering pod behind your launch.
                </h3>
              </div>
            </div>
            <MagneticButton href="/contact" variant="white" size="lg">
              <span>Book Architecture Call</span>
              <ArrowUpRight className="h-4 w-4" />
            </MagneticButton>
          </div>
        </div>
      </section>
    </>
  );
}
