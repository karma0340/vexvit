import React, { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { PRODUCT_SUITES, getSuiteBySlug } from "@/data/products";
import { PageHero } from "@/components/ui/PageHero";
import { SuiteDetailClient } from "@/components/sections/SuiteDetailClient";
import { MagneticButton } from "@/components/ui/MagneticButton";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const suite = getSuiteBySlug(slug);
  if (!suite) return {};
  return {
    title: `${suite.name} — White-Label ${suite.category} Suite`,
    description: suite.summary,
    alternates: { canonical: `/products/${suite.slug}` },
    openGraph: {
      title: `${suite.name} | Vexvit`,
      description: suite.tagline,
    },
  };
}

export function generateStaticParams() {
  return PRODUCT_SUITES.map((suite) => ({ slug: suite.slug }));
}

async function ProductDetailContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const suite = getSuiteBySlug(slug);

  if (!suite) {
    notFound();
  }

  return (
    <>
      <PageHero
        eyebrow={`${suite.category} Suite · Launch in ${suite.launchTime}`}
        title={suite.name}
        description={suite.summary}
        backHref="/products"
        backLabel="All product suites"
      >
        <div className="flex flex-wrap items-center gap-3">
          <MagneticButton
            href={`/contact?suite=${suite.slug}`}
            variant="white"
            size="lg"
          >
            <span>Request {suite.shortName} Demo</span>
            <ArrowUpRight className="h-4 w-4" />
          </MagneticButton>
          <div className="flex flex-wrap gap-2">
            {suite.platforms.map((platform) => (
              <span
                key={platform}
                className="rounded-full border border-white/12 bg-white/[0.04] px-3 py-1.5 text-xs font-mono text-slate-300"
              >
                {platform}
              </span>
            ))}
          </div>
        </div>
      </PageHero>
      <SuiteDetailClient suite={suite} />
    </>
  );
}

export default function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#0e1118] text-slate-300 flex items-center justify-center text-sm">
          Loading suite details...
        </div>
      }
    >
      <ProductDetailContent params={params} />
    </Suspense>
  );
}
