"use client";

import * as React from "react";
import Link from "next/link";
import {
  ArrowRight,
  Briefcase,
  Building2,
  CheckCircle2,
  HeartPulse,
  Layers,
  Rocket,
  ShoppingBag,
  Sparkles,
} from "lucide-react";
import { BRAND } from "@/lib/brand";
import { GlassNavbar, GradientBackground } from "@/components";
import { SiteFooter } from "@/components/home/site-footer";

interface IndustrySpec {
  id: string;
  name: string;
  tagline: string;
  Icon: React.ComponentType<{ className?: string }>;
  challenges: string[];
  opportunities: string[];
  solutions: string[];
  workflow: string[];
  benefits: string[];
  relatedServices: { label: string; href: string }[];
}

const INDUSTRIES: IndustrySpec[] = [
  {
    id: "healthcare",
    name: "Healthcare & Clinics",
    tagline: "Patient-first digital operations for clinics, polyclinics, and diagnostic centers.",
    Icon: HeartPulse,
    challenges: [
      "Long front-desk queues and manual paper/spreadsheet appointment registers.",
      "High patient no-show rates due to lack of automated reminders.",
      "Disconnected consultation notes, prescriptions, and billing.",
    ],
    opportunities: [
      "Self-service online & WhatsApp appointment booking.",
      "Unified doctor schedules, digital prescriptions, and instant receipts.",
      "Automated pre-visit and follow-up care reminders.",
    ],
    solutions: [
      "Custom Clinic & Patient Management Portal",
      "Multi-Doctor Scheduling & Queue Board",
      "WhatsApp Automated Reminder & Follow-Up Engine",
    ],
    workflow: [
      "Patient books slot online or via WhatsApp",
      "Auto-confirmation & 24h reminder sent",
      "Front-desk 1-click check-in",
      "Doctor issues digital prescription & bill",
    ],
    benefits: [
      "45% faster patient check-in",
      "Fewer missed appointments",
      "Zero billing leakage between consult & counter",
    ],
    relatedServices: [
      { label: "Appointment Management", href: "/services/clinic-business-management/appointment-management" },
      { label: "Patient Records", href: "/services/clinic-business-management/patient-records" },
      { label: "Clinic Billing", href: "/services/clinic-business-management/clinic-billing" },
    ],
  },
  {
    id: "retail",
    name: "Retail & Commerce",
    tagline: "Real-time inventory accuracy, fast GST billing, and omnichannel sales.",
    Icon: ShoppingBag,
    challenges: [
      "Stockouts on fast-moving SKUs while slow items tie up cash.",
      "Manual GST invoicing and end-of-month reconciliation errors.",
      "Disconnected in-store POS and online storefront inventory.",
    ],
    opportunities: [
      "Real-time stock deduction on every counter or online sale.",
      "Instant GST-compliant billing with barcode & thermal print support.",
      "Predictive low-stock alerts and branch-level margin visibility.",
    ],
    solutions: [
      "Custom GST Billing & POS Engine",
      "Multi-Store Inventory & Reorder System",
      "High-Speed E-Commerce Storefront",
    ],
    workflow: [
      "Scan SKU at counter or online checkout",
      "Auto-calculate CGST/SGST & issue invoice",
      "Deduct live warehouse stock",
      "Trigger reorder alert at threshold",
    ],
    benefits: [
      "Sub-3-second invoice generation",
      "100% GST tax accuracy",
      "Live multi-branch stock visibility",
    ],
    relatedServices: [
      { label: "GST Billing Software", href: "/services/finance-billing-systems/gst-billing-software" },
      { label: "Inventory Integration", href: "/services/finance-billing-systems/inventory-integration" },
      { label: "E-Commerce Platforms", href: "/services/website-application-development/ecommerce-platforms" },
    ],
  },
  {
    id: "startups",
    name: "Startups",
    tagline: "Launch fast with investor-grade web platforms and AI-native workflows.",
    Icon: Rocket,
    challenges: [
      "Slow time-to-market with bloated agency timelines.",
      "Founders overwhelmed by repetitive customer onboarding & support.",
      "Generic templates that fail to differentiate the product.",
    ],
    opportunities: [
      "High-converting flagship website paired with a custom SaaS MVP.",
      "AI customer support agent resolving tier-1 questions 24/7.",
      "Automated lead capture, qualification, and CRM sync.",
    ],
    solutions: [
      "Custom Next.js Web App & Flagship Site",
      "AI Customer Support & Onboarding Agent",
      "Automated Waitlist & Lead Pipeline",
    ],
    workflow: [
      "Visitor explores product & asks AI agent",
      "AI answers from docs & qualifies lead",
      "Qualified prospect books founder demo",
      "CRM & Slack notified automatically",
    ],
    benefits: [
      "Launch production v1 in weeks",
      "24/7 instant customer support",
      "100% owned TypeScript codebase",
    ],
    relatedServices: [
      { label: "AI Customer Support Agents", href: "/services/ai-automation/ai-customer-support-agents" },
      { label: "Custom Web Applications", href: "/services/website-application-development/custom-web-applications" },
      { label: "Landing Pages", href: "/services/website-application-development/landing-pages" },
    ],
  },
  {
    id: "professional-services",
    name: "Professional Services",
    tagline: "Client portals, automated intake, and effortless retainer management.",
    Icon: Briefcase,
    challenges: [
      "Scattered client emails, files, and status update requests.",
      "Manual proposal drafting and monthly retainer invoicing.",
      "No single view of active engagements and pending receivables.",
    ],
    opportunities: [
      "Branded self-service client portal for files, milestones & bills.",
      "Automated client intake forms synced to CRM.",
      "Recurring invoice generation with instant payment links.",
    ],
    solutions: [
      "Branded Client Management Portal",
      "Automated Proposal & Retainer Billing",
      "CRM & Document Workflow Automation",
    ],
    workflow: [
      "Client submits structured intake brief",
      "Portal workspace & milestones created",
      "Deliverables shared & approved",
      "Monthly invoice dispatched automatically",
    ],
    benefits: [
      "15+ hours/week saved on admin",
      "Premium client experience",
      "Faster invoice-to-cash cycle",
    ],
    relatedServices: [
      { label: "Customer Portals", href: "/services/website-application-development/customer-portals" },
      { label: "Invoice Generation", href: "/services/finance-billing-systems/invoice-generation" },
      { label: "CRM Automation", href: "/services/ai-automation/crm-automation" },
    ],
  },
  {
    id: "smb",
    name: "Small & Medium Businesses",
    tagline: "Replace scattered spreadsheets with one unified CRM, billing & analytics hub.",
    Icon: Building2,
    challenges: [
      "Sales, billing, and expenses trapped in disconnected spreadsheets.",
      "Delayed visibility into cash flow and overdue invoices.",
      "Per-seat SaaS subscriptions draining monthly budgets.",
    ],
    opportunities: [
      "Unified CRM, invoicing, and executive KPI dashboard.",
      "Automated payment reminders and expense approvals.",
      "Custom software owned outright with zero per-seat fees.",
    ],
    solutions: [
      "Unified CRM + Billing + Analytics Suite",
      "Automated Receivables & Expense Tracking",
      "Executive Operational Dashboard",
    ],
    workflow: [
      "Lead enters CRM pipeline",
      "Quote converts to GST invoice in 1 click",
      "Payment status syncs to ledger",
      "Live P&L & cash-flow dashboard updates",
    ],
    benefits: [
      "Single source of truth across teams",
      "Zero per-seat SaaS bloat",
      "Real-time financial & sales clarity",
    ],
    relatedServices: [
      { label: "CRM Systems", href: "/services/clinic-business-management/crm-systems" },
      { label: "Accounting Dashboards", href: "/services/finance-billing-systems/accounting-dashboards" },
      { label: "Operational Dashboards", href: "/services/clinic-business-management/operational-dashboards" },
    ],
  },
  {
    id: "enterprises",
    name: "Corporate Enterprises",
    tagline: "High-reliability AI automation, data pipelines, and legacy modernization.",
    Icon: Layers,
    challenges: [
      "Siloed legacy databases and manual cross-department handoffs.",
      "Need for private, auditable AI deployments with strict access control.",
      "Delayed anomaly detection across high-volume operations.",
    ],
    opportunities: [
      "Private RAG & AI assistants with role-based permissions.",
      "Real-time ML anomaly detection & executive BI pipelines.",
      "Resilient API middleware connecting legacy ERPs to modern UIs.",
    ],
    solutions: [
      "Private Enterprise AI & RAG Architecture",
      "Real-Time ML Anomaly & Telemetry Pipelines",
      "API Middleware & Legacy Modernization",
    ],
    workflow: [
      "Ingest data from ERP & telemetry APIs",
      "Run ML anomaly & AI classification",
      "Route verified alerts to teams",
      "Log full audit trail for compliance",
    ],
    benefits: [
      "99.9%+ pipeline reliability",
      "Full data privacy & auditability",
      "Seamless legacy system integration",
    ],
    relatedServices: [
      { label: "API Integrations", href: "/services/ai-automation/api-integrations" },
      { label: "Anomaly Detection", href: "/services/machine-learning-data-science/anomaly-detection" },
      { label: "ERP Systems", href: "/services/clinic-business-management/erp-systems" },
    ],
  },
];

