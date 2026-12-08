export type DivisionVisualVariant = "ai" | "web" | "ml" | "finance" | "management";

export interface ServiceOffering {
  slug: string;
  name: string;
  subgroup?: "Clinic Systems" | "Business Management";
  tagline: string;
  description: string;
  useCases: { title: string; scenario: string }[];
  benefits: string[];
  technologies: string[];
  deliveryFocus: string[];
}

export interface ServiceDivision {
  number: string;
  slug: string;
  title: string;
  shortTitle: string;
  visualVariant: DivisionVisualVariant;
  accent: "blue" | "violet";
  eyebrow: string;
  headline: string;
  summary: string;
  idealFor: string[];
  coreBenefits: string[];
  technologies: string[];
  services: ServiceOffering[];
}

interface RawServiceSeed {
  slug: string;
  name: string;
  subgroup?: "Clinic Systems" | "Business Management";
  tagline: string;
  description: string;
  useCases: [string, string, string];
  benefits: [string, string, string];
  technologies: string[];
}

function hydrateServices(
  seeds: RawServiceSeed[],
  defaultDelivery: string[]
): ServiceOffering[] {
  return seeds.map((s) => ({
    slug: s.slug,
    name: s.name,
    subgroup: s.subgroup,
    tagline: s.tagline,
    description: s.description,
    useCases: s.useCases.map((scenario, idx) => ({
      title: `Use Case 0${idx + 1}`,
      scenario,
    })),
    benefits: [...s.benefits],
    technologies: s.technologies,
    deliveryFocus: defaultDelivery,
  }));
}

