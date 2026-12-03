import React from "react";
import { HeroSection } from "@/components/sections/HeroSection";
import { ProofMarqueeSection } from "@/components/sections/ProofMarqueeSection";
import { EcosystemWalkthroughSection } from "@/components/sections/EcosystemWalkthroughSection";
import { SuitesBentoSection } from "@/components/sections/SuitesBentoSection";
import { ServicesKineticSection } from "@/components/sections/ServicesKineticSection";
import { ProcessTimelineSection } from "@/components/sections/ProcessTimelineSection";
import { WorkShowcaseSection } from "@/components/sections/WorkShowcaseSection";
import { ScopeEstimatorAndFaqSection } from "@/components/sections/ScopeEstimatorAndFaqSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ProofMarqueeSection />
      <EcosystemWalkthroughSection />
      <SuitesBentoSection />
      <ServicesKineticSection />
      <ProcessTimelineSection />
      <WorkShowcaseSection />
      <ScopeEstimatorAndFaqSection />
    </>
  );
}
