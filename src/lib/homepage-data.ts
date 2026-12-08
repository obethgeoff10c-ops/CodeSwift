export interface ServiceItem {
  id: string;
  index: string;
  title: string;
  shortDesc: string;
  deliverables: string[];
  accent: "blue" | "violet";
  iconName: "bot" | "globe" | "barChart" | "calculator" | "stethoscope" | "boxes";
}

export interface CapabilityTrack {
  id: string;
  code: string;
  label: string;
  headline: string;
  description: string;
  metrics: { label: string; value: string }[];
  stack: string[];
  architectureSteps: { stage: string; detail: string }[];
}

export interface IndustrySolution {
  id: string;
  title: string;
  subtitle: string;
  outcome: string;
  highlights: string[];
  iconName: "heartPulse" | "shoppingBag" | "rocket" | "briefcase" | "building" | "layers";
}

export interface PortfolioProject {
  id: string;
  title: string;
  category: string;
  badgeVariant: "blue" | "violet" | "glass";
  subtitle: string;
  summary: string;
  impact: string;
  metrics: { label: string; value: string }[];
  stack: string[];
  visualTone: "blue" | "violet" | "cyan" | "indigo";
}

export interface ProcessStep {
  number: string;
  title: string;
  subtitle: string;
  detail: string;
  deliverable: string;
}

