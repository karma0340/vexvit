"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";
import { RiveScene } from "@/components/rive/RiveScene";

gsap.registerPlugin(ScrollTrigger);

const HIDDEN_RIVE_NODES = [
  "about",
  "contacts",
  "pricing",
  "partners",
  "sign in",
];

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const { scrollTo } = useSmoothScroll();
  const [siteIndex, setSiteIndex] = useState<number>(1);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced || !sectionRef.current || !stageRef.current) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top top",
        end: "bottom top",
        scrub: true,
        onUpdate: (self) => {
          const nextSite = self.progress > 0.3 ? 2 : 1;
          setSiteIndex((prev) => (prev === nextSite ? prev : nextSite));
        },
      });

      gsap.to(stageRef.current, {
        y: 30,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const riveNumberInputs = useMemo(
    () => ({ "site number": siteIndex, pages: siteIndex }),
    [siteIndex]
  );

  return (
    <section
      ref={sectionRef}
      className="relative min-h-[92svh] bg-[#060919] text-white pt-24 pb-10 sm:pt-28 sm:pb-12 flex flex-col justify-between overflow-hidden"
    >
      {/* Clean deep-blue ambient background matching the isometric laptop scene */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_70%_at_75%_50%,rgba(29,78,216,0.28),transparent_70%)]"
      />

      <div className="relative z-10 mx-auto my-auto max-w-6xl w-full px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Clean Editorial Copy */}
          <div className="lg:col-span-6 space-y-5 relative z-20">
            <p className="text-xs sm:text-sm font-medium text-blue-400">
              White-label suites & custom engineering
            </p>

            <h1 className="text-4xl sm:text-5xl lg:text-[3.4rem] font-semibold text-white display-tracking leading-[1.06]">
              Launch digital platforms in days, not months.
            </h1>

            <p className="text-sm sm:text-base text-slate-300/90 max-w-lg leading-relaxed">
              Deploy branded Food, Taxi, Quick Commerce, Pharmacy, Services,
              Hotels & Super Apps—or build custom Web, Mobile, Cloud, and AI
              systems with our in-house team.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <MagneticButton
                onClick={() => scrollTo("#suites")}
                variant="white"
                size="lg"
              >
                <span>Explore 8 Suites</span>
                <ArrowUpRight className="h-4 w-4" />
              </MagneticButton>

              <MagneticButton
                onClick={() => scrollTo("#estimator")}
                variant="spatial"
                size="lg"
              >
                <span>Estimate Build</span>
              </MagneticButton>
            </div>
          </div>

          {/* Right Isometric Laptop & Server Rive Stage (cropped/masked cleanly away from left fake text) */}
          <div ref={stageRef} className="lg:col-span-6 relative">
            <div
              className="relative h-[300px] sm:h-[380px] lg:h-[440px] w-full overflow-hidden rounded-3xl"
              style={{
                maskImage:
                  "radial-gradient(ellipse 88% 84% at 58% 54%, black 58%, transparent 100%)",
                WebkitMaskImage:
                  "radial-gradient(ellipse 88% 84% at 58% 54%, black 58%, transparent 100%)",
              }}
            >
              {/* Scale & shift canvas right/down so ONLY the isometric laptop, coffee & server appear */}
              <div className="absolute -inset-y-12 -left-[58%] -right-6 sm:-left-[52%] lg:-left-[56%]">
                <RiveScene
                  src="/rive/websites-switch.riv"
                  artboard="Websites Switch "
                  stateMachine="State Machine 1"
                  numberInputs={riveNumberInputs}
                  hideNodes={HIDDEN_RIVE_NODES}
                  fit="cover"
                  alignment="bottomRight"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Smooth curved transition into Warm Sand section */}
      <div
        aria-hidden="true"
        className="relative z-10 mt-6 h-6 w-full rounded-t-[32px] bg-[#f5efe6]"
      />
    </section>
  );
}
