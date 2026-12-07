import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { ENGINEERING_SERVICES } from "@/data/services";
import { PageHero } from "@/components/ui/PageHero";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { InteractiveGridBg } from "@/components/backgrounds/InteractiveGridBg";
import { SERVICE_ILLUSTRATIONS } from "@/components/illustrations/StudioIllustrations";

export const metadata: Metadata = {
  title: "Custom Web, Mobile, AI & Cloud Engineering",
  description:
    "In-house designers, Flutter & React Native engineers, AI architects, and AWS DevOps leads building bespoke platforms.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Custom Engineering Studio"
        title="Full-stack web, mobile, AI & cloud."
        description="In-house designers, mobile engineers, AI architects, and DevOps leads building custom software tailored to your roadmap."
        backHref="/"
        backLabel="Back to home"
        backgroundVariant="grid"
      >
        <MagneticButton href="/contact" variant="white" size="lg">
          <span>Scope Custom Project</span>
          <ArrowUpRight className="h-4 w-4" />
        </MagneticButton>
      </PageHero>

      <section className="relative bg-[#f5efe6] text-[#131418] py-12 sm:py-16 overflow-hidden">
        <InteractiveGridBg variant="light" />

        <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 grid grid-cols-1 md:grid-cols-2 gap-5">
          {ENGINEERING_SERVICES.map((service) => {
            const SvgIllustration = SERVICE_ILLUSTRATIONS[service.id];
            return (
              <div key={service.id} id={service.id} className="scroll-mt-24">
                <SpotlightCard variant="skeuo" className="h-full p-6">
                  <div className="flex h-full flex-col justify-between gap-4">
                    <div>
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <div className="flex items-center gap-2 text-xs text-[#5c5852]">
                            <span className="font-mono text-blue-600">
                              {service.index}
                            </span>
                            <span>·</span>
                            <span>{service.typicalTimeline}</span>
                          </div>
                          <h2 className="mt-2.5 text-xl font-semibold text-[#131418] display-tracking">
                            {service.title}
                          </h2>
                        </div>
                        {SvgIllustration && (
                          <div className="h-16 w-16 shrink-0 rounded-2xl bg-[#f5efe6] p-2 flex items-center justify-center">
                            <SvgIllustration className="h-12 w-12" />
                          </div>
                        )}
                      </div>

                      <p className="mt-2 text-sm text-[#5c5852] leading-relaxed">
                        {service.description}
                      </p>

                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {service.stack.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-full bg-[#f5efe6] px-2.5 py-0.5 text-[11px] font-medium text-[#131418]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      <ul className="mt-4 space-y-2">
                        {service.deliverables.map((d) => (
                          <li
                            key={d}
                            className="flex items-start gap-2 text-xs sm:text-sm text-[#3a3733]"
                          >
                            <Check className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                            <span>{d}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="pt-3 border-t border-black/[0.06]">
                      <Link
                        href={`/contact?service=${service.id}`}
                        className="inline-flex items-center gap-1 text-xs font-medium text-blue-600 hover:text-blue-500"
                      >
                        <span>Scope {service.title.split("&")[0].trim()}</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </div>
                </SpotlightCard>
              </div>
            );
          })}
        </div>
      </section>
    </>
  );
}
