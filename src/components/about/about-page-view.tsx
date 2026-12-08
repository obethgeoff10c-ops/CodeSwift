"use client";

import * as React from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  Award,
  BarChart3,
  Bot,
  CheckCircle2,
  Code2,
  Compass,
  Globe,
  GraduationCap,
  Headphones,
  Layers,
  MessageCircle,
  MessageSquareCheck,
  Plus,
  Rocket,
  Search,
  ShieldCheck,
  UserRound,
} from "lucide-react";
import { BRAND } from "@/lib/brand";
import { CONSULTANT_PROFILE } from "@/lib/consultant-profile";
import { GlassNavbar, GradientBackground } from "@/components";
import { IntersectionStage } from "@/components/three/intersection-stage";
import { SiteFooter } from "@/components/home/site-footer";

const PHILOSOPHY_PILLARS = [
  {
    num: "01",
    title: "Solve Real Business Problems",
    desc: "Technology is a means, not an ornament. Every architecture decision starts with your operational bottleneck, customer experience, or growth goal.",
  },
  {
    num: "02",
    title: "Applied AI With Guardrails",
    desc: "We deploy AI and automation where they measurably save time or elevate responsiveness—grounded in real data, logging, and deterministic fallbacks.",
  },
  {
    num: "03",
    title: "Clarity Over Complexity",
    desc: "Simple, maintainable TypeScript and Python systems outperform over-engineered stacks. Your team should be able to operate and evolve what we ship.",
  },
  {
    num: "04",
    title: "Ownership & Transparency",
    desc: "Clean repositories, honest scope milestones, and full source-code ownership from day one—with zero vendor lock-in.",
  },
];

const EXPERTISE_AREAS = [
  {
    title: "AI & Automation",
    desc: "Custom AI support agents, voice assistants, WhatsApp workflows, and API orchestration.",
    href: "/services#ai-automation",
    Icon: Bot,
  },
  {
    title: "Website & App Engineering",
    desc: "High-speed Next.js websites, SaaS platforms, customer portals, and admin dashboards.",
    href: "/services#website-application-development",
    Icon: Globe,
  },
  {
    title: "Machine Learning & Data",
    desc: "Predictive analytics, sales forecasting, anomaly detection, and executive BI dashboards.",
    href: "/services#machine-learning-data-science",
    Icon: BarChart3,
  },
  {
    title: "Clinic & Business Systems",
    desc: "GST billing software, clinic management workflows, custom CRM, ERP, and inventory.",
    href: "/services#clinic-business-management",
    Icon: Layers,
  },
];

const APPROACH_STEPS = [
  { num: "01. Discover", desc: "Audit workflows & goals", Icon: Search },
  { num: "02. Strategize", desc: "Architect the right scope", Icon: Compass },
  { num: "03. Build", desc: "Ship weekly live builds", Icon: Code2 },
  { num: "04. Deploy", desc: "Launch & onboard team", Icon: Rocket },
  { num: "05. Support", desc: "Ongoing evolution", Icon: Headphones },
];

const WHY_REASONS = [
  {
    title: "Direct Consultant Communication",
    desc: "You speak directly with the independent consultant designing and writing your system—no account managers, no translation loss, and faster decisions.",
  },
  {
    title: "No Agency Overhead",
    desc: "Focused, senior execution without paying for layers of agency middle-management or inflated retainers.",
  },
  {
    title: "End-to-End Accountability",
    desc: "One accountable partner across product UX, AI workflows, database architecture, deployment, and post-launch refinement.",
  },
  {
    title: "Built Around Your Real Workflow",
    desc: "Whether you run a clinic, retail counter, startup, or SME, every system is engineered around how your team actually works.",
  },
];

const ABOUT_FAQS = [
  {
    id: "about-faq-1",
    q: "Who will I communicate with throughout my project?",
    a: "You communicate directly with the independent consultant at CodeSwift from initial discovery through design, development, launch, and support. There are no account-manager layers or surprise handoffs.",
  },
  {
    id: "about-faq-2",
    q: "How is CodeSwift different from a traditional software agency?",
    a: "Traditional agencies often separate sales, design, and engineering across rotating teams. As an independent technology consultancy, CodeSwift gives you direct principal-level thinking, faster iteration, and leaner, more transparent delivery.",
  },
  {
    id: "about-faq-3",
    q: "Can CodeSwift work alongside our existing internal team or tools?",
    a: "Yes. We frequently integrate into existing CRMs, accounting tools, WhatsApp channels, and cloud infrastructure—or collaborate directly with your internal stakeholders.",
  },
  {
    id: "about-faq-4",
    q: "Do we receive full ownership of the code and assets?",
    a: "Yes. Upon project completion, you own 100% of the source code, design system, and deployment documentation with zero per-seat vendor lock-in.",
  },
];