export const SERVICE_DIVISIONS: ServiceDivision[] = [
  {
    number: "01",
    slug: "ai-automation",
    title: "AI & Automation",
    shortTitle: "AI & Automation",
    visualVariant: "ai",
    accent: "blue",
    eyebrow: "Division 01 · Applied Intelligence",
    headline: "Autonomous agents and workflows engineered around your operations.",
    summary:
      "We design and build custom AI agents, conversational channels, and event-driven workflow automations that connect cleanly to your existing CRM, calendar, messaging, and internal APIs.",
    idealFor: ["Startups", "Clinics", "Retail Teams", "Service Businesses", "SMEs"],
    coreBenefits: [
      "Eliminate repetitive manual triage and data entry",
      "Deliver 24/7 instant responses grounded in your real knowledge base",
      "Keep human-in-the-loop approvals, logging, and deterministic guardrails",
    ],
    technologies: [
      "OpenAI / Gemini APIs",
      "Vercel AI SDK",
      "TypeScript",
      "Python",
      "WhatsApp Cloud API",
      "pgvector",
      "Webhooks & REST",
    ],
    services: hydrateServices(
      [
        {
          slug: "ai-customer-support-agents",
          name: "AI Customer Support Agents",
          tagline: "Context-aware support agents grounded in your policies and order data.",
          description:
            "Custom-engineered conversational support agents capable of resolving tier-1 inquiries, looking up account or order status via API, and escalating edge cases to your team with full structured summaries.",
          useCases: [
            "E-commerce stores automating order tracking, returns eligibility, and sizing inquiries around the clock.",
            "SaaS startups answering technical onboarding questions directly from product documentation.",
            "Clinics and service firms handling pre-visit FAQs, location directions, and preparation instructions.",
          ],
          benefits: [
            "Faster first-response times across web chat and helpdesk channels",
            "Consistent answers strictly grounded in verified business documentation",
            "Clean human handoff with conversation transcripts and intent tags",
          ],
          technologies: ["AI SDK", "RAG / pgvector", "Next.js", "Helpdesk APIs"],
        },
        {
          slug: "ai-voice-calling-agents",
          name: "AI Voice Calling Agents",
          tagline: "Natural-sounding inbound and outbound voice agents for scheduling and triage.",
          description:
            "Custom voice AI pipelines built for low-latency phone conversations—handling inbound reception, appointment confirmations, lead qualification, and post-service follow-ups with structured CRM logging.",
          useCases: [
            "Clinics automating appointment confirmations and rescheduling calls to reduce missed visits.",
            "Real estate and service teams qualifying inbound leads after business hours.",
            "Retail and logistics desks automating delivery slot confirmations and status calls.",
          ],
          benefits: [
            "Never miss an inbound call during peak hours or off-hours",
            "Structured call transcripts and outcomes synced straight to your CRM",
            "Configurable escalation rules to transfer complex calls to staff",
          ],
          technologies: ["Realtime Voice APIs", "Twilio / Telephony", "WebSockets", "Node.js"],
        },
        {
          slug: "whatsapp-automation",
          name: "WhatsApp Automation",
          tagline: "Official WhatsApp Business workflows for sales, bookings, and support.",
          description:
            "End-to-end WhatsApp Cloud API integrations combining structured interactive menus, AI-assisted replies, automated reminders, invoice delivery, and two-way CRM synchronization.",
          useCases: [
            "Clinics sending automated appointment reminders, lab report notices, and follow-up check-ins.",
            "Retailers automating catalog inquiries, order updates, and repeat-purchase nudges.",
            "B2B teams capturing and qualifying incoming WhatsApp leads directly into their pipeline.",
          ],
          benefits: [
            "Meet customers on the messaging channel they already check daily",
            "Zero manual copy-pasting between WhatsApp and internal records",
            "Template-compliant notifications with high open and response rates",
          ],
          technologies: ["WhatsApp Cloud API", "Webhooks", "TypeScript", "PostgreSQL"],
        },
        {
          slug: "intelligent-workflow-automation",
          name: "Intelligent Workflow Automation",
          tagline: "Multi-step operational pipelines that connect tools and automate decisions.",
          description:
            "Bespoke automation engines that listen to business triggers—new leads, signed contracts, uploaded invoices, or support tickets—and orchestrate data extraction, validation, and cross-app execution.",
          useCases: [
            "Automatically parsing incoming vendor PDFs and routing approvals to finance.",
            "Syncing new website inquiries into CRM, Slack alerts, and tailored proposal drafts.",
            "Automating client onboarding checklists, folder provisioning, and kickoff emails.",
          ],
          benefits: [
            "Save dozens of team hours per week on repetitive back-office tasks",
            "Dramatically lower human copy-paste and transcription errors",
            "Full execution audit trails and retry handling for reliability",
          ],
          technologies: ["TypeScript", "Python", "Queues / Webhooks", "LLM Tool-Calling"],
        },
        {
          slug: "custom-ai-assistants",
          name: "Custom AI Assistants",
          tagline: "Private internal copilots trained on your company SOPs, data, and workflows.",
          description:
            "Secure, role-scoped AI workspaces built specifically for your internal staff—enabling instant search across SOPs, drafting compliant reports, and querying operational databases in plain language.",
          useCases: [
            "Operations managers querying sales, stock, or clinic schedules conversationally.",
            "Consulting and legal teams drafting proposals and summarizing long client briefs.",
            "Support teams retrieving accurate troubleshooting steps from internal manuals.",
          ],
          benefits: [
            "Private data boundaries with role-based access control",
            "Faster onboarding for new staff with instant institutional knowledge",
            "Tailored UI and prompt workflows matched to daily team habits",
          ],
          technologies: ["Next.js", "AI SDK", "Vector Search", "Role-Based Auth"],
        },
        {
          slug: "appointment-booking-automation",
          name: "Appointment Booking Automation",
          tagline: "Frictionless self-service scheduling synced with calendars and reminders.",
          description:
            "Custom booking flows across web and WhatsApp that respect doctor or specialist availability, buffer times, multi-location calendars, deposits, and automated pre-visit reminders.",
          useCases: [
            "Multi-doctor clinics letting patients book, reschedule, or cancel without calling reception.",
            "Consultants and agencies qualifying prospects before unlocking calendar slots.",
            "Salons, studios, and service centers automating slot fills from waitlists.",
          ],
          benefits: [
            "Eliminate back-and-forth scheduling calls and double-bookings",
            "Lower no-show rates with automated multi-channel reminders",
            "Capture intake details cleanly before the appointment begins",
          ],
          technologies: ["Next.js", "Calendar APIs", "WhatsApp / SMS", "PostgreSQL"],
        },
        {
          slug: "crm-automation",
          name: "CRM Automation",
          tagline: "Keep pipelines clean, scored, and moving without manual admin.",
          description:
            "Automated lead enrichment, stage progression, follow-up sequencing, and activity logging built directly into your existing CRM or a custom-built CodeSwift CRM.",
          useCases: [
            "Auto-capturing website, ad, and WhatsApp leads with instant owner assignment.",
            "Triggering personalized follow-up reminders when high-value deals stall.",
            "Generating weekly executive pipeline digests automatically from live deal data.",
          ],
          benefits: [
            "Higher lead-to-close velocity with zero forgotten follow-ups",
            "Sales reps spend time closing instead of updating spreadsheets",
            "Accurate, real-time pipeline visibility for founders and managers",
          ],
          technologies: ["CRM APIs", "Webhooks", "TypeScript", "AI Lead Scoring"],
        },
        {
          slug: "api-integrations",
          name: "API Integrations",
          tagline: "Reliable middleware uniting fragmented SaaS tools, ERPs, and payment gateways.",
          description:
            "Custom-engineered API bridges, webhook processors, and bi-directional sync services with idempotency, rate-limit handling, and observability so your stack behaves like one unified platform.",
          useCases: [
            "Connecting e-commerce storefronts with warehouse inventory and accounting software.",
            "Integrating payment gateways (Stripe, Razorpay) with custom billing ledgers.",
            "Bridging legacy on-premise databases with modern web and mobile frontends.",
          ],
          benefits: [
            "Eliminate data silos and manual CSV imports/exports",
            "Resilient error recovery, retry queues, and health monitoring",
            "Clean, documented contracts ready for future platform growth",
          ],
          technologies: ["REST / GraphQL", "Node.js", "TypeScript", "Webhooks", "PostgreSQL"],
        },
      ],
      [
        "Workflow & data-source discovery",
        "Custom architecture & guardrail design",
        "Production integration, logging & handover",
      ]
    ),
  },
  {
    number: "02",
    slug: "website-application-development",
    title: "Website & Application Development",
    shortTitle: "Web & App Dev",
    visualVariant: "web",
    accent: "violet",
    eyebrow: "Division 02 · Digital Engineering",
    headline: "High-craft websites, SaaS platforms, and custom web applications.",
    summary:
      "We engineer fast, responsive, search-ready digital flagships and full-stack web applications using Next.js, TypeScript, Tailwind CSS, and spatial UI principles built to convert and scale.",
    idealFor: ["Startups", "Growing Brands", "Retail & D2C", "Enterprises", "Consultancies"],
    coreBenefits: [
      "Sub-second page loads and strong Core Web Vitals out of the box",
      "Bespoke design systems—never bloated off-the-shelf templates",
      "Full source-code ownership with clean, maintainable TypeScript",
    ],
    technologies: [
      "Next.js App Router",
      "React & TypeScript",
      "Tailwind CSS",
      "Framer Motion",
      "Three.js",
      "PostgreSQL",
      "Vercel / Cloudflare",
    ],
    services: hydrateServices(
      [
        {
          slug: "business-websites",
          name: "Business Websites",
          tagline: "Modern, conversion-focused websites built to establish instant authority.",
          description:
            "Custom-designed business websites combining clear positioning, fast load speeds, technical SEO, and lead-capture flows tailored to turn visitors into qualified inquiries.",
          useCases: [
            "Clinics, retail groups, and local service leaders upgrading from dated sites.",
            "Independent firms needing a credible digital headquarters with booking and inquiry flows.",
            "Multi-location businesses showcasing services, locations, and trust proof clearly.",
          ],
          benefits: [
            "Immediate brand credibility across desktop and mobile",
            "Structured SEO metadata and clean semantic architecture",
            "Easy content updates without fragile page-builder plugins",
          ],
          technologies: ["Next.js", "Tailwind CSS", "TypeScript", "SEO Schema"],
        },
        {
          slug: "corporate-websites",
          name: "Corporate Websites",
          tagline: "Enterprise-grade digital flagships for multi-division organizations.",
          description:
            "Scalable corporate web platforms with multi-section architecture, investor/partner resources, case study hubs, accessibility compliance, and global edge performance.",
          useCases: [
            "B2B enterprises consolidating multiple service lines under one cohesive brand.",
            "Funded companies preparing for international expansion or enterprise sales.",
            "Industrial and healthcare groups modernizing their public digital presence.",
          ],
          benefits: [
            "Consistent Swiss-grade design system across dozens of pages",
            "WCAG-aligned accessibility and strict security headers",
            "Global CDN edge delivery for international audiences",
          ],
          technologies: ["Next.js", "Design Tokens", "Headless CMS", "Edge CDN"],
        },
        {
          slug: "ecommerce-platforms",
          name: "E-Commerce Platforms",
          tagline: "Fast, custom online storefronts engineered for higher checkout conversion.",
          description:
            "Bespoke storefronts and headless commerce builds featuring tactile product discovery, seamless payment gateway integration, inventory sync, and automated order notifications.",
          useCases: [
            "D2C brands outgrowing slow, cookie-cutter store themes.",
            "Retailers unifying in-store POS inventory with an online storefront.",
            "B2B wholesale portals needing tiered pricing and GST-ready checkout.",
          ],
          benefits: [
            "Faster mobile browsing and smoother checkout experiences",
            "Custom product configurators, bundles, and subscription logic",
            "Direct integration with shipping, billing, and inventory systems",
          ],
          technologies: ["Next.js", "Stripe / Razorpay", "PostgreSQL", "Inventory APIs"],
        },
        {
          slug: "landing-pages",
          name: "Landing Pages",
          tagline: "High-velocity campaign and product-launch pages built to convert.",
          description:
            "Focused, narrative-driven landing pages engineered for product launches, paid acquisition campaigns, and waitlists—paired with analytics and clean conversion funnels.",
          useCases: [
            "Startups validating a new product or capturing early-access signups.",
            "Paid ad campaigns requiring dedicated, fast-loading destination pages.",
            "Service promotions and event registrations needing crisp lead capture.",
          ],
          benefits: [
            "Rapid turnaround with premium visual differentiation",
            "Clear visual hierarchy focused on a single conversion goal",
            "Built-in event tracking readiness for campaign optimization",
          ],
          technologies: ["Next.js", "Framer Motion", "Tailwind CSS", "Analytics"],
        },
        {
          slug: "custom-web-applications",
          name: "Custom Web Applications",
          tagline: "Full-stack SaaS products and bespoke operational web platforms.",
          description:
            "End-to-end engineering of custom web applications—covering database architecture, authentication, role permissions, real-time workflows, third-party APIs, and polished interactive UI.",
          useCases: [
            "Founders building a production v1 SaaS product ready for paying customers.",
            "Operations teams replacing fragile multi-tab spreadsheets with a unified web app.",
            "Service businesses launching proprietary digital tools for clients.",
          ],
          benefits: [
            "Architected around your exact domain logic and edge cases",
            "Type-safe full-stack codebase designed for long-term iteration",
            "Zero recurring per-seat SaaS bloat as your team grows",
          ],
          technologies: ["Next.js", "TypeScript", "PostgreSQL", "Auth & RBAC"],
        },
        {
          slug: "admin-dashboards",
          name: "Admin Dashboards",
          tagline: "High-clarity internal command centers for teams and leadership.",
          description:
            "Responsive, keyboard-friendly internal dashboards for managing users, approvals, orders, billing, and live operational KPIs with role-based permissions and audit logs.",
          useCases: [
            "Founders monitoring revenue, bookings, and team throughput in one view.",
            "Operations managers reviewing approvals, exceptions, and fulfillment queues.",
            "Support leads managing customer accounts and service tickets.",
          ],
          benefits: [
            "Clean information density without cluttered legacy tables",
            "Granular role permissions for staff, managers, and admins",
            "Fast filtering, search, and export capabilities",
          ],
          technologies: ["React", "TypeScript", "Tailwind CSS", "PostgreSQL", "Charts"],
        },
        {
          slug: "customer-portals",
          name: "Customer Portals",
          tagline: "Branded self-service workspaces where clients track projects, orders, and invoices.",
          description:
            "Dedicated client-facing portals with secure sign-in, live status tracking, document sharing, invoice downloads, and integrated support—elevating your post-sale experience.",
          useCases: [
            "Agencies and consultancies sharing project milestones, files, and invoices.",
            "B2B suppliers letting buyers place repeat orders and download GST bills.",
            "Clinics giving patients secure access to appointments and visit summaries.",
          ],
          benefits: [
            "Reduce repetitive status-update emails and phone calls",
            "Deliver a memorable, premium digital client experience",
            "Centralize documents, payments, and communication securely",
          ],
          technologies: ["Next.js", "Secure Auth", "Cloud Storage", "Payment APIs"],
        },
        {
          slug: "responsive-website-redesign",
          name: "Responsive Website Redesign",
          tagline: "Modernize legacy websites into fast, mobile-first spatial experiences.",
          description:
            "Comprehensive UX, visual, and technical overhaul of existing websites—preserving SEO equity while upgrading design clarity, mobile responsiveness, accessibility, and speed.",
          useCases: [
            "Established businesses whose outdated website no longer reflects their quality.",
            "Slow WordPress or legacy sites losing mobile visitors and search rankings.",
            "Growing brands unifying fragmented pages into one cohesive design system.",
          ],
          benefits: [
            "Preserve existing search rankings with clean redirect mapping",
            "Dramatic improvements in mobile usability and page speed",
            "Reusable component foundation for future pages and campaigns",
          ],
          technologies: ["Next.js", "Tailwind CSS", "Performance Audit", "Design Systems"],
        },
      ],
      [
        "UX architecture & visual system",
        "Full-stack Next.js & TypeScript build",
        "Performance, SEO & production launch",
      ]
    ),
  },
  {
    number: "03",
    slug: "machine-learning-data-science",
    title: "Machine Learning & Data Science",
    shortTitle: "ML & Data Science",
    visualVariant: "ml",
    accent: "blue",
    eyebrow: "Division 03 · Predictive Intelligence",
    headline: "Turn operational data into forecasting, anomaly detection, and clarity.",
    summary:
      "We build practical machine learning pipelines, statistical forecasting models, and decision-ready BI dashboards—focused on measurable accuracy and seamless integration into daily workflows.",
    idealFor: ["Data-Rich SMEs", "Retail & Supply Chain", "SaaS Startups", "FinTech", "Enterprises"],
    coreBenefits: [
      "Replace gut-feel decisions with validated predictive signals",
      "Detect operational drift, fraud, or churn risks early",
      "Deploy lightweight, maintainable models with real-time APIs",
    ],
    technologies: [
      "Python",
      "Scikit-learn",
      "PyTorch",
      "FastAPI",
      "PostgreSQL",
      "DuckDB",
      "Interactive BI",
    ],
    services: hydrateServices(
      [
        {
          slug: "predictive-analytics",
          name: "Predictive Analytics",
          tagline: "Forward-looking models that surface trends before they hit your P&L.",
          description:
            "Custom statistical and machine-learning pipelines that analyze historical transactions, customer behavior, and seasonal cycles to forecast demand, workload, and conversion likelihood.",
          useCases: [
            "Clinics forecasting peak patient appointment hours to optimize doctor rosters.",
            "Retailers predicting fast-moving SKUs ahead of seasonal spikes.",
            "B2B sales teams scoring inbound leads by likelihood to convert.",
          ],
          benefits: [
            "Proactive resource planning instead of reactive firefighting",
            "Clear confidence intervals and explainable feature drivers",
            "Outputs surfaced directly inside your existing dashboards",
          ],
          technologies: ["Python", "Scikit-learn", "PostgreSQL", "FastAPI"],
        },
        {
          slug: "customer-churn-prediction",
          name: "Customer Churn Prediction",
          tagline: "Identify at-risk accounts early so your team can retain them proactively.",
          description:
            "Behavioral scoring models that track usage drop-offs, support friction, and billing patterns to flag accounts showing early churn signals—triggering timely retention workflows.",
          useCases: [
            "Subscription SaaS products alerting customer success before renewal risk.",
            "Service retainers identifying disengaged clients weeks before cancellation.",
            "Retail loyalty programs spotting lapsing repeat buyers for targeted offers.",
          ],
          benefits: [
            "Protect recurring revenue with early intervention",
            "Understand the exact behavioral drivers behind customer drop-off",
            "Automated alerts piped into CRM or Slack for account owners",
          ],
          technologies: ["Python", "XGBoost / LightGBM", "CRM Webhooks", "SQL"],
        },
        {
          slug: "sales-forecasting",
          name: "Sales Forecasting",
          tagline: "Time-series revenue and demand projections built on clean historical data.",
          description:
            "Custom forecasting models incorporating seasonality, promotions, channel mix, and pipeline velocity to give founders and finance teams reliable revenue and inventory projections.",
          useCases: [
            "Retail chains forecasting monthly revenue and stock replenishment by branch.",
            "B2B teams projecting quarterly bookings from live CRM pipeline stages.",
            "D2C brands planning ad spend and cash flow around seasonal demand.",
          ],
          benefits: [
            "Tighter cash-flow and inventory purchasing decisions",
            "Scenario modeling for best-case, baseline, and conservative plans",
            "Automated weekly or monthly forecast refreshes",
          ],
          technologies: ["Python", "Time-Series Modeling", "DuckDB", "Next.js Dashboards"],
        },
        {
          slug: "anomaly-detection",
          name: "Anomaly Detection",
          tagline: "Automated monitoring that catches unusual spikes, drift, or failures early.",
          description:
            "Real-time and batch anomaly detection engines designed to flag irregular transactions, telemetry drift, inventory shrinkage, or sudden funnel drops with minimal false alarms.",
          useCases: [
            "Monitoring high-frequency billing or payment streams for irregular patterns.",
            "Detecting unexpected drops in website conversion or API health.",
            "Flagging unusual inventory discrepancies across retail branches.",
          ],
          benefits: [
            "Spot costly operational issues hours or days earlier",
            "Tuned thresholds to minimize alert fatigue",
            "Instant notifications routed to email, Slack, or incident dashboards",
          ],
          technologies: ["Python", "PyTorch / Isolation Forest", "FastAPI", "Time-Series"],
        },
        {
          slug: "data-visualization",
          name: "Data Visualization",
          tagline: "Editorial-grade interactive charts and visual telemetry built for clarity.",
          description:
            "Custom web-based data visualizations that transform complex multi-dimensional datasets into intuitive, responsive, interactive visual narratives for leadership and clients.",
          useCases: [
            "Executive KPI portals replacing dense static spreadsheet reports.",
            "Client-facing analytics modules embedded inside SaaS applications.",
            "Operational heatmaps showing clinic or store utilization by hour.",
          ],
          benefits: [
            "Instant comprehension of complex operational metrics",
            "Interactive filtering, date ranges, and drill-down views",
            "Styled natively to match your brand design system",
          ],
          technologies: ["React", "TypeScript", "SVG / Canvas", "REST / SQL"],
        },
        {
          slug: "business-intelligence",
          name: "Business Intelligence",
          tagline: "Unified reporting pipelines turning scattered tools into one source of truth.",
          description:
            "End-to-end BI architecture connecting your billing, CRM, inventory, and marketing data into clean analytical schemas and automated executive reporting dashboards.",
          useCases: [
            "Multi-branch businesses consolidating daily revenue and margin reporting.",
            "Founders tracking CAC, LTV, and retention across disparate SaaS tools.",
            "Finance teams eliminating manual end-of-week spreadsheet compilation.",
          ],
          benefits: [
            "Single trusted definition of every core business KPI",
            "Automated data refreshes with zero manual spreadsheet merging",
            "Exportable board-ready summaries and live drill-downs",
          ],
          technologies: ["PostgreSQL", "DuckDB", "Python ETL", "Next.js BI"],
        },
        {
          slug: "custom-ml-models",
          name: "Custom ML Models",
          tagline: "Domain-specific classification, NLP, and scoring models tailored to your data.",
          description:
            "When off-the-shelf APIs fall short, we design, train, and evaluate custom machine learning models on your proprietary datasets—prioritizing interpretability, speed, and low inference cost.",
          useCases: [
            "Automated document classification and structured entity extraction.",
            "Custom recommendation or matching engines for niche marketplaces.",
            "Risk, quality, or priority scoring models tailored to industry rules.",
          ],
          benefits: [
            "Higher accuracy on domain-specific terminology and edge cases",
            "Predictable, low inference costs compared to oversized generic models",
            "Reproducible training pipelines and clear evaluation benchmarks",
          ],
          technologies: ["Python", "PyTorch", "Scikit-learn", "Hugging Face"],
        },
        {
          slug: "model-deployment",
          name: "Model Deployment",
          tagline: "Productionize notebooks into fast, monitored, API-ready inference services.",
          description:
            "We bridge the gap between data science prototypes and production software—packaging models into containerized APIs with versioning, latency monitoring, and drift checks.",
          useCases: [
            "Turning an internal Python notebook into a live API consumed by a web app.",
            "Setting up scheduled batch scoring jobs that write back to PostgreSQL.",
            "Adding latency, accuracy, and input-drift monitoring to existing ML services.",
          ],
          benefits: [
            "Reliable low-latency inference ready for real user traffic",
            "Clean version control and safe rollback strategies",
            "Full observability into model health and prediction quality",
          ],
          technologies: ["FastAPI", "Docker", "Python", "CI/CD", "Cloud Run / Workers"],
        },
      ],
      [
        "Data audit & feasibility baseline",
        "Model training, validation & API packaging",
        "Dashboard integration & drift monitoring",
      ]
    ),
  },
  {
    number: "04",
    slug: "finance-billing-systems",
    title: "Finance & Billing Systems",
    shortTitle: "Finance & Billing",
    visualVariant: "finance",
    accent: "violet",
    eyebrow: "Division 04 · Financial Engineering",
    headline: "Precision billing, GST compliance, and live financial visibility.",
    summary:
      "We engineer custom invoicing, GST billing, expense tracking, and financial reporting software built for speed at the counter and audit-ready accuracy at month-end.",
    idealFor: ["Retail Businesses", "Distributors", "Clinics", "Agencies", "SMEs"],
    coreBenefits: [
      "Generate accurate GST-compliant invoices in seconds",
      "Eliminate month-end reconciliation headaches and billing leaks",
      "See real-time receivables, expenses, and cash flow in one dashboard",
    ],
    technologies: [
      "Next.js & TypeScript",
      "PostgreSQL",
      "PDF Generation",
      "GST Tax Rules Engine",
      "Payment Gateways",
      "Audit-Ready Ledgers",
    ],
    services: hydrateServices(
      [
        {
          slug: "gst-billing-software",
          name: "GST Billing Software",
          tagline: "Custom GST-compliant billing tailored to your catalog, tax slabs, and counter speed.",
          description:
            "Fast, keyboard-friendly GST billing applications supporting HSN/SAC codes, CGST/SGST/IGST calculations, thermal or A4 PDF prints, credit notes, and clean return-ready exports.",
          useCases: [
            "Retail counters needing fast barcode/SKU checkout with automatic tax splits.",
            "Wholesalers managing B2B GSTIN validation, e-invoice fields, and credit terms.",
            "Service businesses issuing itemized GST tax invoices with branded PDFs.",
          ],
          benefits: [
            "Zero manual tax calculation mistakes across states and tax slabs",
            "Clean accountant-ready GST summaries at the click of a button",
            "Custom invoice branding and multi-branch numbering series",
          ],
          technologies: ["TypeScript", "PostgreSQL", "GST Rules Engine", "PDF Engine"],
        },
        {
          slug: "invoice-generation",
          name: "Invoice Generation",
          tagline: "Automated recurring and milestone invoicing with instant delivery.",
          description:
            "Streamlined invoicing engines that generate branded PDF invoices from approved quotes, retainers, or completed orders—and deliver them automatically via email or WhatsApp.",
          useCases: [
            "Agencies and consultants automating monthly retainer invoicing.",
            "Clinics generating itemized consultation, lab, and pharmacy bills.",
            "B2B teams converting approved proposals into invoices with one click.",
          ],
          benefits: [
            "Get paid faster with instant, error-free invoice dispatch",
            "Consistent numbering, branding, and payment link embedding",
            "Automatic ledger updates the moment an invoice is issued",
          ],
          technologies: ["Next.js", "PDF Generation", "Email / WhatsApp APIs", "PostgreSQL"],
        },
        {
          slug: "expense-management",
          name: "Expense Management",
          tagline: "Capture, categorize, and approve business expenses with full visibility.",
          description:
            "Structured expense tracking tools with receipt uploads, category budgets, manager approval workflows, and vendor payout histories so every rupee or dollar is accounted for.",
          useCases: [
            "Multi-branch retail or clinic teams logging petty cash and vendor bills.",
            "Founders reviewing monthly department spend against budget caps.",
            "Remote teams submitting travel and software receipts for reimbursement.",
          ],
          benefits: [
            "Real-time visibility into operating costs before month-end",
            "Digital receipt archives linked to every ledger entry",
            "Simple approval rules that prevent unauthorized spend",
          ],
          technologies: ["Next.js", "Cloud Storage", "Role Approvals", "PostgreSQL"],
        },
        {
          slug: "financial-reporting",
          name: "Financial Reporting",
          tagline: "Automated P&L snapshots, tax summaries, and branch-level margin reports.",
          description:
            "Custom financial reporting suites translating live billing, payment, and expense records into clean executive statements, receivable aging reports, and downloadable spreadsheets.",
          useCases: [
            "Owners comparing branch-by-branch revenue, discounts, and net margins.",
            "Finance leads generating monthly receivable aging and tax liability reports.",
            "Founders exporting clean summaries for accountants and investors.",
          ],
          benefits: [
            "Eliminate days of manual Excel reconciliation every month",
            "Drill down from high-level totals straight to individual invoices",
            "Scheduled PDF or CSV exports for leadership and auditors",
          ],
          technologies: ["PostgreSQL", "SQL Aggregations", "React Charts", "CSV / PDF Export"],
        },
        {
          slug: "payment-tracking",
          name: "Payment Tracking",
          tagline: "Track paid, partial, and overdue balances with automated reminders.",
          description:
            "Receivables management modules linking payment gateways, bank transfers, UPI, and cash entries directly to open invoices—complete with partial-payment support and polite overdue nudges.",
          useCases: [
            "B2B distributors tracking 30/60-day credit balances across buyers.",
            "Service firms embedding one-click payment links inside every invoice.",
            "Clinics reconciling cash, card, and UPI collections at shift close.",
          ],
          benefits: [
            "Improve cash flow with automated payment reminders",
            "Instant clarity on overdue accounts and partial settlements",
            "Automatic reconciliation with online payment webhooks",
          ],
          technologies: ["Razorpay / Stripe APIs", "Webhooks", "PostgreSQL", "Notifications"],
        },
        {
          slug: "inventory-integration",
          name: "Inventory Integration",
          tagline: "Keep stock counts and billing synchronized in real time on every sale.",
          description:
            "Tightly coupled billing and inventory architecture that deducts stock automatically on invoice generation, handles returns/credit notes, and flags low-stock SKUs immediately.",
          useCases: [
            "Retail stores preventing overselling across counter POS and online orders.",
            "Clinic pharmacies tracking batch numbers, expiry dates, and stock levels.",
            "Wholesalers syncing purchase orders, warehouse stock, and sales bills.",
          ],
          benefits: [
            "Accurate live stock valuation and cost-of-goods visibility",
            "Eliminate manual stock reconciliation after busy sales days",
            "Automated reorder alerts before top-selling items run out",
          ],
          technologies: ["PostgreSQL Transactions", "Barcode Support", "Next.js", "REST APIs"],
        },
        {
          slug: "accounting-dashboards",
          name: "Accounting Dashboards",
          tagline: "A clean executive cockpit for revenue, receivables, payables, and cash flow.",
          description:
            "Role-based financial command centers giving business owners and finance teams an instant, visual pulse on daily collections, pending dues, tax liabilities, and net cash position.",
          useCases: [
            "Founders checking daily collections and bank-ready summaries from mobile or desktop.",
            "Accountants reviewing tax ledgers, journal exports, and vendor payables.",
            "Multi-outlet operators monitoring store-level financial health in real time.",
          ],
          benefits: [
            "Executive clarity without wading through complex legacy accounting UIs",
            "Clean exports compatible with external accounting workflows",
            "Role-restricted financial views for owners vs. billing staff",
          ],
          technologies: ["Next.js", "TypeScript", "Interactive Charts", "PostgreSQL"],
        },
      ],
      [
        "Tax, ledger & workflow mapping",
        "Transactional database & billing engine",
        "Staff onboarding & reconciliation testing",
      ]
    ),
  },
  {
    number: "05",
    slug: "clinic-business-management",
    title: "Clinic & Business Management Systems",
    shortTitle: "Clinic & Business",
    visualVariant: "management",
    accent: "blue",
    eyebrow: "Division 05 · Operational Platforms",
    headline: "Unified management systems built for clinics and growing businesses.",
    summary:
      "We engineer bespoke operational software for healthcare clinics and multi-department businesses—replacing fragmented tools and spreadsheets with calm, fast, role-based platforms.",
    idealFor: ["Clinics & Polyclinics", "Diagnostic Centers", "SMEs", "Retail Groups", "Enterprises"],
    coreBenefits: [
      "Tailored to your real front-desk, clinical, or operational workflow",
      "Role-based workspaces for doctors, reception, managers, and leadership",
      "Unify scheduling, records, billing, inventory, and analytics in one place",
    ],
    technologies: [
      "Next.js & TypeScript",
      "PostgreSQL",
      "Role-Based Auth",
      "WhatsApp & SMS APIs",
      "PDF Prescriptions & Bills",
      "Real-Time Dashboards",
    ],
    services: hydrateServices(
      [
        // Clinic Systems
        {
          slug: "patient-registration",
          name: "Patient Registration",
          subgroup: "Clinic Systems",
          tagline: "Fast digital intake and unified patient profiles at the front desk or online.",
          description:
            "Streamlined patient onboarding workflows supporting quick phone-number lookup, demographic capture, medical history tags, consent records, and instant unique patient IDs.",
          useCases: [
            "Busy outpatient clinics cutting lobby registration time to under 30 seconds.",
            "New patients completing pre-visit intake forms on their phone before arrival.",
            "Multi-branch clinics sharing one unified patient profile across locations.",
          ],
          benefits: [
            "Eliminate paper clipboards and duplicate patient records",
            "Instant lookup for returning patients and family members",
            "Clean intake data ready for the doctor before consultation",
          ],
          technologies: ["Next.js", "PostgreSQL", "Mobile Forms", "Role Auth"],
        },
        {
          slug: "appointment-management",
          name: "Appointment Management",
          subgroup: "Clinic Systems",
          tagline: "Real-time booking, walk-in queues, and visit status orchestration.",
          description:
            "Centralized appointment boards managing booked slots, walk-in tokens, check-in status, rescheduling, and cancellations so reception and doctors stay effortlessly synchronized.",
          useCases: [
            "Front desks balancing scheduled visits alongside walk-in queues.",
            "Patients booking or rescheduling slots online or via WhatsApp.",
            "Clinics tracking waiting-room times and consultation throughput.",
          ],
          benefits: [
            "Shorter patient wait times and calmer front-desk operations",
            "Zero overlapping bookings across rooms or specialists",
            "Clear live visibility of checked-in, in-room, and completed visits",
          ],
          technologies: ["Next.js", "Real-Time Sync", "Calendar Logic", "PostgreSQL"],
        },
        {
          slug: "doctor-scheduling",
          name: "Doctor Scheduling",
          subgroup: "Clinic Systems",
          tagline: "Multi-doctor shift rosters, slot rules, and multi-location availability.",
          description:
            "Flexible scheduling modules built for specialist availability, custom consultation durations, recurring shifts, leave blocks, and multi-branch clinic calendars.",
          useCases: [
            "Polyclinics coordinating visiting specialists across morning and evening shifts.",
            "Dental or physiotherapy practices assigning both practitioner and treatment room.",
            "Doctors viewing their daily schedule cleanly on tablet or mobile.",
          ],
          benefits: [
            "Maximize clinician utilization without manual roster conflicts",
            "Instant slot updates when a doctor adjusts hours or takes leave",
            "Support for distinct consultation types and slot lengths",
          ],
          technologies: ["TypeScript", "PostgreSQL", "Calendar Engine", "Responsive UI"],
        },
        {
          slug: "patient-records",
          name: "Patient Records",
          subgroup: "Clinic Systems",
          tagline: "Structured, searchable longitudinal visit history and clinical attachments.",
          description:
            "Secure digital patient records organizing past visits, vitals, clinical notes, lab reports, and imaging attachments in a clean timeline built for rapid doctor review.",
          useCases: [
            "Doctors reviewing prior visits, allergies, and lab uploads in seconds.",
            "Specialty clinics maintaining structured follow-up notes across care plans.",
            "Multi-doctor practices ensuring continuity of care across handoffs.",
          ],
          benefits: [
            "Instant chronological clinical context during consultations",
            "Role-restricted access protecting sensitive patient data",
            "No more hunting through physical files or scattered folders",
          ],
          technologies: ["PostgreSQL", "Encrypted Storage", "Role-Based Access", "Next.js"],
        },
        {
          slug: "prescription-workflows",
          name: "Prescription Workflows",
          subgroup: "Clinic Systems",
          tagline: "Fast digital prescriptions with templates, printouts, and pharmacy sync.",
          description:
            "Clinician-friendly prescription builders featuring searchable medicine catalogs, dosage templates, clean branded PDF printouts, and optional WhatsApp or in-house pharmacy delivery.",
          useCases: [
            "Doctors generating legible, standardized prescriptions in under 20 seconds.",
            "Clinics automatically sharing digital prescriptions and follow-up dates with patients.",
            "In-house pharmacies receiving prescription queues directly from the consult room.",
          ],
          benefits: [
            "Eliminate illegible handwriting and repetitive typing",
            "Reusable specialty templates speed up every consultation",
            "Consistent clinical records linked directly to the patient profile",
          ],
          technologies: ["Next.js", "PDF Engine", "Medicine Templates", "WhatsApp API"],
        },
        {
          slug: "clinic-billing",
          name: "Clinic Billing",
          subgroup: "Clinic Systems",
          tagline: "Integrated consultation, procedure, lab, and pharmacy billing.",
          description:
            "Unified healthcare billing tied directly to completed appointments and prescriptions—supporting itemized receipts, discounts, split payments (cash/UPI/card), and daily shift reconciliation.",
          useCases: [
            "Front desks generating combined consultation and procedure receipts in one click.",
            "Clinics reconciling daily cash, card, and UPI collections at shift close.",
            "Multi-doctor practices tracking revenue splits and service-line totals.",
          ],
          benefits: [
            "Eliminate billing leakage between consultation room and front desk",
            "Fast patient checkout with clean branded receipts",
            "Accurate daily and monthly revenue reporting for clinic owners",
          ],
          technologies: ["TypeScript", "PostgreSQL", "PDF Receipts", "Payment Tracking"],
        },
        {
          slug: "automated-reminders",
          name: "Automated Reminders",
          subgroup: "Clinic Systems",
          tagline: "Timely WhatsApp, SMS, and email reminders that reduce missed visits.",
          description:
            "Event-driven patient communication workflows sending booking confirmations, pre-visit reminders, post-consultation follow-up prompts, and periodic checkup nudges automatically.",
          useCases: [
            "Sending 24-hour and 2-hour appointment reminders via WhatsApp or SMS.",
            "Prompting dental, dermatology, or chronic-care patients for scheduled follow-ups.",
            "Collecting post-visit feedback automatically after checkout.",
          ],
          benefits: [
            "Significantly lower appointment no-show rates",
            "Higher patient retention and care-plan adherence",
            "Zero manual reminder calls for reception staff",
          ],
          technologies: ["WhatsApp Cloud API", "SMS / Email", "Scheduled Jobs", "Webhooks"],
        },
        // Business Management Systems
        {
          slug: "crm-systems",
          name: "CRM Systems",
          subgroup: "Business Management",
          tagline: "Custom sales pipelines, deal tracking, and client relationship hubs.",
          description:
            "Bespoke CRM platforms built around your exact sales cycle—combining lead capture, visual deal pipelines, interaction timelines, follow-up tasks, and conversion analytics.",
          useCases: [
            "B2B sales teams replacing bloated generic CRMs with a fast custom pipeline.",
            "Service businesses tracking inquiries from first touch to signed contract.",
            "Multi-channel teams unifying web, phone, and WhatsApp leads in one place.",
          ],
          benefits: [
            "100% aligned with your real sales stages and terminology",
            "No per-seat licensing fees as your sales team scales",
            "Deep integration with proposals, billing, and automation",
          ],
          technologies: ["Next.js", "TypeScript", "PostgreSQL", "Email / WhatsApp Sync"],
        },
        {
          slug: "erp-systems",
          name: "ERP Systems",
          subgroup: "Business Management",
          tagline: "Modular enterprise resource planning tailored to growing SMEs.",
          description:
            "Unified operational backbones connecting procurement, inventory, production or service delivery, billing, and executive reporting into one cohesive, fast web platform.",
          useCases: [
            "Distributors and manufacturers uniting purchase orders, stock, and dispatch.",
            "Multi-branch businesses standardizing approvals and reporting across units.",
            "SMEs outgrowing disconnected spreadsheets and legacy desktop software.",
          ],
          benefits: [
            "Real-time visibility across departments without duplicate entry",
            "Roll out module-by-module so teams adopt smoothly",
            "Full control over custom rules, approvals, and integrations",
          ],
          technologies: ["Next.js", "PostgreSQL", "Role-Based Access", "Audit Logs"],
        },
        {
          slug: "inventory-management",
          name: "Inventory Management",
          subgroup: "Business Management",
          tagline: "Real-time SKU, batch, warehouse, and reorder control.",
          description:
            "Precision inventory platforms tracking stock levels across locations, supplier purchase orders, stock transfers, batch/expiry metadata, and automated low-stock alerts.",
          useCases: [
            "Retailers managing stock across multiple stores and a central warehouse.",
            "Pharmacies and clinics tracking batch numbers and approaching expiries.",
            "Wholesalers automating supplier purchase orders when thresholds are hit.",
          ],
          benefits: [
            "Prevent stockouts on high-margin items and reduce dead inventory",
            "Live stock accuracy synchronized directly with billing and POS",
            "Clear audit history of every stock movement and adjustment",
          ],
          technologies: ["PostgreSQL", "Barcode / SKU Engine", "Next.js", "Alerting"],
        },
        {
          slug: "employee-management",
          name: "Employee Management",
          subgroup: "Business Management",
          tagline: "Streamlined attendance, shifts, leave approvals, and team directories.",
          description:
            "Clean internal HR and workforce modules covering employee profiles, shift rosters, attendance logs, leave requests, role permissions, and payroll-ready monthly summaries.",
          useCases: [
            "Clinics and retail stores managing shift schedules and daily check-ins.",
            "SMEs digitizing leave applications, approvals, and document records.",
            "Managers exporting clean monthly attendance summaries for payroll.",
          ],
          benefits: [
            "Replace paper registers and scattered WhatsApp leave messages",
            "Transparent shift visibility for both staff and supervisors",
            "Faster, error-free monthly payroll preparation",
          ],
          technologies: ["Next.js", "Role Permissions", "PostgreSQL", "CSV Export"],
        },
        {
          slug: "operational-dashboards",
          name: "Operational Dashboards",
          subgroup: "Business Management",
          tagline: "Live executive command centers for daily business performance.",
          description:
            "Custom operational dashboards aggregating real-time metrics across sales, fulfillment, team capacity, inventory, and finance—giving leaders clarity at a glance.",
          useCases: [
            "Founders reviewing daily revenue, open orders, and bottlenecks in one screen.",
            "Operations heads tracking SLA compliance and branch performance.",
            "Clinic directors monitoring daily appointments, wait times, and collections.",
          ],
          benefits: [
            "Spot operational slowdowns immediately instead of weeks later",
            "Clean, distraction-free Swiss layouts designed for daily use",
            "Accessible securely from desktop, tablet, or mobile",
          ],
          technologies: ["React", "TypeScript", "PostgreSQL", "Interactive Charts"],
        },
        {
          slug: "customer-management",
          name: "Customer Management",
          subgroup: "Business Management",
          tagline: "360-degree customer profiles uniting history, preferences, and support.",
          description:
            "Centralized customer management systems combining contact records, purchase or visit history, billing balances, loyalty tags, and communication logs in one searchable hub.",
          useCases: [
            "Retail and service brands personalizing offers from purchase history.",
            "Account managers reviewing every past invoice, ticket, and note before a call.",
            "Multi-location teams recognizing returning customers seamlessly.",
          ],
          benefits: [
            "Deliver faster, more personalized customer service at every touchpoint",
            "Retain institutional memory even when staff members change",
            "Easy segmentation for targeted campaigns and follow-ups",
          ],
          technologies: ["Next.js", "PostgreSQL", "Full-Text Search", "CRM APIs"],
        },
      ],
      [
        "Operational workflow & role mapping",
        "Modular platform architecture & UI build",
        "Data migration, staff training & ongoing SLA",
      ]
    ),
  },
];

export function getDivisionBySlug(slug: string): ServiceDivision | undefined {
  return SERVICE_DIVISIONS.find((d) => d.slug === slug);
}

export function getServiceBySlugs(
  divisionSlug: string,
  serviceSlug: string
): { division: ServiceDivision; service: ServiceOffering } | undefined {
  const division = getDivisionBySlug(divisionSlug);
  if (!division) return undefined;
  const service = division.services.find((s) => s.slug === serviceSlug);
  if (!service) return undefined;
  return { division, service };
}

export function getAllServiceParams(): { division: string; service: string }[] {
  return SERVICE_DIVISIONS.flatMap((division) =>
    division.services.map((service) => ({
      division: division.slug,
      service: service.slug,
    }))
  );
}

export const TOTAL_SERVICE_COUNT = SERVICE_DIVISIONS.reduce(
  (sum, div) => sum + div.services.length,
  0
);
