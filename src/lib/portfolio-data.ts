export type PortfolioCategory =
  | "AI & Automation"
  | "Web Development"
  | "Machine Learning"
  | "Business Software";

export type ProjectStatus =
  | "Personal Project"
  | "Prototype"
  | "Interactive Demonstration";

export interface PortfolioCaseStudy {
  slug: string;
  title: string;
  shortSubtitle: string;
  category: PortfolioCategory;
  status: ProjectStatus;
  badgeLabel: string;
  description: string;
  technologies: string[];
  accentTone: "orange" | "blue" | "violet" | "emerald";
  overview: string;
  problemStatement: string;
  solution: string;
  architecture: { layer: string; detail: string }[];
  features: string[];
  screenshots: { title: string; caption: string }[];
  verifiedOutcomes: string[];
  githubUrl?: string;
  liveDemoUrl?: string;
}

export const PORTFOLIO_FILTERS: ("All Projects" | PortfolioCategory)[] = [
  "All Projects",
  "AI & Automation",
  "Web Development",
  "Machine Learning",
  "Business Software",
];

export const PORTFOLIO_PROJECTS: PortfolioCaseStudy[] = [
  {
    slug: "reno-ai",
    title: "Reno AI",
    shortSubtitle: "AI Platform & Automation",
    category: "AI & Automation",
    status: "Personal Project",
    badgeLabel: "AI Project",
    description:
      "AI platform, intelligent automation, and voice integrations designed to orchestrate multi-channel customer workflows.",
    technologies: ["Next.js", "TypeScript", "AI SDK", "Voice APIs", "Webhooks"],
    accentTone: "blue",
    overview:
      "Reno AI is a personal engineering project exploring how conversational AI, structured tool-calling, and voice integrations can unify customer support and operational automation in a single interface.",
    problemStatement:
      "Businesses often bolt disconnected chatbots onto legacy tools, resulting in scripted dead-ends and zero integration with real scheduling or CRM state.",
    solution:
      "Built a modular AI orchestration layer that routes text and voice intents through deterministic tool schemas, logging every action with human-in-the-loop review.",
    architecture: [
      { layer: "Interface", detail: "Next.js App Router dashboard with real-time conversation & action logs." },
      { layer: "Orchestration", detail: "Structured LLM tool-calling with fallback routing and validation." },
      { layer: "Integrations", detail: "Webhook adapters for CRM, calendar, and voice telephony." },
    ],
    features: [
      "Multi-channel text and voice intent handling",
      "Structured tool-calling for booking and lookup tasks",
      "Full conversation audit trail and escalation flags",
    ],
    screenshots: [
      { title: "Agent Orchestration Console", caption: "Live intent routing and tool-execution trace." },
      { title: "Voice & Webhook Settings", caption: "Configurable escalation rules and endpoint health." },
    ],
    verifiedOutcomes: [
      "Demonstrates end-to-end structured tool-calling with deterministic schema validation.",
      "Built as a reusable architectural blueprint for client AI & Automation engagements.",
    ],
    githubUrl: "https://github.com",
    liveDemoUrl: "/services/ai-automation/ai-customer-support-agents",
  },
  {
    slug: "voidwatch",
    title: "VOIDWATCH",
    shortSubtitle: "Anomaly Detection",
    category: "Machine Learning",
    status: "Personal Project",
    badgeLabel: "ML Project",
    description:
      "Machine learning anomaly detection using spacecraft telemetry data to surface subtle multivariate drift.",
    technologies: ["Python", "PyTorch", "FastAPI", "Time-Series", "React"],
    accentTone: "violet",
    overview:
      "VOIDWATCH is a personal machine-learning project focused on detecting anomalous patterns in multivariate spacecraft telemetry streams before threshold breaches occur.",
    problemStatement:
      "Static threshold alerts in high-frequency telemetry miss subtle correlated drift and generate excessive false positives.",
    solution:
      "Implemented an unsupervised reconstruction-based anomaly scoring pipeline with an interactive telemetry timeline for inspecting flagged windows.",
    architecture: [
      { layer: "Ingestion", detail: "Sliding-window normalization over multi-channel time-series telemetry." },
      { layer: "Model", detail: "PyTorch sequence autoencoder scoring reconstruction error per window." },
      { layer: "Visualization", detail: "FastAPI inference endpoint paired with an interactive React chart UI." },
    ],
    features: [
      "Multivariate time-series window scoring",
      "Configurable anomaly sensitivity thresholds",
      "Interactive channel-level error inspection",
    ],
    screenshots: [
      { title: "Telemetry Anomaly Timeline", caption: "Reconstruction error spikes highlighted across channels." },
      { title: "Channel Attribution View", caption: "Breakdown of contributing sensor signals." },
    ],
    verifiedOutcomes: [
      "Validates unsupervised anomaly scoring on public spacecraft telemetry benchmarks.",
      "Forms the technical foundation for CodeSwift's Anomaly Detection capability.",
    ],
    githubUrl: "https://github.com",
    liveDemoUrl: "/services/machine-learning-data-science/anomaly-detection",
  },
  {
    slug: "clinic-management-system",
    title: "Clinic Management System",
    shortSubtitle: "Healthcare System",
    category: "Business Software",
    status: "Interactive Demonstration",
    badgeLabel: "Demo",
    description:
      "Healthcare management demonstration uniting patient registration, doctor scheduling, and clinic billing.",
    technologies: ["Next.js", "TypeScript", "PostgreSQL", "Tailwind CSS"],
    accentTone: "orange",
    overview:
      "An interactive demonstration showcasing how outpatient clinics can replace paper registers and fragmented tools with a calm, role-based web platform.",
    problemStatement:
      "Busy clinics lose front-desk time to manual appointment books, missed follow-ups, and disconnected consultation billing.",
    solution:
      "Designed a unified workflow connecting online/walk-in booking, doctor shift calendars, digital prescriptions, and shift-close billing.",
    architecture: [
      { layer: "Frontend", detail: "Responsive role-based views for reception, doctors, and clinic admins." },
      { layer: "Data Model", detail: "Relational schema linking patients, visits, prescriptions, and receipts." },
      { layer: "Automation", detail: "Event hooks for WhatsApp/SMS appointment reminders." },
    ],
    features: [
      "Fast patient lookup and queue status board",
      "Multi-doctor slot and shift scheduling",
      "Integrated consultation and procedure billing",
    ],
    screenshots: [
      { title: "Appointment Queue Board", caption: "Simulated front-desk check-in and slot status." },
      { title: "Digital Prescription & Bill", caption: "Standardized output ready for print or WhatsApp." },
    ],
    verifiedOutcomes: [
      "Interactive fictional-data demonstration available in the Industry Solutions hub.",
    ],
    liveDemoUrl: "/solutions#healthcare",
  },
  {
    slug: "smart-billing-system",
    title: "Smart Billing System",
    shortSubtitle: "Billing System",
    category: "Business Software",
    status: "Interactive Demonstration",
    badgeLabel: "Demo",
    description:
      "Financial and billing software demonstration featuring GST invoice calculation, inventory sync, and ledger summaries.",
    technologies: ["Next.js", "TypeScript", "PostgreSQL", "PDF Engine"],
    accentTone: "emerald",
    overview:
      "An interactive demonstration of a fast GST-compliant billing and inventory synchronization system tailored for retail counters and SMEs.",
    problemStatement:
      "Manual invoice spreadsheets and disconnected stock counts cause tax calculation errors and month-end reconciliation delays.",
    solution:
      "Built a transactional billing prototype that computes CGST/SGST/IGST splits automatically, deducts live stock, and updates financial summaries.",
    architecture: [
      { layer: "Billing UI", detail: "Keyboard-friendly SKU lookup and instant invoice preview." },
      { layer: "Tax Engine", detail: "Deterministic HSN/SAC and state-level GST calculation rules." },
      { layer: "Ledger", detail: "Atomic database transactions updating stock and receivables together." },
    ],
    features: [
      "Instant GST tax split calculation",
      "Real-time inventory deduction on checkout",
      "Accountant-ready invoice and tax summaries",
    ],
    screenshots: [
      { title: "GST Invoice Builder", caption: "Sample invoice with automatic tax breakdown." },
      { title: "Inventory & Ledger Sync", caption: "Live stock status and receivables overview." },
    ],
    verifiedOutcomes: [
      "Interactive fictional-data demonstration available in the Retail & Commerce section.",
    ],
    liveDemoUrl: "/solutions#retail",
  },
  {
    slug: "ai-voice-assistant",
    title: "AI Voice Assistant",
    shortSubtitle: "Conversational Voice AI",
    category: "AI & Automation",
    status: "Prototype",
    badgeLabel: "Prototype",
    description:
      "Conversational AI and automated calling demonstration for inbound reception, appointment booking, and lead qualification.",
    technologies: ["Realtime Voice", "Node.js", "WebSockets", "Twilio"],
    accentTone: "blue",
    overview:
      "A working prototype demonstrating low-latency voice conversations capable of answering FAQs, checking calendar availability, and logging structured call outcomes.",
    problemStatement:
      "Missed phone calls during peak hours or after-hours cost clinics and service businesses qualified bookings every day.",
    solution:
      "Engineered a streaming voice pipeline with turn-taking detection, calendar lookup tools, and automatic CRM call-summary logging.",
    architecture: [
      { layer: "Audio Stream", detail: "Full-duplex WebSocket audio streaming with low-latency VAD." },
      { layer: "Reasoning", detail: "Intent extraction and calendar slot verification." },
      { layer: "Handoff", detail: "Structured transcript and warm-transfer trigger for staff." },
    ],
    features: [
      "Natural conversational turn-taking",
      "Live calendar slot checking",
      "Automated post-call summary logging",
    ],
    screenshots: [
      { title: "Call Transcript & Intent Log", caption: "Structured extraction of caller name, intent, and slot." },
      { title: "Escalation Rules", caption: "Configurable routing to human reception." },
    ],
    verifiedOutcomes: [
      "Validated low-latency voice-to-tool execution in controlled prototype testing.",
    ],
    liveDemoUrl: "/services/ai-automation/ai-voice-calling-agents",
  },
  {
    slug: "business-website-development",
    title: "Business Website Development",
    shortSubtitle: "Modern Web Flagship",
    category: "Web Development",
    status: "Interactive Demonstration",
    badgeLabel: "Demo",
    description:
      "Modern responsive website demonstration combining editorial typography, glassmorphism surfaces, and conversion-focused architecture.",
    technologies: ["Next.js", "Tailwind CSS", "TypeScript", "Framer Motion"],
    accentTone: "orange",
    overview:
      "A live demonstration of CodeSwift's web engineering standard—pairing fast static/edge rendering with a cohesive design system and clear conversion paths.",
    problemStatement:
      "Slow, generic template websites undermine brand credibility and lose mobile visitors before they ever submit an enquiry.",
    solution:
      "Crafted a custom Next.js App Router architecture with tokenized typography, responsive layouts, and accessible interactive components.",
    architecture: [
      { layer: "Design System", detail: "CSS custom properties + reusable glassmorphism UI primitives." },
      { layer: "Rendering", detail: "Next.js App Router static prerendering for sub-second loads." },
      { layer: "Conversion", detail: "Clear CTAs, service routing, and structured SEO metadata." },
    ],
    features: [
      "Mobile-first responsive grid",
      "Sub-second static page delivery",
      "Accessible navigation and semantic HTML",
    ],
    screenshots: [
      { title: "Editorial Hero & Services", caption: "High-contrast typography with warm glass cards." },
      { title: "Mobile Responsive Drawer", caption: "Clean touch-friendly navigation on smaller screens." },
    ],
    verifiedOutcomes: [
      "Verified 0-error static build across 50+ routes in Next.js 16.",
    ],
    liveDemoUrl: "/services/website-application-development/business-websites",
  },
];

export function getPortfolioBySlug(slug: string): PortfolioCaseStudy | undefined {
  return PORTFOLIO_PROJECTS.find((p) => p.slug === slug);
}
