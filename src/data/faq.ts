export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: "How fast can we launch a white-label suite under our own brand?",
    answer:
      "Core verticals like Food, Home Services, Taxi, Quick Commerce, and Pharmacy typically go from brand onboarding to store-ready builds in 5–10 business days. Multi-vertical Super App deployments take 10–14 days depending on payment gateway and custom feature scope.",
  },
  {
    question: "Do we get full ownership, custom branding, and source code access?",
    answer:
      "Yes. Every white-label ecosystem is deployed under your company name, logo, typography, domain, and Apple/Google developer accounts. Source code licensing and custom repository handover options are available across all tiers.",
  },
  {
    question: "Can we modify a ready-to-launch platform or add custom AI features?",
    answer:
      "Absolutely. You can start with our proven Customer, Partner, and Admin architecture and layer bespoke UI changes, local payment/SMS gateways, ERP sync, or custom AI copilots without rebuilding the core foundation.",
  },
  {
    question: "Who handles App Store publishing, cloud setup, and post-launch support?",
    answer:
      "Our in-house engineering pod handles AWS/cloud provisioning, SSL & domain setup, Play Store & App Store submission reviews, and ongoing maintenance retainers covering OS updates, security patches, and new feature sprints.",
  },
  {
    question: "How does Vexvit price projects—fixed packages or custom scope?",
    answer:
      "Because requirements vary from a single-vertical MVP to a multi-city Super App or bespoke AI platform, we provide transparent scope estimates via our interactive configurator followed by a fixed milestone proposal after a 30-minute live demo.",
  },
];

export const PROCESS_STEPS = [
  {
    step: "01",
    title: "Pick a Suite or Share Your Idea",
    duration: "Day 1",
    description:
      "Choose from our 8 battle-tested white-label platforms or scope a custom web, mobile, or AI product using our interactive configurator.",
    tags: ["Scope Alignment", "Architecture Blueprint", "Fixed Milestones"],
  },
  {
    step: "02",
    title: "Test-Drive the Live Ecosystem",
    duration: "Day 2",
    description:
      "Experience the Customer App, Partner/Driver App, and Admin Command Center firsthand in a guided interactive demo tailored to your market.",
    tags: ["Customer UX", "Partner Ops", "Admin Telemetry"],
  },
  {
    step: "03",
    title: "White-Label & Custom Engineering",
    duration: "Days 3–9",
    description:
      "We apply your brand identity, local currency/tax rules, payment gateways, and any custom modules or AI automations with iterative staging builds.",
    tags: ["Brand System", "Gateway Integration", "QA & Load Testing"],
  },
  {
    step: "04",
    title: "Store Launch & Ongoing Growth",
    duration: "Day 10+",
    description:
      "We deploy your cloud backend, publish to Apple App Store & Google Play, and stay onboard with proactive monitoring, updates, and growth sprints.",
    tags: ["Store Publishing", "Cloud Auto-Scale", "Dedicated Engineering Pod"],
  },
];
