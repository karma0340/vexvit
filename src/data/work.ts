export interface CaseStudy {
  slug: string;
  client: string;
  sector: "E-Commerce" | "Hospitality" | "Healthcare" | "Enterprise" | "Lifestyle";
  headline: string;
  summary: string;
  impactMetric: string;
  impactLabel: string;
  deliverables: string[];
  stack: string[];
  accent: string;
  year: string;
}

export const CASE_STUDIES: CaseStudy[] = [
  {
    slug: "galileo-commerce",
    client: "Galileo Luggage",
    sector: "E-Commerce",
    headline: "Headless D2C luggage flagship with 360° variant explorer.",
    summary:
      "Rebuilt a slow storefront into an ultra-fast Next.js commerce flagship with instant variant switching, bundle pricing, and streamlined mobile checkout.",
    impactMetric: "+44%",
    impactLabel: "Mobile checkout conversion",
    deliverables: ["D2C Web Storefront", "Inventory & Order Sync", "Checkout Optimization"],
    stack: ["Next.js", "Tailwind", "Node.js", "Stripe / Razorpay"],
    accent: "from-indigo-500/20 via-violet-500/10 to-transparent",
    year: "2026",
  },
  {
    slug: "ginni-hospitality",
    client: "Ginni Kanha Resort",
    sector: "Hospitality",
    headline: "Direct stay booking engine eliminating third-party OTA commissions.",
    summary:
      "Designed a serene editorial booking platform with real-time cottage availability, seasonal tariff rules, and instant WhatsApp concierge confirmation.",
    impactMetric: "3.2×",
    impactLabel: "Direct bookings growth",
    deliverables: ["Booking Engine", "Host Calendar Portal", "Editorial Brand UI"],
    stack: ["React", "Next.js", "Supabase", "Motion"],
    accent: "from-emerald-500/20 via-teal-500/10 to-transparent",
    year: "2026",
  },
  {
    slug: "pawas-healthcare",
    client: "Pawas Skin & Wellness",
    sector: "Healthcare",
    headline: "Tele-dermatology patient portal & prescription follow-up suite.",
    summary:
      "Built a calm, high-trust appointment and treatment-tracking web + mobile flow with automated follow-up reminders and digital prescription records.",
    impactMetric: "94%",
    impactLabel: "Patient re-booking rate",
    deliverables: ["Patient Booking Portal", "Doctor Schedule Console", "Automated Reminders"],
    stack: ["Flutter", "Next.js", "PostgreSQL", "AWS"],
    accent: "from-cyan-500/20 via-sky-500/10 to-transparent",
    year: "2025",
  },
  {
    slug: "mech81-enterprise",
    client: "Mech81 Auto Supply",
    sector: "Enterprise",
    headline: "B2B spare-parts marketplace & dealer dispatch API.",
    summary:
      "Engineered a multi-vendor automotive parts catalog with VIN/part-number fuzzy search, tiered dealer pricing, and real-time warehouse dispatch tracking.",
    impactMetric: "18,000+",
    impactLabel: "Indexed active SKUs",
    deliverables: ["B2B Marketplace", "Dealer Portal", "ERP Inventory Sync"],
    stack: ["Next.js", "Node.js", "MongoDB", "Elastic Search"],
    accent: "from-amber-500/20 via-orange-500/10 to-transparent",
    year: "2025",
  },
  {
    slug: "aurabotanik-lifestyle",
    client: "AuraBotanik Interiors",
    sector: "Lifestyle",
    headline: "Interactive lookbook & room-by-room textile configurator.",
    summary:
      "Crafted a tactile visual catalog featuring smooth scroll storytelling, swatch previews, and instant trade-quote generation for interior architects.",
    impactMetric: "1.1s",
    impactLabel: "Median LCP load speed",
    deliverables: ["Interactive Lookbook", "Trade Quote Builder", "CMS Studio"],
    stack: ["Next.js", "GSAP", "Lenis", "Tailwind"],
    accent: "from-rose-500/20 via-pink-500/10 to-transparent",
    year: "2026",
  },
  {
    slug: "finsoft-api",
    client: "FinSoft API Platform",
    sector: "Enterprise",
    headline: "Developer-first fintech verification & ledger gateway.",
    summary:
      "Architected a high-throughput API dashboard with live webhook logs, sandbox key rotation, and sub-second settlement status telemetry.",
    impactMetric: "99.98%",
    impactLabel: "Verified API uptime",
    deliverables: ["Developer Console", "Live Webhook Inspector", "Docs & SDKs"],
    stack: ["TypeScript", "Next.js", "AWS", "Redis"],
    accent: "from-violet-500/20 via-indigo-500/10 to-transparent",
    year: "2026",
  },
];
