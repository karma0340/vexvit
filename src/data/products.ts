export type SuiteCategory = "Super App" | "Commerce" | "Mobility" | "Services" | "AI";

export interface SuiteMockupPanel {
  role: "customer" | "partner" | "admin";
  label: string;
  headline: string;
  metrics: { label: string; value: string }[];
  highlights: string[];
  accentColor: string;
}

export interface ProductSuite {
  slug: string;
  name: string;
  shortName: string;
  category: SuiteCategory;
  tagline: string;
  summary: string;
  launchTime: string;
  platforms: string[];
  badge?: string;
  illustration?: string;
  riveAsset?: {
    src: string;
    artboard?: string;
    stateMachine?: string;
    animations?: string;
  };
  features: string[];
  deliverables: string[];
  panels: SuiteMockupPanel[];
}

export const PRODUCT_SUITES: ProductSuite[] = [
  {
    slug: "all-in-one",
    name: "Vexvit All-in-One Super App",
    shortName: "Super App",
    category: "Super App",
    tagline: "Five on-demand verticals inside one unified customer wallet.",
    summary:
      "Combine food delivery, ride-hailing, quick commerce, home services, and hotel stays in a single super-app ecosystem with shared authentication, loyalty, and unified settlement.",
    launchTime: "10–14 Days",
    platforms: ["iOS App", "Android App", "Partner Apps", "Command Admin"],
    badge: "Flagship",
    illustration: "/illustrations/glass-rocket.png",
    features: [
      "Single Sign-On & Unified Digital Wallet",
      "Cross-Vertical Loyalty Points & Promo Engine",
      "Multi-Zone Geofencing & Surge Rules",
      "Real-Time Socket Dispatch & Live GPS",
    ],
    deliverables: [
      "Customer App (iOS & Android)",
      "Multi-Role Vendor & Driver Suite",
      "Central Operations & Payout Admin",
      "Source Code + Store Deployment",
    ],
    panels: [
      {
        role: "customer",
        label: "Customer App",
        headline: "Unified Home Feed & One-Tap Wallet",
        metrics: [
          { label: "Wallet Balance", value: "$148.50" },
          { label: "Active Orders", value: "2 Live" },
        ],
        highlights: [
          "Switch Food, Rides, Groceries, Home Pros & Stays seamlessly",
          "Unified cart & instant split-checkout",
          "Live map tracking across every vertical",
        ],
        accentColor: "#6366f1",
      },
      {
        role: "partner",
        label: "Partner / Driver",
        headline: "Smart Dispatch & Instant Payout Queue",
        metrics: [
          { label: "Today Earnings", value: "$214.00" },
          { label: "Acceptance Rate", value: "98.4%" },
        ],
        highlights: [
          "Auto-routed nearest jobs with turn-by-turn navigation",
          "Toggle shift status & surge heatmaps",
          "Automated daily ledger & bank payout requests",
        ],
        accentColor: "#10b981",
      },
      {
        role: "admin",
        label: "Admin Command",
        headline: "Citywide Telemetry & Commission Engine",
        metrics: [
          { label: "GMV (24h)", value: "$42,910" },
          { label: "SLA On-Time", value: "96.8%" },
        ],
        highlights: [
          "Configure zone polygons, commissions & surge multipliers",
          "Live fleet heatmap & SLA breach alerts",
          "GST/tax invoicing and merchant settlement automation",
        ],
        accentColor: "#8b5cf6",
      },
    ],
  },
  {
    slug: "food",
    name: "Vexvit Food Delivery",
    shortName: "Food",
    category: "Commerce",
    tagline: "Multi-restaurant ordering, kitchen KDS & hyperlocal courier dispatch.",
    summary:
      "Launch a full-scale restaurant marketplace with dynamic menus, modifier groups, POS/kitchen tablet alerts, and automated rider batching.",
    launchTime: "5–7 Days",
    platforms: ["iOS & Android", "Merchant Tablet", "Courier App", "Admin Web"],
    badge: "Popular",
    illustration: "/illustrations/food-delivery.png",
    features: [
      "Restaurant Menus, Add-ons & Prep Timers",
      "Batch Courier Assignment & Live Route ETA",
      "Scheduled Orders & Table Reservations",
      "Merchant Settlement & Promo Coupons",
    ],
    deliverables: [
      "Customer Ordering App",
      "Restaurant Merchant KDS App",
      "Delivery Partner App",
      "Super Admin & Zone Console",
    ],
    panels: [
      {
        role: "customer",
        label: "Customer App",
        headline: "Curated Discovery & Live Kitchen ETA",
        metrics: [
          { label: "Avg Delivery", value: "24 mins" },
          { label: "Order Status", value: "Cooking" },
        ],
        highlights: [
          "Smart cuisine filters, dietary tags & reorder in 1 tap",
          "Live courier pin with step-by-step kitchen progress",
          "Saved addresses, split tips & promo wallet",
        ],
        accentColor: "#f97316",
      },
      {
        role: "partner",
        label: "Merchant & Courier",
        headline: "Zero-Miss Kitchen Queue & Route Batching",
        metrics: [
          { label: "Prep Queue", value: "6 Active" },
          { label: "Courier ETA", value: "3 mins" },
        ],
        highlights: [
          "Instant sound alert for incoming orders & out-of-stock toggle",
          "Auto-printed thermal KOT receipts",
          "Multi-drop courier routing with proof-of-delivery photo",
        ],
        accentColor: "#10b981",
      },
      {
        role: "admin",
        label: "Admin Command",
        headline: "Commission Tiers & Peak-Hour Control",
        metrics: [
          { label: "Active Kitchens", value: "184" },
          { label: "Orders / Hr", value: "640" },
        ],
        highlights: [
          "Custom commission % per restaurant partner",
          "Rain/peak surge fee automation by polygon",
          "Instant refund, dispute & payout reconciliation",
        ],
        accentColor: "#6366f1",
      },
    ],
  },
  {
    slug: "taxi",
    name: "Vexvit Ride & Taxi",
    shortName: "Ride & Taxi",
    category: "Mobility",
    tagline: "On-demand cabs, bikes, airport transfers & fleet dispatch.",
    summary:
      "A low-latency ride-hailing suite with real-time WebSocket fare metering, multi-vehicle classes, SOS safety protocols, and fleet owner sub-dashboards.",
    launchTime: "7–10 Days",
    platforms: ["Rider App", "Driver App", "Fleet Portal", "Dispatch Admin"],
    illustration: "/illustrations/taxi-route.png",
    features: [
      "Instant Cab, Moto & Corporate Rides",
      "Dynamic Surge & Polygon Fare Matrix",
      "In-App Mask Calling, Chat & SOS Button",
      "Fleet Owner Vehicle & Earnings Tracking",
    ],
    deliverables: [
      "Passenger Booking App",
      "Driver Navigation & Earnings App",
      "Fleet Partner Web Portal",
      "Live Dispatch Control Tower",
    ],
    panels: [
      {
        role: "customer",
        label: "Rider App",
        headline: "Upfront Fares & Sub-Second Driver Match",
        metrics: [
          { label: "Pickup ETA", value: "2 mins" },
          { label: "Fare Lock", value: "$12.40" },
        ],
        highlights: [
          "Compare Sedan, Moto, XL & Rentals upfront",
          "Share live trip link with family & SOS trigger",
          "OTP ride verification & cashless auto-pay",
        ],
        accentColor: "#0ea5e9",
      },
      {
        role: "partner",
        label: "Driver App",
        headline: "Heatmap Demand Zones & Daily Cashout",
        metrics: [
          { label: "Trips Today", value: "19" },
          { label: "Online Hrs", value: "7.2h" },
        ],
        highlights: [
          "Voice-assisted trip alerts & preferred destination mode",
          "Live demand surge heatmap across city blocks",
          "Digital KYC document renewal reminders",
        ],
        accentColor: "#10b981",
      },
      {
        role: "admin",
        label: "Admin Command",
        headline: "Live Fleet Telemetry & Geofence Rules",
        metrics: [
          { label: "Drivers Online", value: "412" },
          { label: "Match Latency", value: "1.4s" },
        ],
        highlights: [
          "Airport queue zones & flat-rate corridor pricing",
          "Live trip replay & route deviation flags",
          "Automated weekly fleet owner settlements",
        ],
        accentColor: "#6366f1",
      },
    ],
  },
  {
    slug: "quick-commerce",
    name: "Vexvit Quick Commerce",
    shortName: "Quick Commerce",
    category: "Commerce",
    tagline: "10–15 minute dark-store grocery & daily essentials delivery.",
    summary:
      "Built for hyperlocal dark stores and retail chains—featuring real-time bin picking, SKU stock sync, rider slot routing, and cold-bag tracking.",
    launchTime: "7–10 Days",
    platforms: ["Shopper App", "Dark-Store Picker", "Rider App", "Inventory Admin"],
    badge: "High Demand",
    illustration: "/illustrations/quick-groceries.png",
    features: [
      "Dark-Store Radius & Instant Stock Sync",
      "Warehouse Bin-to-Bag Picker Flow",
      "Barcode Scan & Substitute Suggestions",
      "Subscription Milk/Essentials & Express Slots",
    ],
    deliverables: [
      "Consumer Quick-Cart App",
      "Dark-Store Picker & Packer App",
      "Hyperlocal Rider App",
      "Inventory & Margin Dashboard",
    ],
    panels: [
      {
        role: "customer",
        label: "Shopper App",
        headline: "12-Minute Cart Checkout & Smart Substitutes",
        metrics: [
          { label: "Delivery Promise", value: "12 mins" },
          { label: "SKUs Nearby", value: "4,200+" },
        ],
        highlights: [
          "Instant aisle search, combo bundles & reorder lists",
          "Live packing-to-doorstep progress bar",
          "One-tap substitute approval if an item runs out",
        ],
        accentColor: "#10b981",
      },
      {
        role: "partner",
        label: "Picker & Rider",
        headline: "90-Second Dark-Store Packing SLA",
        metrics: [
          { label: "Pick Speed", value: "78 sec" },
          { label: "Bag Seal", value: "Verified" },
        ],
        highlights: [
          "Aisle-sorted pick lists with barcode verification",
          "Automated handover pin between packer & rider",
          "Multi-order cluster delivery within 1.5 km radius",
        ],
        accentColor: "#6366f1",
      },
      {
        role: "admin",
        label: "Admin Command",
        headline: "SKU Velocity & Dark-Store Replenishment",
        metrics: [
          { label: "Fill Rate", value: "99.1%" },
          { label: "Avg Basket", value: "$26.80" },
        ],
        highlights: [
          "Low-stock triggers & supplier PO forecasting",
          "Store-level margin and spoilage analytics",
          "Dynamic minimum order & free-delivery thresholds",
        ],
        accentColor: "#8b5cf6",
      },
    ],
  },
  {
    slug: "pharmacy",
    name: "Vexvit Pharmacy & MedTech",
    shortName: "Pharmacy",
    category: "Commerce",
    tagline: "Prescription-verified medicine ordering & licensed chemist dispatch.",
    summary:
      "A compliant healthcare commerce platform supporting Rx photo uploads, pharmacist verification workflows, dosage refill reminders, and verified local chemist fulfillment.",
    launchTime: "7–10 Days",
    platforms: ["Patient App", "Pharmacist Portal", "Courier App", "Compliance Admin"],
    illustration: "/illustrations/pharmacy-care.png",
    features: [
      "Encrypted Rx Upload & Pharmacist Approval",
      "Salt/Generic Composition Search",
      "Recurring Monthly Refill Reminders",
      "Cold-Chain Batch & Expiry Tracking",
    ],
    deliverables: [
      "Patient Medicine App",
      "Licensed Chemist Verification Console",
      "Courier Verification App",
      "Compliance & Audit Admin",
    ],
    panels: [
      {
        role: "customer",
        label: "Patient App",
        headline: "Upload Rx & Track Verified Chemist Orders",
        metrics: [
          { label: "Rx Review", value: "< 4 mins" },
          { label: "Refill Alerts", value: "Active" },
        ],
        highlights: [
          "Snap prescription photo or search by composition",
          "Compare generic equivalents approved by pharmacist",
          "OTP-secured doorstep delivery & digital invoice",
        ],
        accentColor: "#06b6d4",
      },
      {
        role: "partner",
        label: "Chemist Portal",
        headline: "Digital Rx Sign-Off & Batch Allocation",
        metrics: [
          { label: "Pending Rx", value: "4" },
          { label: "Verified Today", value: "92" },
        ],
        highlights: [
          "Side-by-side Rx zoom & line-item cart builder",
          "Schedule-H drug flag & mandatory license stamp",
          "Batch expiry lock prevents near-expiry dispatch",
        ],
        accentColor: "#10b981",
      },
      {
        role: "admin",
        label: "Admin Command",
        headline: "Audit Logs & Chemist SLA Monitoring",
        metrics: [
          { label: "Verified Stores", value: "68" },
          { label: "Compliance", value: "100%" },
        ],
        highlights: [
          "Full audit trail of pharmacist approvals per order",
          "License expiry alerts across onboarded chemists",
          "Automated doctor tele-consult routing option",
        ],
        accentColor: "#6366f1",
      },
    ],
  },
  {
    slug: "services",
    name: "Vexvit Home Services",
    shortName: "Home Services",
    category: "Services",
    tagline: "On-demand booking for electricians, plumbers, cleaners & technicians.",
    summary:
      "Connect households and offices with background-verified service pros—complete with time-slot calendars, upfront rate cards, add-on estimates, and OTP job start/finish.",
    launchTime: "5–7 Days",
    platforms: ["Customer App", "Technician App", "Ops Admin"],
    illustration: "/illustrations/home-services.png",
    features: [
      "Category Rate Cards & Dynamic Add-On Quotes",
      "Technician Skill Matching & Slot Calendar",
      "Before/After Job Photo Verification",
      "Warranty Claims & Subscription Plans",
    ],
    deliverables: [
      "Customer Booking App",
      "Service Pro Field App",
      "Operations & Dispute Admin",
    ],
    panels: [
      {
        role: "customer",
        label: "Customer App",
        headline: "Transparent Rate Cards & Verified Pros",
        metrics: [
          { label: "Next Slot", value: "Today 2 PM" },
          { label: "Pro Rating", value: "4.9 ★" },
        ],
        highlights: [
          "Book AC repair, deep cleaning, plumbing or salon at home",
          "Approve spare-part add-ons digitally before work begins",
          "30-day service warranty badge inside order history",
        ],
        accentColor: "#6366f1",
      },
      {
        role: "partner",
        label: "Technician App",
        headline: "Route Calendar & On-Site Quote Builder",
        metrics: [
          { label: "Jobs Today", value: "5" },
          { label: "Completion", value: "100%" },
        ],
        highlights: [
          "OTP check-in/out with mandatory before-and-after photos",
          "Raise spare-part estimate directly to customer app",
          "Weekly payout breakdown & bonus targets",
        ],
        accentColor: "#10b981",
      },
      {
        role: "admin",
        label: "Admin Command",
        headline: "Zone Capacity & Quality Assurance",
        metrics: [
          { label: "Verified Pros", value: "310" },
          { label: "Repeat Rate", value: "64%" },
        ],
        highlights: [
          "Monitor hub-wise slot utilization & demand spikes",
          "KYC background check workflow & training badges",
          "Automated warranty ticket routing",
        ],
        accentColor: "#8b5cf6",
      },
    ],
  },
  {
    slug: "hotels",
    name: "Vexvit Stays & Hotels",
    shortName: "Hotels",
    category: "Services",
    tagline: "Direct room inventory, hourly/nightly stays & property management.",
    summary:
      "A modern hospitality marketplace supporting boutique hotels, resorts, and serviced stays with real-time room calendars, dynamic seasonal pricing, and instant check-in passes.",
    launchTime: "7–10 Days",
    platforms: ["Guest App & Web", "Host Extranet", "Revenue Admin"],
    riveAsset: {
      src: "/rive/travel-icons.riv",
      artboard: "All Icons",
      animations: "group animation",
    },
    features: [
      "Hourly & Nightly Room Inventory",
      "Seasonal & Occupancy Pricing Rules",
      "Digital ID Check-In & QR Room Pass",
      "Host Extranet & Channel Availability",
    ],
    deliverables: [
      "Guest Discovery & Booking App",
      "Property Host Extranet Portal",
      "Marketplace Revenue Console",
    ],
    panels: [
      {
        role: "customer",
        label: "Guest App",
        headline: "Instant Stay Discovery & Paperless Check-In",
        metrics: [
          { label: "Properties", value: "850+" },
          { label: "Booking", value: "Instant" },
        ],
        highlights: [
          "Map-based stay search with amenities & cancellation filters",
          "Pay at property or split-pay online",
          "Digital check-in QR pass & add-on breakfast/transfers",
        ],
        accentColor: "#ec4899",
      },
      {
        role: "partner",
        label: "Host Extranet",
        headline: "Calendar Sync & Dynamic Rate Control",
        metrics: [
          { label: "Occupancy", value: "86%" },
          { label: "ADR", value: "$94" },
        ],
        highlights: [
          "Drag-select weekend pricing & block maintenance rooms",
          "Guest check-in queue & housekeeping status",
          "Automated GST invoice & payout schedule",
        ],
        accentColor: "#10b981",
      },
      {
        role: "admin",
        label: "Admin Command",
        headline: "Destination Yield & Partner Quality",
        metrics: [
          { label: "Nights Booked", value: "12.4k" },
          { label: "CSAT", value: "4.8/5" },
        ],
        highlights: [
          "Featured city collections & seasonal promo campaigns",
          "Commission rules by property tier",
          "Automated cancellation & refund policy enforcement",
        ],
        accentColor: "#6366f1",
      },
    ],
  },
  {
    slug: "ai-custom",
    name: "Vexvit AI Custom Studio",
    shortName: "AI Custom",
    category: "AI",
    tagline: "Bespoke AI copilots, predictive analytics & automated workflows.",
    summary:
      "Turn proprietary business processes into intelligent software—from RAG knowledge assistants and voice/chat support agents to computer-vision QA and demand forecasting.",
    launchTime: "2–4 Weeks",
    platforms: ["Web Copilot", "Mobile SDK", "API Pipeline", "Eval Dashboard"],
    badge: "AI Native",
    riveAsset: {
      src: "/rive/cute-robot.riv",
      artboard: "Character",
      stateMachine: "Motion",
    },
    features: [
      "Domain-Grounded RAG Assistants & Agents",
      "Document / Image Vision Extraction",
      "Demand Forecasting & Dynamic Pricing ML",
      "Guardrails, Telemetry & Cost Observability",
    ],
    deliverables: [
      "Custom Model & Prompt Orchestration",
      "Production Web / Mobile Interface",
      "Vector Store & Evaluation Pipeline",
      "Private Cloud / VPC Deployment",
    ],
    panels: [
      {
        role: "customer",
        label: "End-User AI",
        headline: "Conversational & Multimodal Product UX",
        metrics: [
          { label: "Response", value: "380 ms" },
          { label: "Resolution", value: "89%" },
        ],
        highlights: [
          "Natural-language search, booking & checkout copilots",
          "Upload invoices, IDs or photos for instant parsing",
          "Seamless human-handoff with conversation summary",
        ],
        accentColor: "#8b5cf6",
      },
      {
        role: "partner",
        label: "Ops Automation",
        headline: "Autonomous Triage & Workflow Triggers",
        metrics: [
          { label: "Hours Saved", value: "140 / wk" },
          { label: "Accuracy", value: "97.6%" },
        ],
        highlights: [
          "Auto-categorize support tickets & draft responses",
          "Predict inventory stockouts before peak hours",
          "Summarize daily vendor & fleet anomalies",
        ],
        accentColor: "#10b981",
      },
      {
        role: "admin",
        label: "Eval Console",
        headline: "Token Spend, Hallucination & Latency Guardrails",
        metrics: [
          { label: "Evals Passed", value: "99.2%" },
          { label: "Cost / Req", value: "$0.002" },
        ],
        highlights: [
          "Prompt versioning with A/B quality scoring",
          "PII redaction & role-based data access boundaries",
          "Real-time model fallback across providers",
        ],
        accentColor: "#6366f1",
      },
    ],
  },
];

export function getSuiteBySlug(slug: string): ProductSuite | undefined {
  return PRODUCT_SUITES.find((suite) => suite.slug === slug);
}
