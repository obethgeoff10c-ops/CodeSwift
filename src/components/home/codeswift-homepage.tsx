"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  Bot,
  Briefcase,
  Building2,
  Calculator,
  Code2,
  Compass,
  Globe,
  Headphones,
  HeartPulse,
  Layers,
  MessageCircle,
  Play,
  Rocket,
  Search,
  ShoppingBag,
  Stethoscope,
} from "lucide-react";
import { BRAND } from "@/lib/brand";
import { CONTACT_CONFIG } from "@/lib/contact-config";
import {
  FloatingObject,
  GlassNavbar,
  GradientBackground,
  MagneticButton,
  SectionReveal,
} from "@/components";
import { HeroRibbonStage } from "@/components/three/hero-ribbon-stage";
import { FounderSection } from "./founder-section";
import { SiteFooter } from "./site-footer";

const SERVICES_GRID = [
  {
    title: "AI & Automation",
    desc: "Smart agents, workflow automation & AI assistants.",
    href: "/services#ai-automation",
    Icon: Bot,
  },
  {
    title: "Web Development",
    desc: "Modern websites & web applications.",
    href: "/services#website-application-development",
    Icon: Globe,
  },
  {
    title: "Data Science & ML",
    desc: "Predictive analytics & intelligent insights.",
    href: "/services#machine-learning-data-science",
    Icon: BarChart3,
  },
  {
    title: "Finance & Billing",
    desc: "GST billing, invoicing & financial systems.",
    href: "/services#finance-billing-systems",
    Icon: Calculator,
  },
  {
    title: "Clinic Systems",
    desc: "Patient management & appointment booking.",
    href: "/services#clinic-business-management",
    Icon: Stethoscope,
  },
  {
    title: "Business Software",
    desc: "CRM, ERP & custom business solutions.",
    href: "/services#clinic-business-management",
    Icon: Layers,
  },
];

const INDUSTRY_GRID = [
  {
    title: "Healthcare & Clinics",
    desc: "Patient management & care",
    href: "/solutions#healthcare",
    Icon: HeartPulse,
  },
  {
    title: "Professional Services",
    desc: "Client management & CRM",
    href: "/solutions#professional-services",
    Icon: Briefcase,
  },
  {
    title: "Retail & Commerce",
    desc: "Inventory & sales management",
    href: "/solutions#retail",
    Icon: ShoppingBag,
  },
  {
    title: "SMBs",
    desc: "Business growth solutions",
    href: "/solutions#smb",
    Icon: Building2,
  },
  {
    title: "Startups",
    desc: "Build, launch and scale",
    href: "/solutions#startups",
    Icon: Rocket,
  },
  {
    title: "Enterprises",
    desc: "Scalable enterprise solutions",
    href: "/solutions#enterprises",
    Icon: Layers,
  },
];

const PORTFOLIO_CARDS = [
  {
    tag: "AI Project",
    title: "Reno AI",
    subtitle: "AI Platform & Automation",
    href: "/portfolio/reno-ai",
    image: "/images/project-reno.jpg",
    alt: "Reno AI — futuristic obsidian and chrome AI platform artwork",
  },
  {
    tag: "ML Project",
    title: "VOIDWATCH",
    subtitle: "Anomaly Detection",
    href: "/portfolio/voidwatch",
    image: "/images/project-voidwatch.jpg",
    alt: "VOIDWATCH — spacecraft telemetry anomaly detection artwork",
  },
  {
    tag: "Demo",
    title: "Clinic Management",
    subtitle: "Healthcare System",
    href: "/portfolio/clinic-management-system",
    image: "/images/project-clinic.jpg",
    alt: "Clinic Management System — healthcare interface demonstration",
  },
  {
    tag: "Demo",
    title: "Smart Billing",
    subtitle: "Billing System",
    href: "/portfolio/smart-billing-system",
    image: "/images/project-billing.jpg",
    alt: "Smart Billing System — GST financial analytics demonstration",
  },
];

