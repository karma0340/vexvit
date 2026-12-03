export interface NavItem {
  label: string;
  href: string;
  badge?: string;
  description?: string;
}

export const SUITE_NAV_ITEMS: NavItem[] = [
  {
    label: "All-in-One Super App",
    href: "/products/all-in-one",
    badge: "Flagship",
    description: "Unified food, ride-hailing, quick commerce, home services & wallet.",
  },
  {
    label: "Vexvit Food",
    href: "/products/food",
    description: "Multi-restaurant ordering, merchant kitchen tablet & live courier tracking.",
  },
  {
    label: "Vexvit Ride & Taxi",
    href: "/products/taxi",
    description: "Rider, driver & fleet dispatch with surge zones and live GPS.",
  },
  {
    label: "Vexvit Quick Commerce",
    href: "/products/quick-commerce",
    description: "10-minute dark-store grocery & daily essentials delivery stack.",
  },
  {
    label: "Vexvit Pharmacy",
    href: "/products/pharmacy",
    description: "Rx prescription upload, chemist verification & cold-chain dispatch.",
  },
  {
    label: "Vexvit Home Services",
    href: "/products/services",
    description: "On-demand booking for plumbers, electricians, cleaners & technicians.",
  },
  {
    label: "Vexvit Stays & Hotels",
    href: "/products/hotels",
    description: "Room inventory, dynamic pricing, instant booking & host portal.",
  },
  {
    label: "AI Custom Studio",
    href: "/products/ai-custom",
    badge: "Custom",
    description: "Bespoke LLM copilots, computer vision & automated workflow engines.",
  },
];

export const SERVICE_NAV_ITEMS: NavItem[] = [
  {
    label: "Custom Web Platforms",
    href: "/services#web",
    description: "Next.js, React, headless commerce & high-load SaaS dashboards.",
  },
  {
    label: "Native & Cross-Platform Apps",
    href: "/services#mobile",
    description: "Flutter, React Native, Swift & Kotlin apps built for App Store scale.",
  },
  {
    label: "AI & ML Engineering",
    href: "/services#ai",
    description: "RAG agents, predictive analytics, vision & workflow automation.",
  },
  {
    label: "Cloud, DevOps & Blockchain",
    href: "/services#cloud",
    description: "AWS/Vercel CI/CD, Kubernetes, smart contracts & immutable ledgers.",
  },
  {
    label: "Product Design & Growth",
    href: "/services#design",
    description: "UI/UX systems, motion craft, technical SEO & performance marketing.",
  },
];

export const PRIMARY_LINKS = [
  { label: "Work", href: "/work" },
  { label: "Partner", href: "/partner" },
  { label: "About", href: "/about" },
  { label: "Careers", href: "/careers" },
];

export const BRAND_CONTACT = {
  brand: "Vexvit",
  legal: "Vexvit Digital Systems",
  tagline: "Launch-ready product ecosystems & bespoke software engineering.",
  email: "hello@vexvit.com",
  supportEmail: "support@vexvit.com",
  phone: "+91 76918 10506",
  altPhone: "+91 63750 95971",
  location: "Vijay Nagar, Indore · Remote Worldwide",
};