export interface WhyPillar {
  index: string;
  title: string;
  description: string;
  metric: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const HERO_METRICS = [
  { value: "40+", label: "Systems Shipped" },
  { value: "99.9%", label: "Production Uptime" },
  { value: "3.4×", label: "Avg. Workflow Speedup" },
] as const;

export const INTRO_PRINCIPLES = [
  {
    index: "01",
    title: "Business-First Engineering",
    description:
      "Every line of code maps to revenue, operational clarity, or saved team hours—never technology for its own sake.",
  },
  {
    index: "02",
    title: "Applied Artificial Intelligence",
    description:
      "We deploy reliable AI agents, RAG pipelines, and workflow automations with human-in-the-loop guardrails.",
  },
  {
    index: "03",
    title: "Built to Outlast Hype",
    description:
      "Clean TypeScript architectures, resilient databases, and intuitive interfaces your team can operate effortlessly.",
  },
] as const;

export const SERVICES: ServiceItem[] = [
  {
    id: "ai-automation",
    index: "01",
    title: "AI & Automation",
    shortDesc:
      "Smart agents, workflow automation, and custom AI assistants that eliminate repetitive manual operations.",
    deliverables: ["Autonomous AI Agents", "CRM & WhatsApp Automation", "Document Intelligence"],
    accent: "blue",
    iconName: "bot",
  },
  {
    id: "web-development",
    index: "02",
    title: "Web Development",
    shortDesc:
      "High-performance Next.js web applications, SaaS platforms, and cinematic 3D digital flagships.",
    deliverables: ["Next.js & TypeScript Apps", "Interactive 3D Flagships", "API & Cloud Architecture"],
    accent: "violet",
    iconName: "globe",
  },
  {
    id: "data-science-ml",
    index: "03",
    title: "Data Science & ML",
    shortDesc:
      "Predictive analytics, anomaly detection, and executive intelligence dashboards built on clean data.",
    deliverables: ["Forecasting Models", "Anomaly Detection", "Real-Time BI Dashboards"],
    accent: "blue",
    iconName: "barChart",
  },
  {
    id: "finance-billing",
    index: "04",
    title: "Finance & Billing",
    shortDesc:
      "GST-compliant billing, automated invoicing, reconciliation engines, and financial reporting systems.",
    deliverables: ["GST & Tax Invoicing", "Payment Reconciliation", "Audit-Ready Ledgers"],
    accent: "violet",
    iconName: "calculator",
  },
  {
    id: "clinic-systems",
    index: "05",
    title: "Clinic Systems",
    shortDesc:
      "End-to-end patient management, appointment scheduling, digital prescriptions, and clinic analytics.",
    deliverables: ["Patient & EMR Portals", "Automated Reminders", "Multi-Doctor Scheduling"],
    accent: "blue",
    iconName: "stethoscope",
  },
  {
    id: "business-software",
    index: "06",
    title: "Business Software",
    shortDesc:
      "Tailored CRM, ERP, inventory, and internal operations software engineered around your exact workflow.",
    deliverables: ["Custom CRM & ERP", "Inventory & POS Sync", "Role-Based Admin Portals"],
    accent: "violet",
    iconName: "boxes",
  },
];

export const CAPABILITY_TRACKS: CapabilityTrack[] = [
  {
    id: "ai-systems",
    code: "SYS-01",
    label: "AI & Autonomous Workflows",
    headline: "Orchestrated AI agents grounded in your real business data.",
    description:
      "We architect deterministic-first AI pipelines combining LLMs, structured tool-calling, vector retrieval, and automated verification so intelligence runs reliably in production.",
    metrics: [
      { label: "Manual Work Reduced", value: "Up to 72%" },
      { label: "Response Latency", value: "< 1.2s" },
      { label: "Auditability", value: "100% Logged" },
    ],
    stack: ["OpenAI / Gemini", "AI SDK", "LangGraph", "pgvector", "Webhooks", "Python"],
    architectureSteps: [
      { stage: "01. Ingest", detail: "Connect CRM, ERP, WhatsApp, email, and internal PDFs securely." },
      { stage: "02. Reason", detail: "Structured tool-calling agents evaluate rules, context, and constraints." },
      { stage: "03. Execute", detail: "Trigger verified actions, draft approvals, or update live databases." },
    ],
  },
  {
    id: "spatial-web",
    code: "SYS-02",
    label: "Web & Spatial Interfaces",
    headline: "Sub-second web platforms with tactile spatial storytelling.",
    description:
      "Built on Next.js App Router, React Server Components, and lightweight procedural WebGL—delivering editorial visual polish without sacrificing Core Web Vitals.",
    metrics: [
      { label: "Lighthouse Perf", value: "96+ Score" },
      { label: "3D Frame Budget", value: "60fps Capped" },
      { label: "Accessibility", value: "WCAG AA" },
    ],
    stack: ["Next.js 16", "TypeScript", "Tailwind CSS", "Framer Motion", "Three.js", "Edge CDN"],
    architectureSteps: [
      { stage: "01. Design System", detail: "Tokenized Swiss typography, liquid-glass optics, and motion physics." },
      { stage: "02. Edge Render", detail: "Static & streaming SSR with lazy-loaded procedural 3D stages." },
      { stage: "03. Convert", detail: "Instrument funnels, lead capture, and sub-second page transitions." },
    ],
  },
  {
    id: "data-ml",
    code: "SYS-03",
    label: "Data Engineering & ML",
    headline: "Turn fragmented operational records into predictive clarity.",
    description:
      "From anomaly detection in telemetry streams to demand forecasting for retail and clinics, we build clean pipelines and decision-ready executive interfaces.",
    metrics: [
      { label: "Data Freshness", value: "Real-Time" },
      { label: "False Positives", value: "-64% Noise" },
      { label: "Pipeline SLA", value: "99.95%" },
    ],
    stack: ["Python", "PostgreSQL", "PyTorch", "Scikit-learn", "DuckDB", "FastAPI"],
    architectureSteps: [
      { stage: "01. Unify", detail: "Normalize multi-branch POS, clinic, or sensor feeds into one schema." },
      { stage: "02. Model", detail: "Train and validate lightweight statistical & ML scoring engines." },
      { stage: "03. Surface", detail: "Deliver live alerts and executive KPI dashboards with drill-downs." },
    ],
  },
  {
    id: "vertical-ops",
    code: "SYS-04",
    label: "Core Business Systems",
    headline: "Custom software that fits your operations—not the other way around.",
    description:
      "Off-the-shelf SaaS forces clumsy workarounds. We engineer unified billing, clinic management, inventory, and client portals tailored to how your team actually operates.",
    metrics: [
      { label: "Onboarding Time", value: "< 1 Day" },
      { label: "License Bloat", value: "0% Per-Seat" },
      { label: "Ownership", value: "100% Yours" },
    ],
    stack: ["Next.js", "PostgreSQL", "Prisma / Drizzle", "Stripe / Razorpay", "Role Auth", "Cloudflare"],
    architectureSteps: [
      { stage: "01. Map Workflow", detail: "Audit bottlenecks across billing, scheduling, and fulfillment." },
      { stage: "02. Build Core", detail: "Ship role-based web apps with automated invoicing and audit trails." },
      { stage: "03. Scale", detail: "Add multi-location sync, mobile views, and executive reporting." },
    ],
  },
];

export const INDUSTRY_SOLUTIONS: IndustrySolution[] = [
  {
    id: "healthcare-clinics",
    title: "Healthcare & Clinics",
    subtitle: "Patient management, EMR & intelligent care workflows",
    outcome: "45% faster patient check-in & zero missed follow-ups",
    highlights: ["Appointment & queue orchestration", "Digital prescriptions & billing", "WhatsApp follow-up automation"],
    iconName: "heartPulse",
  },
  {
    id: "retail-commerce",
    title: "Retail & Commerce",
    subtitle: "Inventory intelligence, GST POS & omnichannel sales",
    outcome: "Real-time multi-store stock accuracy & automated invoicing",
    highlights: ["Barcode & GST billing engine", "Low-stock predictive alerts", "Customer loyalty & CRM"],
    iconName: "shoppingBag",
  },
  {
    id: "startups",
    title: "Startups",
    subtitle: "Rapid MVP architecture, AI products & investor-grade polish",
    outcome: "Concept to production launch in weeks, not quarters",
    highlights: ["Scalable SaaS foundations", "AI-native feature engineering", "Flagship marketing websites"],
    iconName: "rocket",
  },
  {
    id: "professional-services",
    title: "Professional Services",
    subtitle: "Client portals, automated intake & billing intelligence",
    outcome: "Eliminate 15+ hours/week of admin and client chasing",
    highlights: ["Branded client workspaces", "Automated proposals & retainers", "Document & e-sign workflows"],
    iconName: "briefcase",
  },
  {
    id: "smbs",
    title: "SMEs & Growing Teams",
    subtitle: "Unified operations replacing scattered spreadsheets",
    outcome: "Single source of truth across sales, finance & delivery",
    highlights: ["Custom ERP & approval flows", "Automated GST & finance reports", "Executive KPI dashboards"],
    iconName: "building",
  },
  {
    id: "enterprises",
    title: "Enterprises",
    subtitle: "High-reliability automation, data pipelines & modernization",
    outcome: "Secure integration with legacy infrastructure & strict SLAs",
    highlights: ["Private AI & RAG deployments", "Microservice & API modernization", "Security & observability audits"],
    iconName: "layers",
  },
];

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: "reno-ai",
    title: "Reno AI",
    category: "AI Project",
    badgeVariant: "blue",
    subtitle: "Autonomous AI Platform & Workflow Engine",
    summary:
      "Multi-agent operations platform automating lead qualification, customer support triage, and internal knowledge synthesis across Slack, email, and CRM.",
    impact: "Reduced average ticket resolution from 4 hours to 38 seconds.",
    metrics: [
      { label: "Auto-Resolved", value: "78%" },
      { label: "Avg Response", value: "38 sec" },
      { label: "Hours Saved/Mo", value: "620+" },
    ],
    stack: ["Next.js", "TypeScript", "AI Agents", "pgvector", "Webhooks"],
    visualTone: "blue",
  },
  {
    id: "voidwatch",
    title: "VOIDWATCH",
    category: "ML Project",
    badgeVariant: "violet",
    subtitle: "Real-Time Telemetry & Anomaly Detection",
    summary:
      "Machine-learning monitoring suite detecting subtle operational anomalies across high-frequency sensor and transaction streams before failures cascade.",
    impact: "Caught 96.4% of critical drift events with 64% fewer false alarms.",
    metrics: [
      { label: "Detection Rate", value: "96.4%" },
      { label: "Alert Noise", value: "-64%" },
      { label: "Stream Latency", value: "140ms" },
    ],
    stack: ["Python", "PyTorch", "FastAPI", "Time-Series DB", "React"],
    visualTone: "violet",
  },
  {
    id: "clinic-management",
    title: "ClinicOS",
    category: "Healthcare System",
    badgeVariant: "glass",
    subtitle: "Integrated Clinic & Patient Management Suite",
    summary:
      "End-to-end clinical operations platform uniting multi-doctor scheduling, digital patient records, pharmacy stock, and automated WhatsApp follow-ups.",
    impact: "Cut front-desk wait times in half across 3 busy outpatient branches.",
    metrics: [
      { label: "Check-In Speed", value: "2.1×" },
      { label: "No-Show Drop", value: "-41%" },
      { label: "Daily Patients", value: "450+" },
    ],
    stack: ["Next.js", "PostgreSQL", "Role Auth", "WhatsApp API", "PDF Engine"],
    visualTone: "cyan",
  },
  {
    id: "smart-billing",
    title: "Smart Billing",
    category: "FinTech System",
    badgeVariant: "blue",
    subtitle: "GST Invoicing & Automated Financial Ledger",
    summary:
      "Precision billing and reconciliation platform built for retail and SMEs—combining instant GST invoice generation, inventory sync, and live cash-flow visibility.",
    impact: "Eliminated month-end reconciliation bottlenecks with 100% tax accuracy.",
    metrics: [
      { label: "Invoice Speed", value: "< 3 sec" },
      { label: "Tax Accuracy", value: "100%" },
      { label: "Monthly Volume", value: "18k+ Bills" },
    ],
    stack: ["TypeScript", "Next.js", "PostgreSQL", "GST Engine", "Analytics"],
    visualTone: "indigo",
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: "01",
    title: "Discover",
    subtitle: "Understand your needs",
    detail: "We audit your workflows, bottlenecks, data sources, and commercial objectives before writing a single line of code.",
    deliverable: "Technical & ROI Audit",
  },
  {
    number: "02",
    title: "Strategize",
    subtitle: "Plan the solution",
    detail: "We define system architecture, UX wireframes, milestone timelines, and fixed-clarity execution scope.",
    deliverable: "Architecture Blueprint",
  },
  {
    number: "03",
    title: "Build",
    subtitle: "Develop with precision",
    detail: "Iterative weekly builds with live staging links so you test real software continuously—no black-box surprises.",
    deliverable: "Weekly Live Builds",
  },
  {
    number: "04",
    title: "Deploy",
    subtitle: "Launch your solution",
    detail: "Hardened cloud deployment, security verification, team onboarding, and zero-downtime migration.",
    deliverable: "Production Go-Live",
  },
  {
    number: "05",
    title: "Support",
    subtitle: "Ongoing assistance",
    detail: "Continuous monitoring, performance tuning, and strategic iteration as your business scales.",
    deliverable: "Proactive SLA & Growth",
  },
];

