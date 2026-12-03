import React from "react";
import { HeroLaptopBand } from "@/components/sections/HeroLaptopBand";
import { EcosystemWalkthroughSection } from "@/components/sections/EcosystemWalkthroughSection";
import { SuitesBentoSection } from "@/components/sections/SuitesBentoSection";
import { ServicesKineticSection } from "@/components/sections/ServicesKineticSection";
import { ProcessTimelineSection } from "@/components/sections/ProcessTimelineSection";
import { WorkShowcaseSection } from "@/components/sections/WorkShowcaseSection";
import { ScopeEstimatorAndFaqSection } from "@/components/sections/ScopeEstimatorAndFaqSection";

export default function HomePage() {
  return (
    <>
      <HeroLaptopBand />
      <SuitesBentoSection />
      <EcosystemWalkthroughSection />
      <ServicesKineticSection />
      <ProcessTimelineSection />
      <WorkShowcaseSection />
      <ScopeEstimatorAndFaqSection />
    </>
  );
}