function GitHubGlyph({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

function LinkedInGlyph({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

export function AboutPageView() {
  const [openFaq, setOpenFaq] = React.useState<string | null>(ABOUT_FAQS[0].id);
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="relative min-h-screen overflow-x-clip">
      <GradientBackground />
      <GlassNavbar ctaLabel="Start a Project" ctaHref="#contact" />

      <main className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* 1. ABOUT CODESWIFT HERO + 3D INTERSECTION VISUAL */}
        <section className="pt-28 pb-16 sm:pt-36 sm:pb-20">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-white/80 px-3.5 py-1.5 text-xs font-medium text-[#111318] shadow-sm">
                <span className="h-2 w-2 rounded-full bg-[#FF6A1A]" />
                Independent Technology Consultancy
              </div>

              <h1 className="mt-6 font-display text-[clamp(2.5rem,5vw,4.25rem)] font-bold leading-[1.04] tracking-[-0.03em] text-[#111318]">
                Independent thinking.{" "}
                <span className="text-[#FF6A1A]">
                  Intelligent engineering.
                </span>
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-[#4B5563] sm:text-lg">
                CodeSwift helps businesses turn ideas into reliable digital
                solutions through AI, software engineering, machine learning and
                automation.
              </p>

              {/* Direct Communication Trust Statement */}
              <div className="mt-6 flex items-start gap-3 rounded-2xl border border-[#FF6A1A]/25 bg-[#FFF3EB]/80 p-4">
                <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#FF6A1A] text-white">
                  <MessageSquareCheck className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#111318]">
                    Direct Consultant Communication
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[#4B5563]">
                    {CONSULTANT_PROFILE.directCommunicationStatement}
                  </p>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 rounded-full bg-[#FF6A1A] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_14px_30px_-10px_rgba(255,106,26,0.65)] transition-all hover:bg-[#E85507]"
                >
                  Start a Project
                  <ArrowRight className="h-4 w-4" />
                </a>
                <Link
                  href="/portfolio"
                  className="inline-flex items-center gap-2 rounded-full border border-black/12 bg-white/85 px-6 py-3.5 text-sm font-semibold text-[#111318] shadow-sm transition-all hover:border-[#FF6A1A] hover:text-[#FF6A1A]"
                >
                  Explore Portfolio
                </Link>
              </div>
            </div>

            {/* Premium 3D Visual: Intersection of Business, Software & Intelligence */}
            <div className="lg:col-span-6">
              <div className="relative mx-auto aspect-[4/3] w-full max-w-[560px] overflow-hidden rounded-[2rem] border border-black/[0.08] bg-gradient-to-br from-[#FFF3EB] via-white to-[#FFE4D1] shadow-[0_32px_80px_-28px_rgba(255,106,26,0.25)]">
                <IntersectionStage className="h-full w-full" />
              </div>
            </div>
          </div>
        </section>

        {/* 2. TECHNOLOGY PHILOSOPHY */}
        <section className="py-14 sm:py-18">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#FF6A1A]">
              TECHNOLOGY PHILOSOPHY —
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold leading-tight text-[#111318] sm:text-4xl">
              Practical engineering built for the{" "}
              <span className="text-[#FF6A1A]">real world.</span>
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {PHILOSOPHY_PILLARS.map((item) => (
              <div
                key={item.num}
                className="rounded-2xl border border-black/[0.07] bg-white/85 p-6 backdrop-blur-xl shadow-[0_16px_40px_-24px_rgba(17,19,24,0.14)]"
              >
                <span className="font-mono text-xs font-semibold text-[#FF6A1A]">
                  {item.num}
                </span>
                <h3 className="mt-3 font-display text-lg font-bold text-[#111318]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#4B5563]">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* 3. CONFIGURABLE CONSULTANT PROFILE */}
        <section id="consultant" className="py-14 sm:py-18">
          <div className="rounded-[2rem] border border-black/[0.08] bg-white/85 p-6 backdrop-blur-xl shadow-[0_24px_60px_-28px_rgba(17,19,24,0.16)] sm:p-10">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
              {/* Portrait & Direct Links */}
              <div className="lg:col-span-4 flex flex-col justify-between">
                <div>
                  <div className="relative aspect-[4/4] w-full max-w-[280px] overflow-hidden rounded-3xl border border-black/[0.08] bg-gradient-to-br from-[#FFF3EB] via-white to-[#FFE4D1] flex items-center justify-center shadow-inner">
                    {CONSULTANT_PROFILE.photoUrl ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={CONSULTANT_PROFILE.photoUrl}
                        alt={CONSULTANT_PROFILE.photoAlt ?? CONSULTANT_PROFILE.fullName}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <div className="flex flex-col items-center px-6 text-center">
                        <span className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-[#111318] text-[#FF6A1A] shadow-md">
                          <UserRound className="h-8 w-8" />
                        </span>
                        <p className="mt-4 font-display text-sm font-bold text-[#111318]">
                          {CONSULTANT_PROFILE.fullName}
                        </p>
                        <p className="mt-1 font-mono text-[0.625rem] text-[#6B7280]">
                          Configurable portrait slot
                        </p>
                      </div>
                    )}
                  </div>

                  <div className="mt-5">
                    <h3 className="font-display text-xl font-bold text-[#111318]">
                      {CONSULTANT_PROFILE.fullName}
                    </h3>
                    <p className="mt-0.5 text-sm font-medium text-[#FF6A1A]">
                      {CONSULTANT_PROFILE.role}
                    </p>
                    {CONSULTANT_PROFILE.location && (
                      <p className="mt-1 text-xs text-[#6B7280]">
                        {CONSULTANT_PROFILE.location}
                      </p>
                    )}
                  </div>

                  {/* GitHub & LinkedIn */}
                  <div className="mt-4 flex flex-wrap items-center gap-2.5">
                    {CONSULTANT_PROFILE.githubUrl && (
                      <a
                        href={CONSULTANT_PROFILE.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full border border-black/10 bg-[#FAF8F5] px-3.5 py-1.5 text-xs font-semibold text-[#111318] transition-colors hover:border-[#FF6A1A] hover:text-[#FF6A1A]"
                      >
                        <GitHubGlyph className="h-3.5 w-3.5" />
                        GitHub
                      </a>
                    )}
                    {CONSULTANT_PROFILE.linkedinUrl && (
                      <a
                        href={CONSULTANT_PROFILE.linkedinUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full border border-black/10 bg-[#FAF8F5] px-3.5 py-1.5 text-xs font-semibold text-[#111318] transition-colors hover:border-[#FF6A1A] hover:text-[#FF6A1A]"
                      >
                        <LinkedInGlyph className="h-3.5 w-3.5" />
                        LinkedIn
                      </a>
                    )}
                  </div>
                </div>
              </div>

              {/* Bio, Skills, Education & Certifications */}
              <div className="lg:col-span-8 space-y-7">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#FF6A1A]">
                    CONSULTANT PROFILE —
                  </p>
                  <h2 className="mt-2 font-display text-2xl font-bold text-[#111318] sm:text-3xl">
                    One dedicated partner from idea to production.
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-[#4B5563] sm:text-base">
                    {CONSULTANT_PROFILE.biography}
                  </p>
                </div>

                {/* Technical Skills */}
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-[#111318]">
                    Technical Skills
                  </h3>
                  <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {CONSULTANT_PROFILE.technicalSkills.map((group) => (
                      <div
                        key={group.category}
                        className="rounded-xl border border-black/[0.06] bg-[#FAF8F5] p-3.5"
                      >
                        <p className="text-xs font-bold text-[#FF6A1A]">
                          {group.category}
                        </p>
                        <div className="mt-2 flex flex-wrap gap-1.5">
                          {group.items.map((skill) => (
                            <span
                              key={skill}
                              className="rounded-full border border-black/[0.08] bg-white px-2.5 py-0.5 font-mono text-[0.625rem] text-[#111318]"
                            >
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Configurable Education & Certifications (Zero Fabricated Entries) */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="rounded-xl border border-black/[0.06] bg-[#FAF8F5] p-4">
                    <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#111318]">
                      <GraduationCap className="h-4 w-4 text-[#FF6A1A]" />
                      Education
                    </div>
                    {CONSULTANT_PROFILE.education.length > 0 ? (
                      <ul className="mt-3 space-y-2 text-xs text-[#4B5563]">
                        {CONSULTANT_PROFILE.education.map((ed) => (
                          <li key={ed.degree + ed.institution}>
                            <p className="font-semibold text-[#111318]">{ed.degree}</p>
                            <p>
                              {ed.institution}
                              {ed.period ? ` · ${ed.period}` : ""}
                            </p>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className="mt-2.5 text-xs leading-relaxed text-[#6B7280]">
                        Academic credentials available upon request or
                        configurable in{" "}
                        <code className="font-mono text-[#111318]">
                          consultant-profile.ts
                        </code>
                        .
                      </p>
                    )}
                  </div>

                  <div className="rounded-xl border border-black/[0.06] bg-[#FAF8F5] p-4">
                    <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#111318]">
                      <Award className="h-4 w-4 text-[#FF6A1A]" />
                      Certifications
                    </div>
                    {CONSULTANT_PROFILE.certifications.length > 0 ? (
                      <ul className="mt-3 space-y-2 text-xs text-[#4B5563]">
                        {CONSULTANT_PROFILE.certifications.map((cert) => (
                          <li key={cert.title + cert.issuer}>
                            <p className="font-semibold text-[#111318]">{cert.title}</p>
                            <p>
                              {cert.issuer}
                              {cert.year ? ` · ${cert.year}` : ""}
                            </p>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className="mt-2.5 text-xs leading-relaxed text-[#6B7280]">
                        Verified certifications can be added directly in{" "}
                        <code className="font-mono text-[#111318]">
                          consultant-profile.ts
                        </code>
                        .
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 4. TECHNICAL EXPERTISE */}
        <section className="py-14 sm:py-18">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#FF6A1A]">
                TECHNICAL EXPERTISE —
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold text-[#111318]">
                Core Engineering Domains.
              </h2>
            </div>
            <Link
              href="/services"
              className="inline-flex items-center gap-2 rounded-full bg-[#111318] px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#FF6A1A] self-start sm:self-auto"
            >
              View All Services
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {EXPERTISE_AREAS.map((area) => {
              const Icon = area.Icon;
              return (
                <Link
                  key={area.title}
                  href={area.href}
                  className="group flex flex-col justify-between rounded-2xl border border-black/[0.07] bg-white/85 p-5 shadow-[0_14px_35px_-22px_rgba(17,19,24,0.14)] transition-all hover:-translate-y-0.5 hover:border-[#FF6A1A]/40"
                >
                  <div>
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#FFF3EB] text-[#FF6A1A]">
                      <Icon className="h-5 w-5" />
                    </span>
                    <h3 className="mt-4 font-display text-base font-bold text-[#111318]">
                      {area.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#6B7280]">
                      {area.desc}
                    </p>
                  </div>
                  <div className="mt-4 flex justify-end">
                    <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#111318] text-white transition-colors group-hover:bg-[#FF6A1A]">
                      <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>

        {/* 5. DEVELOPMENT APPROACH */}
        <section className="py-14 sm:py-18">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-4">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#FF6A1A]">
                DEVELOPMENT APPROACH —
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold leading-tight text-[#111318]">
                A Simple Process. A Big{" "}
                <span className="text-[#FF6A1A]">Impact.</span>
              </h2>
              <p className="mt-2 text-xs text-[#6B7280]">
                Clear milestones, weekly staging previews, and direct
                communication at every step.
              </p>
            </div>

            <div className="lg:col-span-8 grid grid-cols-2 gap-4 sm:grid-cols-5">
              {APPROACH_STEPS.map((step) => {
                const Icon = step.Icon;
                return (
                  <div
                    key={step.num}
                    className="flex flex-col items-center text-center"
                  >
                    <span className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-[#FF6A1A]/20 bg-[#FFF3EB] text-[#FF6A1A] shadow-sm">
                      <Icon className="h-5 w-5" />
                    </span>
                    <p className="mt-3 text-xs font-bold text-[#111318]">
                      {step.num}
                    </p>
                    <p className="mt-0.5 text-[0.6875rem] text-[#6B7280]">
                      {step.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 6. WHY BUSINESSES WORK WITH CODESWIFT */}
        <section className="py-14 sm:py-18">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#FF6A1A]">
                TRUST &amp; PARTNERSHIP —
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold leading-tight text-[#111318]">
                Why businesses work with{" "}
                <span className="text-[#FF6A1A]">CodeSwift.</span>
              </h2>
              <div className="mt-5 inline-flex items-center gap-2 rounded-xl border border-black/[0.08] bg-white/80 px-3.5 py-2.5 text-xs font-medium text-[#111318]">
                <ShieldCheck className="h-4 w-4 text-[#FF6A1A]" />
                Direct, accountable principal engineering
              </div>
            </div>

            <div className="lg:col-span-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {WHY_REASONS.map((reason) => (
                <div
                  key={reason.title}
                  className="rounded-2xl border border-black/[0.07] bg-white/85 p-5 shadow-[0_14px_35px_-22px_rgba(17,19,24,0.14)]"
                >
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-[#FF6A1A]" />
                    <h3 className="font-display text-base font-bold text-[#111318]">
                      {reason.title}
                    </h3>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-[#4B5563]">
                    {reason.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 7. FREQUENTLY ASKED QUESTIONS */}
        <section className="py-14 sm:py-18">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#FF6A1A]">
                FAQ —
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold leading-tight text-[#111318]">
                Clear answers before we{" "}
                <span className="text-[#FF6A1A]">begin.</span>
              </h2>
            </div>

            <div className="lg:col-span-8 space-y-3">
              {ABOUT_FAQS.map((item) => {
                const isOpen = openFaq === item.id;
                return (
                  <div
                    key={item.id}
                    className="overflow-hidden rounded-2xl border border-black/[0.08] bg-white/85 backdrop-blur-xl"
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaq(isOpen ? null : item.id)}
                      className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left cursor-pointer"
                    >
                      <span className="font-display text-sm font-bold text-[#111318] sm:text-base">
                        {item.q}
                      </span>
                      <span
                        className={`inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-black/10 transition-transform ${
                          isOpen
                            ? "rotate-45 bg-[#FF6A1A] text-white border-[#FF6A1A]"
                            : "bg-[#FAF8F5] text-[#111318]"
                        }`}
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={prefersReducedMotion ? { opacity: 1 } : { height: 0, opacity: 0 }}
                          animate={prefersReducedMotion ? { opacity: 1 } : { height: "auto", opacity: 1 }}
                          exit={prefersReducedMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
                          transition={{ duration: 0.22, ease: "easeOut" }}
                        >
                          <div className="border-t border-black/[0.06] px-5 pb-4 pt-3 text-sm leading-relaxed text-[#4B5563]">
                            {item.a}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 8. DARK CTA BANNER (Matching Reference Image) */}
        <section id="contact" className="pb-20 pt-6">
          <div className="relative overflow-hidden rounded-[2rem] bg-[#0B0D12] px-6 py-10 text-white shadow-[0_32px_80px_-24px_rgba(17,19,24,0.45)] sm:px-10 sm:py-12">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -left-10 top-1/2 h-56 w-56 -translate-y-1/2 rounded-full border-[14px] border-[#FF6A1A]/35 blur-[2px]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -left-6 top-1/2 h-44 w-44 -translate-y-1/2 rounded-full bg-[#FF6A1A]/20 blur-2xl"
            />

            <div className="relative z-10 flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
              <div className="lg:pl-24">
                <h2 className="font-display text-2xl font-bold tracking-tight sm:text-3xl">
                  Have an idea?{" "}
                  <span className="text-[#FF6A1A]">Let’s engineer it.</span>
                </h2>
                <p className="mt-2 max-w-xl text-sm text-slate-300">
                  Speak directly with CodeSwift about your business challenge.
                  We’ll help you turn it into a reliable digital solution.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${BRAND.email}?subject=Project%20Consultation%20with%20CodeSwift`}
                  className="inline-flex items-center gap-2 rounded-full bg-[#FF6A1A] px-6 py-3 text-xs font-semibold text-white shadow-[0_12px_28px_-8px_rgba(255,106,26,0.7)] transition-colors hover:bg-[#E85507]"
                >
                  Start a Project
                  <ArrowRight className="h-3.5 w-3.5" />
                </a>

                <a
                  href={BRAND.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-5 py-3 text-xs font-semibold text-white backdrop-blur-md transition-colors hover:bg-white/20"
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                  Chat on WhatsApp
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