export const WHY_PILLARS: WhyPillar[] = [
  {
    index: "01",
    title: "Direct Principal Engineering",
    description:
      "You work directly with the senior architect designing and building your system—no layers of account managers or junior handoffs.",
    metric: "100% Senior Execution",
  },
  {
    index: "02",
    title: "Practical AI, Not Buzzwords",
    description:
      "We only introduce AI where it measurably accelerates speed, accuracy, or customer experience—backed by deterministic reliability.",
    metric: "Measurable ROI",
  },
  {
    index: "03",
    title: "End-to-End Ownership",
    description:
      "From brand-grade 3D interfaces to database schemas, billing engines, and cloud deployment, every layer works in harmony.",
    metric: "Full-Stack Cohesion",
  },
  {
    index: "04",
    title: "Transparent Velocity",
    description:
      "Weekly demos, clean documentation, and full code & IP ownership from day one so you are never locked into a vendor.",
    metric: "Full IP Ownership",
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: "faq-1",
    question: "What types of businesses does CodeSwift work with?",
    answer:
      "We partner with ambitious startups, healthcare clinics, retail businesses, SMEs, enterprises, and independent founders. Whether you need a flagship web platform, an AI automation pipeline, or custom clinic/billing software, we tailor the architecture to your operational scale.",
  },
  {
    id: "faq-2",
    question: "How quickly can a project go from discovery to launch?",
    answer:
      "Focused AI automations and high-craft marketing flagships typically ship in 2–4 weeks. Custom web applications, clinic platforms, and billing/ERP systems usually launch their production v1 in 5–10 weeks with weekly live staging milestones throughout.",
  },
  {
    id: "faq-3",
    question: "Can you integrate AI and automation into our existing tools?",
    answer:
      "Yes. Most engagements start by connecting to what you already rely on—CRMs, WhatsApp, email, Google Workspace, accounting software, or legacy databases—so your team gains speed without disruptive rip-and-replace migrations.",
  },
  {
    id: "faq-4",
    question: "Do we own the source code and intellectual property?",
    answer:
      "Absolutely. Upon completion, you receive 100% ownership of the source code, design tokens, cloud infrastructure configurations, and documentation—with zero recurring per-seat licensing lock-in.",
  },
  {
    id: "faq-5",
    question: "How do engagements and pricing work?",
    answer:
      "We offer clear fixed-scope project builds for well-defined deliverables and monthly engineering retainers for ongoing product evolution, AI optimization, and priority support. Every proposal includes a transparent milestone breakdown before we begin.",
  },
];
