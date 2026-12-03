import React from "react";
import { PageHero } from "@/components/ui/PageHero";
import { SuitesBentoSection } from "@/components/sections/SuitesBentoSection";
import { ProcessTimelineSection } from "@/components/sections/ProcessTimelineSection";

export default function ProductsPage() {
  return (
    <>
      <PageHero
        eyebrow="White-Label Product Ecosystems"
        title="Eight production-tested platforms ready for your brand."
        description="Launch food delivery, ride-hailing, quick commerce, pharmacy, home services, hotel booking, an all-in-one super app, or a custom AI platform—complete with customer, partner, and admin surfaces."
        backHref="/"
        backLabel="Back to home"
      />
      <SuitesBentoSection />
      <ProcessTimelineSection />
    </>
  );
}
