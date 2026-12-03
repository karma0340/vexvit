import React, { Suspense } from "react";
import { PageHero } from "@/components/ui/PageHero";
import { ContactStudioClient } from "@/components/sections/ContactStudioClient";

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Demo & Project Studio"
        title="Book a live walkthrough or scope a custom build."
        description="Pick a ready-to-launch suite or custom engineering capability below—we'll prepare a live sandbox demo tailored to your workflow."
        backHref="/"
        backLabel="Back to home"
        backgroundVariant="ripple"
      />
      <Suspense
        fallback={
          <div className="py-24 text-center text-sm text-slate-500">
            Loading configurator...
          </div>
        }
      >
        <ContactStudioClient />
      </Suspense>
    </>
  );
}