function IndustryDemoPanel({ industryId }: { industryId: string }) {
  const [clinicFilter, setClinicFilter] = React.useState<"All" | "Checked In" | "Scheduled">("All");
  const [retailTab, setRetailTab] = React.useState<"inventory" | "billing">("inventory");
  const [startupStep, setStartupStep] = React.useState<0 | 1 | 2>(0);
  const [smbView, setSmbView] = React.useState<"crm" | "billing" | "analytics">("crm");

  return (
    <div className="rounded-2xl border border-black/[0.08] bg-[#FAF8F5] p-5 shadow-inner">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-black/[0.06] pb-3">
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#111318]">
          <Sparkles className="h-3.5 w-3.5 text-[#FF6A1A]" />
          Interactive Solution Preview
        </span>
        <span className="rounded-full bg-[#FFF3EB] px-2.5 py-0.5 font-mono text-[0.625rem] font-medium uppercase tracking-wider text-[#FF6A1A]">
          Fictional Demo Data
        </span>
      </div>

      {industryId === "healthcare" && (
        <div>
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <p className="text-xs font-semibold text-[#111318]">
              Simulated Appointment Booking Dashboard
            </p>
            <div className="flex gap-1.5">
              {(["All", "Checked In", "Scheduled"] as const).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setClinicFilter(tab)}
                  className={`rounded-full px-2.5 py-1 text-[0.6875rem] font-medium cursor-pointer ${
                    clinicFilter === tab
                      ? "bg-[#111318] text-white"
                      : "bg-white text-[#4B5563] border border-black/10"
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>
          <div className="space-y-2">
            {[
              { time: "09:30 AM", patient: "Aarav Mehta (Demo)", doctor: "Dr. Kapoor", status: "Checked In" },
              { time: "10:00 AM", patient: "Priya Nair (Demo)", doctor: "Dr. Kapoor", status: "Scheduled" },
              { time: "10:30 AM", patient: "Rohan Das (Demo)", doctor: "Dr. Verma", status: "Checked In" },
            ]
              .filter((r) => clinicFilter === "All" || r.status === clinicFilter)
              .map((row) => (
                <div
                  key={row.time + row.patient}
                  className="flex items-center justify-between rounded-xl border border-black/[0.06] bg-white px-3.5 py-2.5 text-xs"
                >
                  <div>
                    <p className="font-semibold text-[#111318]">{row.patient}</p>
                    <p className="text-[0.6875rem] text-[#6B7280]">
                      {row.time} · {row.doctor}
                    </p>
                  </div>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-[0.625rem] font-semibold ${
                      row.status === "Checked In"
                        ? "bg-emerald-50 text-emerald-700"
                        : "bg-[#FFF3EB] text-[#FF6A1A]"
                    }`}
                  >
                    {row.status}
                  </span>
                </div>
              ))}
          </div>
        </div>
      )}

      {industryId === "retail" && (
        <div>
          <div className="mb-3 flex items-center justify-between">
            <p className="text-xs font-semibold text-[#111318]">
              Inventory &amp; GST Billing Dashboard
            </p>
            <div className="flex gap-1.5">
              {(["inventory", "billing"] as const).map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setRetailTab(t)}
                  className={`rounded-full px-2.5 py-1 text-[0.6875rem] font-medium capitalize cursor-pointer ${
                    retailTab === t
                      ? "bg-[#111318] text-white"
                      : "bg-white text-[#4B5563] border border-black/10"
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>
          {retailTab === "inventory" ? (
            <div className="space-y-2">
              {[
                { sku: "SKU-104 · Wireless Mouse (Demo)", stock: "42 units", state: "Healthy" },
                { sku: "SKU-209 · USB-C Hub (Demo)", stock: "6 units", state: "Low Stock" },
              ].map((item) => (
                <div
                  key={item.sku}
                  className="flex items-center justify-between rounded-xl border border-black/[0.06] bg-white px-3.5 py-2.5 text-xs"
                >
                  <span className="font-medium text-[#111318]">{item.sku}</span>
                  <span className={item.state === "Low Stock" ? "font-semibold text-[#FF6A1A]" : "text-emerald-700"}>
                    {item.stock} · {item.state}
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <div className="rounded-xl border border-black/[0.06] bg-white p-3.5 text-xs space-y-1.5">
              <div className="flex justify-between font-semibold text-[#111318]">
                <span>Sample GST Invoice #INV-2026-041</span>
                <span className="text-[#FF6A1A]">₹14,160</span>
              </div>
              <p className="text-[0.6875rem] text-[#6B7280]">
                Subtotal ₹12,000 + CGST 9% (₹1,080) + SGST 9% (₹1,080)
              </p>
            </div>
          )}
        </div>
      )}

      {industryId === "startups" && (
        <div>
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <p className="text-xs font-semibold text-[#111318]">
              Website + AI Support Workflow
            </p>
            <div className="flex gap-1">
              {["1. Visitor", "2. AI Agent", "3. Booked"].map((label, i) => (
                <button
                  key={label}
                  type="button"
                  onClick={() => setStartupStep(i as 0 | 1 | 2)}
                  className={`rounded-full px-2.5 py-1 text-[0.625rem] font-medium cursor-pointer ${
                    startupStep === i
                      ? "bg-[#FF6A1A] text-white"
                      : "bg-white text-[#4B5563] border border-black/10"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
          <div className="rounded-xl border border-black/[0.06] bg-white p-3.5 text-xs text-[#4B5563]">
            {startupStep === 0 && "Demo Visitor: “Do you support SSO and custom API webhooks on the Pro plan?”"}
            {startupStep === 1 && "Demo AI Agent: “Yes — SAML SSO and signed webhooks are included. Would you like to book a 15-min architecture call?”"}
            {startupStep === 2 && "Demo Outcome: Discovery call booked for Thursday 11:00 AM & synced to founder CRM."}
          </div>
        </div>
      )}

      {industryId === "professional-services" && (
        <div className="space-y-2">
          <p className="text-xs font-semibold text-[#111318] mb-2">
            Client Management Dashboard (Sample)
          </p>
          {[
            { client: "Apex Advisory (Demo)", stage: "Milestone 2/3 · Active", retainer: "$4,500/mo" },
            { client: "Northstar Legal (Demo)", stage: "Proposal Approved", retainer: "$3,200/mo" },
          ].map((c) => (
            <div
              key={c.client}
              className="flex items-center justify-between rounded-xl border border-black/[0.06] bg-white px-3.5 py-2.5 text-xs"
            >
              <div>
                <p className="font-semibold text-[#111318]">{c.client}</p>
                <p className="text-[0.6875rem] text-[#6B7280]">{c.stage}</p>
              </div>
              <span className="font-semibold text-[#FF6A1A]">{c.retainer}</span>
            </div>
          ))}
        </div>
      )}

      {industryId === "smb" && (
        <div>
          <div className="mb-3 flex items-center justify-between">
            <p className="text-xs font-semibold text-[#111318]">
              Combined CRM, Billing &amp; Analytics
            </p>
            <div className="flex gap-1">
              {(["crm", "billing", "analytics"] as const).map((v) => (
                <button
                  key={v}
                  type="button"
                  onClick={() => setSmbView(v)}
                  className={`rounded-full px-2.5 py-1 text-[0.625rem] font-medium uppercase cursor-pointer ${
                    smbView === v
                      ? "bg-[#111318] text-white"
                      : "bg-white text-[#4B5563] border border-black/10"
                  }`}
                >
                  {v}
                </button>
              ))}
            </div>
          </div>
          <div className="rounded-xl border border-black/[0.06] bg-white p-3.5 text-xs">
            {smbView === "crm" && "Demo Pipeline: 14 Active Deals · $48,200 Weighted Value"}
            {smbView === "billing" && "Demo Ledger: 28 Invoices Issued · 94% Collected On-Time"}
            {smbView === "analytics" && "Demo KPI: +26% MoM Net Margin · 18 hrs/wk Saved"}
          </div>
        </div>
      )}

      {industryId === "enterprises" && (
        <div className="space-y-2">
          <p className="text-xs font-semibold text-[#111318] mb-2">
            Enterprise Telemetry &amp; AI Pipeline (Sample)
          </p>
          <div className="grid grid-cols-3 gap-2 text-center">
            {[
              { k: "99.96%", v: "SLA Uptime" },
              { k: "140ms", v: "Anomaly Check" },
              { k: "100%", v: "Audit Logged" },
            ].map((m) => (
              <div key={m.v} className="rounded-xl border border-black/[0.06] bg-white p-2.5">
                <p className="font-display text-sm font-bold text-[#FF6A1A]">{m.k}</p>
                <p className="text-[0.625rem] text-[#6B7280]">{m.v}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export function SolutionsHub() {
  return (
    <div className="relative min-h-screen overflow-x-clip">
      <GradientBackground />
      <GlassNavbar ctaLabel="Start a Project" ctaHref="/#contact" />

      <main className="mx-auto max-w-7xl px-5 pt-28 pb-20 sm:px-8 sm:pt-36 lg:px-10">
        {/* Header */}
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-white/80 px-3.5 py-1.5 text-xs font-medium text-[#111318]">
            <span className="h-2 w-2 rounded-full bg-[#FF6A1A]" />
            Industry Solutions &amp; Interactive Demonstrations
          </div>
          <h1 className="mt-5 font-display text-[clamp(2.25rem,4.5vw,3.75rem)] font-bold leading-[1.05] tracking-[-0.03em] text-[#111318]">
            Tailored Solutions for{" "}
            <span className="text-[#FF6A1A]">Your Industry.</span>
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#4B5563]">
            Explore how CodeSwift addresses real operational challenges across six
            core industries—complete with interactive previews using clearly
            labeled fictional demo data.
          </p>

          {/* Quick Jump Pills */}
          <div className="mt-7 flex flex-wrap gap-2">
            {INDUSTRIES.map((ind) => (
              <a
                key={ind.id}
                href={`#${ind.id}`}
                className="rounded-full border border-black/10 bg-white/80 px-3.5 py-1.5 text-xs font-medium text-[#111318] transition-colors hover:border-[#FF6A1A] hover:text-[#FF6A1A]"
              >
                {ind.name}
              </a>
            ))}
          </div>
        </div>

        {/* 6 Industry Sections */}
        <div className="mt-14 space-y-12">
          {INDUSTRIES.map((ind, idx) => {
            const Icon = ind.Icon;
            return (
              <section
                key={ind.id}
                id={ind.id}
                className="scroll-mt-24 rounded-[2rem] border border-black/[0.08] bg-white/85 p-6 backdrop-blur-xl shadow-[0_24px_60px_-28px_rgba(17,19,24,0.14)] sm:p-8 lg:p-10"
              >
                <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
                  {/* Left Info Column */}
                  <div className="lg:col-span-7 space-y-6">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-center gap-3.5">
                        <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#FFF3EB] text-[#FF6A1A]">
                          <Icon className="h-5 w-5" />
                        </span>
                        <div>
                          <span className="font-mono text-[0.6875rem] uppercase tracking-wider text-[#FF6A1A]">
                            Industry 0{idx + 1}
                          </span>
                          <h2 className="font-display text-2xl font-bold text-[#111318]">
                            {ind.name}
                          </h2>
                        </div>
                      </div>
                    </div>

                    <p className="text-sm leading-relaxed text-[#4B5563]">
                      {ind.tagline}
                    </p>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div className="rounded-2xl border border-black/[0.06] bg-[#FAF8F5] p-4">
                        <h3 className="text-xs font-bold uppercase tracking-wider text-[#111318]">
                          Business Challenges
                        </h3>
                        <ul className="mt-2.5 space-y-1.5 text-xs text-[#4B5563]">
                          {ind.challenges.map((c) => (
                            <li key={c}>• {c}</li>
                          ))}
                        </ul>
                      </div>

                      <div className="rounded-2xl border border-black/[0.06] bg-[#FAF8F5] p-4">
                        <h3 className="text-xs font-bold uppercase tracking-wider text-[#FF6A1A]">
                          Technology Opportunities
                        </h3>
                        <ul className="mt-2.5 space-y-1.5 text-xs text-[#4B5563]">
                          {ind.opportunities.map((o) => (
                            <li key={o}>• {o}</li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <h3 className="text-xs font-bold uppercase tracking-wider text-[#111318]">
                          Proposed Solutions
                        </h3>
                        <ul className="mt-2 space-y-1.5">
                          {ind.solutions.map((s) => (
                            <li
                              key={s}
                              className="flex items-center gap-2 text-xs font-medium text-[#111318]"
                            >
                              <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#FF6A1A]" />
                              {s}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <h3 className="text-xs font-bold uppercase tracking-wider text-[#111318]">
                          Expected Operational Benefits
                        </h3>
                        <ul className="mt-2 space-y-1.5">
                          {ind.benefits.map((b) => (
                            <li
                              key={b}
                              className="flex items-center gap-2 text-xs text-[#4B5563]"
                            >
                              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                              {b}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {/* Example Workflow */}
                    <div className="rounded-2xl border border-black/[0.06] bg-[#FAF8F5] p-4">
                      <h3 className="text-xs font-bold uppercase tracking-wider text-[#111318]">
                        Example Workflow
                      </h3>
                      <div className="mt-2.5 flex flex-wrap items-center gap-2 text-xs text-[#4B5563]">
                        {ind.workflow.map((step, sIdx) => (
                          <React.Fragment key={step}>
                            <span className="rounded-lg bg-white px-2.5 py-1 font-medium text-[#111318] border border-black/[0.06]">
                              {sIdx + 1}. {step}
                            </span>
                            {sIdx < ind.workflow.length - 1 && (
                              <ArrowRight className="h-3 w-3 text-[#FF6A1A]" />
                            )}
                          </React.Fragment>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Right Interactive Demo + Related Services + Enquiry CTA */}
                  <div className="lg:col-span-5 flex flex-col justify-between gap-5">
                    <IndustryDemoPanel industryId={ind.id} />

                    <div className="rounded-2xl border border-black/[0.06] bg-[#FAF8F5] p-4">
                      <p className="text-xs font-bold uppercase tracking-wider text-[#111318]">
                        Related Services
                      </p>
                      <div className="mt-2.5 flex flex-wrap gap-2">
                        {ind.relatedServices.map((rel) => (
                          <Link
                            key={rel.href}
                            href={rel.href}
                            className="rounded-full border border-black/10 bg-white px-3 py-1 text-xs font-medium text-[#111318] transition-colors hover:border-[#FF6A1A] hover:text-[#FF6A1A]"
                          >
                            {rel.label} →
                          </Link>
                        ))}
                      </div>
                    </div>

                    <a
                      href={`mailto:${BRAND.email}?subject=${encodeURIComponent(`Project Enquiry: ${ind.name}`)}`}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#FF6A1A] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_12px_28px_-10px_rgba(255,106,26,0.6)] transition-colors hover:bg-[#E85507]"
                    >
                      Enquire for {ind.name}
                      <ArrowRight className="h-4 w-4" />
                    </a>
                  </div>
                </div>
              </section>
            );
          })}
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
