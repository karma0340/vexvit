import React from "react";
import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { SuitesBentoSection } from "@/components/sections/SuitesBentoSection";
import { ProcessTimelineSection } from "@/components/sections/ProcessTimelineSection";

export const metadata: Metadata = {
  title: "White-Label App Suites",
  description:
    "Explore 8 production-tested white-label ecosystems: Food Delivery, Ride & Taxi, Quick Commerce, Pharmacy, Home Services, Hotel Stays, Super App, and AI.",
  alternates: { canonical: "/products" },
};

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
