export interface EngineeringService {
  id: string;
  index: string;
  title: string;
  tagline: string;
  description: string;
  stack: string[];
  deliverables: string[];
  typicalTimeline: string;
}

export const ENGINEERING_SERVICES: EngineeringService[] = [
  {
    id: "web",
    index: "01",
    title: "Custom Web Platforms & SaaS",
    tagline: "Next.js App Router, high-craft interactive UI & enterprise portals.",
    description:
      "From conversion-engineered marketing flagships with GSAP/WebGL motion to multi-tenant SaaS dashboards, B2B marketplaces, and headless e-commerce engines.",
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Node.js", "PostgreSQL"],
    deliverables: [
      "Component Design System & Responsive Architecture",
      "SEO, Edge Caching & Core Web Vitals Optimization",
      "Role-Based Dashboards, Billing & Webhooks",
    ],
    typicalTimeline: "3–8 Weeks",
  },
  {
    id: "mobile",
    index: "02",
    title: "Mobile App Engineering (iOS & Android)",
    tagline: "Fluid 60fps cross-platform & native consumer ecosystems.",
    description:
      "Production mobile apps engineered with Flutter or React Native—featuring offline sync, real-time WebSocket maps, push notifications, and seamless store compliance.",
    stack: ["Flutter", "React Native", "Swift", "Kotlin", "Firebase", "Mapbox"],
    deliverables: [
      "Customer, Partner & Driver Companion Apps",
      "Apple App Store & Google Play Publishing",
      "Biometric Auth, Wallets & Deep Linking",
    ],
    typicalTimeline: "4–10 Weeks",
  },
  {
    id: "ai",
    index: "03",
    title: "AI, Agents & Machine Learning",
    tagline: "Workflow automation, RAG assistants & predictive intelligence.",
    description:
      "Embed practical AI into your product—custom knowledge copilots, automated document/image verification, smart support routing, and demand forecasting.",
    stack: ["OpenAI / Gemini", "Python", "FastAPI", "pgvector", "LangGraph", "Eval Suites"],
    deliverables: [
      "Grounded RAG Knowledge & Chat Copilots",
      "OCR / Vision Verification & Scoring Pipelines",
      "Guardrails, Telemetry & Cost Optimization",
    ],
    typicalTimeline: "2–6 Weeks",
  },
  {
    id: "cloud",
    index: "04",
    title: "Cloud Infrastructure & DevOps",
    tagline: "Zero-downtime AWS, Vercel & containerized CI/CD architecture.",
    description:
      "Hardened infrastructure built for traffic spikes—automated pipelines, auto-scaling clusters, observability alerts, and multi-region database backups.",
    stack: ["AWS", "Docker", "Kubernetes", "Terraform", "Vercel", "GitHub Actions"],
    deliverables: [
      "Automated Staging & Production CI/CD",
      "Monitoring, Error Tracing & Auto-Scaling",
      "Security Audits & Zero-Downtime Migrations",
    ],
    typicalTimeline: "1–3 Weeks",
  },
  {
    id: "blockchain",
    index: "05",
    title: "Blockchain & Web3 Systems",
    tagline: "Auditable smart contracts, tokenization & wallet integrations.",
    description:
      "Decentralized workflows where trust and transparency matter—escrow contracts, supply-chain provenance ledgers, and non-custodial wallet onboarding.",
    stack: ["Solidity", "EVM", "Wagmi", "Viem", "IPFS", "Smart Contract Audits"],
    deliverables: [
      "Custom Smart Contracts & Unit Test Suites",
      "Web3 Wallet Auth & On-Chain Indexing",
      "Escrow, Loyalty Token & Ledger Dashboards",
    ],
    typicalTimeline: "3–7 Weeks",
  },
  {
    id: "design",
    index: "06",
    title: "Product UI/UX, Motion & Growth",
    tagline: "Design systems, kinetic interfaces & technical SEO engines.",
    description:
      "We pair simple, high-clarity typography with purposeful micro-interactions, interactive prototypes, and full-funnel SEO + acquisition campaigns.",
    stack: ["Figma", "Motion", "GSAP", "Three.js", "Technical SEO", "Analytics"],
    deliverables: [
      "Figma Design Tokens & Interactive Prototypes",
      "Custom Motion & Scroll Choreography",
      "Technical SEO, Schema & Conversion Tracking",
    ],
    typicalTimeline: "2–4 Weeks",
  },
  {
    id: "support",
    index: "07",
    title: "Dedicated Care & Scaling Retainers",
    tagline: "In-house engineers keeping your stack fast, patched & evolving.",
    description:
      "Post-launch SLA monitoring, OS/SDK upgrades, feature sprints, and performance tuning by our dedicated in-house engineering pod—never an outsourced call center.",
    stack: ["24/7 Uptime", "Sentry", "SDK Upgrades", "Feature Sprints", "SLA Support"],
    deliverables: [
      "Proactive Crash & Latency Monitoring",
      "Monthly Security & Store Compliance Updates",
      "Dedicated Slack Channel & Sprint Velocity",
    ],
    typicalTimeline: "Ongoing",
  },
];