const PROCESS_STEPS = [
  { num: "01. Discover", desc: "Understand your needs", Icon: Search },
  { num: "02. Strategize", desc: "Plan the solution", Icon: Compass },
  { num: "03. Build", desc: "Develop with precision", Icon: Code2 },
  { num: "04. Deploy", desc: "Launch your solution", Icon: Rocket },
  { num: "05. Support", desc: "Ongoing assistance", Icon: Headphones },
];

export function CodeSwiftHomepage() {
  return (
    <div className="relative min-h-screen overflow-x-clip">
      <GradientBackground />
      <GlassNavbar ctaLabel="Start a Project" ctaHref="/contact" />

      <main id="main-content" className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* 1. CINEMATIC 3D STUDIO HERO */}
        <section className="pt-28 pb-16 sm:pt-36 sm:pb-20">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            {/* Left Editorial Narrative */}
            <div className="lg:col-span-6">
              <SectionReveal delay={0}>
                <div className="inline-flex items-center gap-2 rounded-full border border-black/[0.08] bg-white/85 px-3.5 py-1.5 text-xs font-semibold text-[#111318] shadow-[0_8px_20px_-10px_rgba(17,19,24,0.12)] backdrop-blur-md">
                  <span className="h-2 w-2 rounded-full bg-[#FF6A1A] shadow-[0_0_8px_rgba(255,106,26,0.75)]" />
                  {BRAND.descriptor}
                </div>
              </SectionReveal>

              <SectionReveal delay={0.06}>
                <h1 className="mt-6 font-display text-[clamp(2.75rem,5.4vw,4.75rem)] font-bold leading-[1.01] tracking-[-0.035em] text-[#111318]">
                  We engineer the{" "}
                  <span className="bg-gradient-to-r from-[#FF6A1A] via-[#FF7E2E] to-[#E55308] bg-clip-text text-transparent">
                    future
                  </span>{" "}
                  of your business.
                </h1>
              </SectionReveal>

              <SectionReveal delay={0.12}>
                <p className="mt-5 max-w-lg text-base leading-relaxed text-[#4B5563] sm:text-lg">
                  From intelligent AI automation to powerful digital solutions,
                  we transform ideas into reality.
                </p>
              </SectionReveal>

              {/* Compact Founder Identity Bar */}
              <SectionReveal delay={0.15}>
                <div className="mt-6 inline-flex flex-wrap items-center gap-3 rounded-2xl border border-black/[0.08] bg-white/80 px-4 py-2.5 backdrop-blur-xl shadow-[0_12px_28px_-16px_rgba(17,19,24,0.16),inset_0_1px_0_rgba(255,255,255,0.95)]">
                  <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#111318] font-display text-xs font-bold text-[#FF6A1A]">
                    OG
                  </span>
                  <div className="leading-tight">
                    <p className="text-xs font-bold text-[#111318]">
                      Obeth Geoff
                    </p>
                    <p className="text-[0.6875rem] text-[#6B7280]">
                      Founder &amp; Independent Technology Consultant
                    </p>
                  </div>
                  {CONTACT_CONFIG.linkedinUrl && (
                    <>
                      <span
                        aria-hidden="true"
                        className="hidden h-6 w-px bg-black/10 sm:block"
                      />
                      <a
                        href={CONTACT_CONFIG.linkedinUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full bg-[#FFF3EB] px-3 py-1 text-[0.6875rem] font-semibold text-[#FF6A1A] transition-colors hover:bg-[#FF6A1A] hover:text-white"
                      >
                        <svg
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          className="h-3.5 w-3.5"
                          aria-hidden="true"
                        >
                          <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                          <rect width="4" height="12" x="2" y="9" />
                          <circle cx="4" cy="4" r="2" />
                        </svg>
                        Connect on LinkedIn
                      </a>
                    </>
                  )}
                </div>
              </SectionReveal>

              <SectionReveal delay={0.18}>
                <div className="mt-8 flex flex-wrap items-center gap-3.5">
                  <MagneticButton strength={0.22}>
                    <Link
                      href="/contact"
                      className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#FF6A1A] via-[#FF7A29] to-[#E85507] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_16px_34px_-10px_rgba(255,106,26,0.68),inset_0_1px_0_rgba(255,255,255,0.35)] transition-all hover:brightness-105"
                    >
                      Start a Project
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </MagneticButton>

                  <MagneticButton strength={0.16}>
                    <Link
                      href="/portfolio"
                      className="inline-flex items-center gap-2.5 rounded-full border border-black/10 bg-white/90 px-6 py-3.5 text-sm font-semibold text-[#111318] shadow-[0_12px_28px_-14px_rgba(17,19,24,0.16)] backdrop-blur-md transition-all hover:border-[#FF6A1A]/40 hover:bg-white"
                    >
                      <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#111318] text-white">
                        <Play className="h-2.5 w-2.5 fill-current" />
                      </span>
                      Explore Our Work
                    </Link>
                  </MagneticButton>
                </div>
              </SectionReveal>

              <SectionReveal delay={0.24}>
                <div className="mt-9 flex flex-wrap items-center gap-2 border-t border-black/[0.06] pt-6">
                  <span className="font-mono text-[0.6875rem] font-semibold uppercase tracking-[0.14em] text-[#FF6A1A]">
                    {BRAND.tagline}
                  </span>
                  <span className="text-xs text-[#6B7280]">
                    · Independent Technology Consultancy for Startups, Clinics,
                    Retail &amp; Enterprises
                  </span>
                </div>
              </SectionReveal>
            </div>

            {/* Right Cinematic 3D Sculptural Hero + Interactive Three.js Orange Ribbons */}
            <div className="lg:col-span-6">
              <SectionReveal delay={0.12}>
                <div className="relative mx-auto aspect-[4/3.6] w-full max-w-[580px] overflow-hidden rounded-[2.25rem] border border-white/80 bg-gradient-to-br from-[#FFF4EA] via-[#FAF7F2] to-[#F5E4D3] shadow-[0_36px_90px_-30px_rgba(255,106,26,0.32),inset_0_1px_0_rgba(255,255,255,0.95)]">
                  <Image
                    src="/images/hero-sculpture.jpg"
                    alt="CodeSwift futuristic marble and chrome sculpture with glowing orange optics and energy ribbons"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 580px"
                    className="object-cover object-center"
                  />

                  {/* Interactive Procedural 3D Orange Energy Ribbons & Spheres Overlay */}
                  <HeroRibbonStage className="pointer-events-auto absolute inset-0 z-10" />

                  {/* Subtle warm champagne vignette blend */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#FAF7F2]/35 via-transparent to-transparent"
                  />

                  {/* Floating Glass Telemetry Card: Build · Automate · Innovate */}
                  <FloatingObject
                    amplitude={7}
                    duration={6.2}
                    rotate={1.1}
                    className="pointer-events-none absolute right-4 top-6 z-20 sm:right-6 sm:top-10"
                  >
                    <div className="rounded-2xl border border-white/85 bg-white/75 px-4 py-3 backdrop-blur-xl shadow-[0_20px_45px_-16px_rgba(17,19,24,0.22),inset_0_1px_0_rgba(255,255,255,1)]">
                      <p className="text-xs font-bold tracking-tight text-[#111318]">
                        Build <span className="text-[#FF6A1A]">·</span> Automate{" "}
                        <span className="text-[#FF6A1A]">·</span> Innovate
                      </p>
                      <div className="mt-2.5 flex items-end gap-1.5">
                        {[10, 18, 14, 24, 30].map((h, i) => (
                          <span
                            key={i}
                            className="w-2 rounded-sm bg-gradient-to-t from-[#FF6A1A] to-[#FFB380]"
                            style={{ height: `${h}px`, opacity: 0.55 + i * 0.11 }}
                          />
                        ))}
                      </div>
                    </div>
                  </FloatingObject>
                </div>
              </SectionReveal>
            </div>
          </div>
        </section>

        {/* 2. OUR SERVICES */}
        <section id="services" className="py-16 sm:py-20">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            <SectionReveal className="lg:col-span-4">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#FF6A1A]">
                OUR SERVICES —
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold leading-tight tracking-tight text-[#111318] sm:text-4xl">
                Technology Solutions for every{" "}
                <span className="text-[#FF6A1A]">Business.</span>
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#4B5563]">
                From AI automation to custom software, we deliver end-to-end
                technology solutions tailored to your operations.
              </p>
              <div className="mt-6">
                <Link
                  href="/services"
                  className="inline-flex items-center gap-2 rounded-full bg-[#111318] px-5 py-2.5 text-xs font-semibold text-white shadow-[0_10px_24px_-10px_rgba(17,19,24,0.45)] transition-colors hover:bg-[#FF6A1A]"
                >
                  View All Services
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </SectionReveal>

            <div className="lg:col-span-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {SERVICES_GRID.map((svc, idx) => {
                const Icon = svc.Icon;
                return (
                  <SectionReveal key={svc.title} delay={idx * 0.05}>
                    <Link
                      href={svc.href}
                      className="group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-white/90 bg-white/82 p-5 backdrop-blur-xl shadow-[0_18px_45px_-24px_rgba(17,19,24,0.16),inset_0_1px_0_rgba(255,255,255,1)] transition-all duration-300 hover:-translate-y-1 hover:border-[#FF6A1A]/35 hover:shadow-[0_24px_55px_-22px_rgba(255,106,26,0.24)]"
                    >
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute -bottom-10 -right-10 h-28 w-28 rounded-full bg-[#FF6A1A]/10 blur-2xl transition-opacity group-hover:bg-[#FF6A1A]/20"
                      />
                      <div className="relative z-10">
                        <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#FFF3EB] to-[#FFE2CC] text-[#FF6A1A] shadow-inner">
                          <Icon className="h-5 w-5" />
                        </span>
                        <h3 className="mt-4 font-display text-base font-bold text-[#111318]">
                          {svc.title}
                        </h3>
                        <p className="mt-1.5 text-xs leading-relaxed text-[#6B7280]">
                          {svc.desc}
                        </p>
                      </div>
                      <div className="relative z-10 mt-5 flex justify-end">
                        <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#111318] text-white transition-all group-hover:bg-[#FF6A1A] group-hover:translate-x-0.5">
                          <ArrowRight className="h-3.5 w-3.5" />
                        </span>
                      </div>
                    </Link>
                  </SectionReveal>
                );
              })}
            </div>
          </div>
        </section>

        {/* 3. INDUSTRY SOLUTIONS */}
        <section id="solutions" className="py-16 sm:py-20">
          <SectionReveal>
            <div className="grid grid-cols-1 items-center gap-8 rounded-[2.25rem] border border-white/90 bg-white/82 p-6 backdrop-blur-xl shadow-[0_26px_65px_-28px_rgba(17,19,24,0.16),inset_0_1px_0_rgba(255,255,255,1)] sm:p-8 lg:grid-cols-12">
              {/* Left Architectural Office Visual */}
              <div className="lg:col-span-4">
                <div className="relative h-64 overflow-hidden rounded-2xl border border-black/[0.06] shadow-md">
                  <Image
                    src="/images/industry-office.jpg"
                    alt="Minimalist sunlit architectural glass studio representing CodeSwift industry solutions"
                    fill
                    sizes="(max-width: 1024px) 100vw, 380px"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-4 inline-flex items-center gap-2.5 rounded-xl border border-white/15 bg-[#0B0D12]/80 px-3.5 py-2.5 text-white backdrop-blur-xl">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#FF6A1A] shadow-[0_0_8px_#FF6A1A]" />
                    <div>
                      <p className="text-xs font-semibold leading-tight">
                        Smart Solutions
                      </p>
                      <p className="text-[0.6875rem] text-slate-300">
                        Real Impact
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Middle Copy */}
              <div className="lg:col-span-4 lg:border-r lg:border-black/[0.07] lg:pr-6">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#FF6A1A]">
                  INDUSTRY SOLUTIONS —
                </p>
                <h2 className="mt-2 font-display text-2xl font-bold leading-tight text-[#111318] sm:text-3xl">
                  Tailored Solutions for Your Industry.
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#4B5563]">
                  Industry-specific technology solutions engineered to solve
                  real business challenges.
                </p>
                <div className="mt-5">
                  <Link
                    href="/solutions"
                    className="inline-flex items-center gap-2 rounded-full bg-[#111318] px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#FF6A1A]"
                  >
                    Explore Solutions
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>

              {/* Right 2x3 Industry Grid */}
              <div className="lg:col-span-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-1">
                {INDUSTRY_GRID.map((ind) => {
                  const Icon = ind.Icon;
                  return (
                    <Link
                      key={ind.title}
                      href={ind.href}
                      className="group flex items-center gap-3 rounded-xl p-2 transition-colors hover:bg-[#FFF3EB]/80"
                    >
                      <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#FFF3EB] text-[#FF6A1A] transition-colors group-hover:bg-[#FF6A1A] group-hover:text-white">
                        <Icon className="h-4 w-4" />
                      </span>
                      <div>
                        <p className="text-sm font-semibold text-[#111318] group-hover:text-[#FF6A1A]">
                          {ind.title}
                        </p>
                        <p className="text-xs text-[#6B7280]">{ind.desc}</p>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </div>
          </SectionReveal>
        </section>

        {/* 4. OUR WORK / SELECTED PORTFOLIO */}
        <section id="portfolio" className="py-16 sm:py-20">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            <SectionReveal className="lg:col-span-4">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#FF6A1A]">
                OUR WORK —
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold leading-tight text-[#111318] sm:text-4xl">
                Real Projects. Real{" "}
                <span className="text-[#FF6A1A]">Impact.</span>
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#4B5563]">
                Explore our personal engineering projects, prototypes, and
                interactive software demonstrations.
              </p>
              <div className="mt-6">
                <Link
                  href="/portfolio"
                  className="inline-flex items-center gap-2 rounded-full border border-black/12 bg-white px-5 py-2.5 text-xs font-semibold text-[#111318] shadow-sm transition-colors hover:border-[#FF6A1A] hover:text-[#FF6A1A]"
                >
                  View Portfolio
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </SectionReveal>

            <div className="lg:col-span-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {PORTFOLIO_CARDS.map((card, idx) => (
                <SectionReveal key={card.title} delay={idx * 0.06}>
                  <Link
                    href={card.href}
                    className="group relative flex h-60 flex-col justify-between overflow-hidden rounded-2xl bg-[#0B0D12] p-4 text-white shadow-[0_22px_50px_-20px_rgba(17,19,24,0.48)] transition-transform duration-300 hover:-translate-y-1.5"
                  >
                    <Image
                      src={card.image}
                      alt={card.alt}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 220px"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0B0D12]/95 via-[#0B0D12]/35 to-black/25" />

                    <span className="relative z-10 self-start rounded-full border border-white/20 bg-black/45 px-2.5 py-0.5 text-[0.6875rem] font-medium backdrop-blur-md">
                      {card.tag}
                    </span>

                    <div className="relative z-10 flex items-end justify-between gap-2">
                      <div>
                        <h3 className="font-display text-base font-bold leading-tight">
                          {card.title}
                        </h3>
                        <p className="mt-0.5 text-[0.6875rem] text-slate-300">
                          {card.subtitle}
                        </p>
                      </div>
                      <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-white/25 bg-white/10 backdrop-blur-sm transition-colors group-hover:bg-[#FF6A1A] group-hover:border-[#FF6A1A]">
                        <ArrowRight className="h-3.5 w-3.5" />
                      </span>
                    </div>
                  </Link>
                </SectionReveal>
              ))}
            </div>
          </div>
        </section>

        {/* 5. HOW IT WORKS */}
        <section id="about" className="py-16 sm:py-20">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            <SectionReveal className="lg:col-span-4">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#FF6A1A]">
                HOW IT WORKS —
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold leading-tight text-[#111318]">
                A Simple Process. A Big{" "}
                <span className="text-[#FF6A1A]">Impact.</span>
              </h2>
              <p className="mt-2 text-xs text-[#6B7280]">
                From idea to execution — in five clear steps.
              </p>
            </SectionReveal>

            <div className="lg:col-span-8 flex flex-wrap items-start justify-between gap-4 sm:flex-nowrap">
              {PROCESS_STEPS.map((step, idx) => {
                const Icon = step.Icon;
                return (
                  <React.Fragment key={step.num}>
                    <div className="flex flex-1 min-w-[110px] flex-col items-center text-center">
                      <span className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-[#FF6A1A]/25 bg-gradient-to-br from-white to-[#FFF3EB] text-[#FF6A1A] shadow-[0_10px_24px_-12px_rgba(255,106,26,0.45)]">
                        <Icon className="h-5 w-5" />
                      </span>
                      <p className="mt-3 text-xs font-bold text-[#111318]">
                        {step.num}
                      </p>
                      <p className="mt-0.5 text-[0.6875rem] text-[#6B7280]">
                        {step.desc}
                      </p>
                    </div>
                    {idx < PROCESS_STEPS.length - 1 && (
                      <ArrowRight
                        aria-hidden="true"
                        className="mt-4 hidden h-3.5 w-3.5 shrink-0 text-[#9CA3AF] sm:block"
                      />
                    )}
                  </React.Fragment>
                );
              })}
            </div>
          </div>
        </section>

        {/* 6. MEET THE FOUNDER */}
        <FounderSection />

        {/* 7. DARK CTA BANNER WITH 3D MOLTEN-ORANGE ORBITAL RING */}
        <section id="contact" className="pb-20 pt-6">
          <SectionReveal>
            <div className="relative overflow-hidden rounded-[2.25rem] bg-[#0B0D12] px-6 py-10 text-white shadow-[0_36px_90px_-24px_rgba(17,19,24,0.52)] sm:px-10 sm:py-12">
              <div className="pointer-events-none absolute inset-y-0 left-0 w-72 sm:w-96 opacity-90">
                <Image
                  src="/images/cta-ring.jpg"
                  alt=""
                  aria-hidden="true"
                  fill
                  sizes="384px"
                  className="object-cover object-left"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#0B0D12]/65 to-[#0B0D12]" />
              </div>

              <div className="relative z-10 flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
                <div className="lg:pl-44">
                  <h2 className="font-display text-2xl font-bold tracking-tight sm:text-3xl">
                    Have an idea?{" "}
                    <span className="text-[#FF6A1A]">Let’s engineer it.</span>
                  </h2>
                  <p className="mt-2 max-w-xl text-sm text-slate-300">
                    Tell us about your business challenge. We’ll help you turn
                    it into reality.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#FF6A1A] to-[#E85507] px-6 py-3 text-xs font-semibold text-white shadow-[0_14px_30px_-8px_rgba(255,106,26,0.72)] transition-all hover:brightness-110"
                  >
                    Start a Project
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>

                  <Link
                    href="/contact#whatsapp"
                    className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-5 py-3 text-xs font-semibold text-white backdrop-blur-md transition-colors hover:bg-white/20"
                  >
                    <MessageCircle className="h-3.5 w-3.5" />
                    Chat on WhatsApp
                  </Link>
                </div>
              </div>
            </div>
          </SectionReveal>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
