"use client";

import * as React from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  Cpu,
  Layers,
  Sparkles,
} from "lucide-react";
import type { ServiceDivision, ServiceOffering } from "@/lib/services-catalog";
import { GlassNavbar, GradientBackground } from "@/components";
import { DivisionVisualStage } from "@/components/three/division-visual-stage";
import { SiteFooter } from "@/components/home/site-footer";

interface ServiceDetailViewProps {
  division: ServiceDivision;
  service: ServiceOffering;
}

export function ServiceDetailView({
  division,
  service,
}: ServiceDetailViewProps) {
  const siblingServices = division.services
    .filter((s) => s.slug !== service.slug)
    .slice(0, 6);

  return (
    <div className="relative min-h-screen overflow-x-clip">
      <GradientBackground />
      <GlassNavbar ctaLabel="Start a Project" ctaHref="/contact" />

      <main
        id="main-content"
        className="mx-auto max-w-7xl px-5 pt-28 pb-20 sm:px-8 sm:pt-36 lg:px-10"
      >
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="mb-8 flex flex-wrap items-center gap-2 font-mono text-xs text-[#6B7280]"
        >
          <Link href="/" className="hover:text-[#111318]">
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <Link href="/services" className="hover:text-[#111318]">
            Services
          </Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <Link
            href={`/services#${division.slug}`}
            className="hover:text-[#111318]"
          >
            {division.shortTitle}
          </Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <span className="font-semibold text-[#FF6A1A]">{service.name}</span>
        </nav>

        {/* Hero */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <div className="mb-4 flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-[#FFF3EB] px-3 py-1 font-mono text-xs font-semibold text-[#FF6A1A]">
                Division {division.number} · {division.shortTitle}
              </span>
              {service.subgroup && (
                <span className="rounded-full border border-black/10 bg-white px-3 py-1 text-xs font-medium text-[#4B5563]">
                  {service.subgroup}
                </span>
              )}
              <span className="rounded-full border border-black/10 bg-white px-3 py-1 text-xs font-medium text-[#4B5563]">
                Custom Development Offering
              </span>
            </div>

            <h1 className="font-display text-3xl font-bold tracking-tight text-[#111318] sm:text-5xl">
              {service.name}
            </h1>
            <p className="mt-3 font-display text-lg font-medium text-[#FF6A1A]">
              {service.tagline}
            </p>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#4B5563] sm:text-base">
              {service.description}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Link
                href="/contact#enquiry"
                className="inline-flex items-center gap-2 rounded-full bg-[#FF6A1A] px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-[#E85507]"
              >
                Scope This Capability
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/services"
                className="inline-flex items-center gap-2 rounded-full border border-black/12 bg-white px-5 py-3 text-sm font-semibold text-[#111318] hover:border-[#FF6A1A]"
              >
                <ArrowLeft className="h-4 w-4" />
                All 5 Divisions
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="h-[300px] sm:h-[340px] overflow-hidden rounded-[2rem] border border-black/[0.08] bg-[#0B0D12] shadow-[0_24px_60px_-24px_rgba(17,19,24,0.35)]">
              <DivisionVisualStage
                variant={division.visualVariant}
                className="h-full w-full"
              />
            </div>
          </div>
        </div>

        {/* Real-World Business Use Cases */}
        <section className="mt-16 border-t border-black/[0.07] pt-14">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#FF6A1A]">
            01 · REAL-WORLD BUSINESS USE CASES —
          </p>
          <h2 className="mt-2 font-display text-2xl font-bold text-[#111318] sm:text-3xl">
            How this capability works in real operations.
          </h2>
          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
            {service.useCases.map((uc) => (
              <div
                key={uc.title}
                className="rounded-2xl border border-black/[0.08] bg-white/90 p-6 shadow-sm"
              >
                <span className="font-mono text-xs font-semibold text-[#FF6A1A]">
                  {uc.title}
                </span>
                <p className="mt-3 text-sm leading-relaxed text-[#4B5563]">
                  {uc.scenario}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Benefits, Technologies & Delivery */}
        <section className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="lg:col-span-6 rounded-2xl border border-black/[0.08] bg-white/90 p-6 sm:p-8 shadow-sm">
            <div className="flex items-center gap-2">
              <Sparkles className="h-4.5 w-4.5 text-[#FF6A1A]" />
              <h2 className="font-display text-xl font-bold text-[#111318]">
                Key Business Benefits
              </h2>
            </div>
            <ul className="mt-5 space-y-3.5">
              {service.benefits.map((benefit) => (
                <li
                  key={benefit}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-[#4B5563]"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#FF6A1A]" />
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-6 flex flex-col gap-6">
            <div className="rounded-2xl border border-black/[0.08] bg-white/90 p-6 shadow-sm">
              <div className="flex items-center gap-2">
                <Cpu className="h-4.5 w-4.5 text-[#FF6A1A]" />
                <h2 className="font-display text-lg font-bold text-[#111318]">
                  Relevant Technologies
                </h2>
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                {service.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-black/10 bg-[#FAF8F5] px-3.5 py-1 font-mono text-xs text-[#111318]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-[#FF6A1A]/20 bg-[#FFF3EB]/75 p-6">
              <div className="flex items-center gap-2">
                <Layers className="h-4.5 w-4.5 text-[#FF6A1A]" />
                <h2 className="font-display text-lg font-bold text-[#111318]">
                  Custom Delivery Scope
                </h2>
              </div>
              <ol className="mt-4 space-y-2">
                {service.deliveryFocus.map((step, i) => (
                  <li
                    key={step}
                    className="flex items-center gap-2.5 text-sm text-[#111318]"
                  >
                    <span className="font-mono text-xs font-bold text-[#FF6A1A]">
                      0{i + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        {/* Related Capabilities */}
        <section className="mt-16 border-t border-black/[0.07] pt-14">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="font-display text-2xl font-bold text-[#111318]">
              More capabilities in Division {division.number}
            </h2>
            <Link
              href={`/services#${division.slug}`}
              className="font-mono text-xs font-semibold text-[#FF6A1A] hover:underline"
            >
              View full division →
            </Link>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {siblingServices.map((item) => (
              <Link
                key={item.slug}
                href={`/services/${division.slug}/${item.slug}`}
                className="group rounded-2xl border border-black/[0.08] bg-white/90 p-5 shadow-sm transition-all hover:-translate-y-0.5 hover:border-[#FF6A1A]/40"
              >
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-display text-base font-bold text-[#111318] group-hover:text-[#FF6A1A]">
                    {item.name}
                  </h3>
                  <ArrowRight className="h-4 w-4 shrink-0 text-[#6B7280] group-hover:text-[#FF6A1A]" />
                </div>
                <p className="mt-2 text-xs leading-relaxed text-[#4B5563]">
                  {item.tagline}
                </p>
              </Link>
            ))}
          </div>
        </section>

        {/* Dark CTA */}
        <section className="mt-16 rounded-[2rem] bg-[#0B0D12] p-8 text-white sm:p-10 flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <div>
            <h2 className="font-display text-2xl font-bold">
              Ready to scope <span className="text-[#FF6A1A]">{service.name}</span>?
            </h2>
            <p className="mt-1.5 text-sm text-slate-300">
              Speak directly with CodeSwift for a clear architecture plan and timeline.
            </p>
          </div>
          <Link
            href="/contact#enquiry"
            className="inline-flex items-center gap-2 rounded-full bg-[#FF6A1A] px-6 py-3 text-xs font-semibold text-white hover:bg-[#E85507]"
          >
            Start a Project
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
