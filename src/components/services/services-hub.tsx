"use client";

import * as React from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Search,
  Sparkles,
  X,
} from "lucide-react";
import {
  SERVICE_DIVISIONS,
  TOTAL_SERVICE_COUNT,
  type ServiceDivision,
  type ServiceOffering,
} from "@/lib/services-catalog";
import { cn } from "@/lib/utils";
import { GlassNavbar, GradientBackground } from "@/components";
import { DivisionVisualStage } from "@/components/three/division-visual-stage";
import { SiteFooter } from "@/components/home/site-footer";

function matchesQuery(
  division: ServiceDivision,
  service: ServiceOffering,
  query: string
): boolean {
  if (!query) return true;
  const q = query.toLowerCase();
  return (
    service.name.toLowerCase().includes(q) ||
    service.tagline.toLowerCase().includes(q) ||
    service.description.toLowerCase().includes(q) ||
    service.technologies.some((t) => t.toLowerCase().includes(q)) ||
    service.useCases.some((u) => u.scenario.toLowerCase().includes(q)) ||
    (service.subgroup?.toLowerCase().includes(q) ?? false) ||
    division.title.toLowerCase().includes(q)
  );
}

export function ServicesHub() {
  const [activeDivision, setActiveDivision] = React.useState<string>("all");
  const [searchQuery, setSearchQuery] = React.useState("");
  const [div5Filter, setDiv5Filter] = React.useState<
    "all" | "Clinic Systems" | "Business Management"
  >("all");

  const filteredDivisions = React.useMemo(() => {
    const trimmed = searchQuery.trim();
    return SERVICE_DIVISIONS.filter(
      (div) => activeDivision === "all" || div.slug === activeDivision
    )
      .map((div) => {
        const services = div.services.filter((svc) => {
          if (
            div.slug === "clinic-business-management" &&
            div5Filter !== "all" &&
            svc.subgroup !== div5Filter
          ) {
            return false;
          }
          return matchesQuery(div, svc, trimmed);
        });
        return { ...div, services };
      })
      .filter((div) => div.services.length > 0);
  }, [activeDivision, searchQuery, div5Filter]);

  const totalVisibleServices = filteredDivisions.reduce(
    (acc, d) => acc + d.services.length,
    0
  );

  return (
    <div className="relative min-h-screen overflow-x-clip">
      <GradientBackground />
      <GlassNavbar ctaLabel="Start a Project" ctaHref="/contact" />

      <main id="main-content">
        {/* SERVICES HERO */}
        <section className="relative pt-32 pb-12 sm:pt-36 sm:pb-14">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#FF6A1A]/25 bg-[#FFF3EB] px-3.5 py-1 text-xs font-semibold text-[#FF6A1A]">
                <Sparkles className="h-3.5 w-3.5" />
                5 Divisions · {TOTAL_SERVICE_COUNT} Custom Capabilities
              </span>
              <span className="rounded-full border border-black/10 bg-white/80 px-3 py-1 text-xs font-medium text-[#4B5563]">
                Custom Engineering Offerings
              </span>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-8">
                <h1 className="font-display text-[clamp(2.25rem,4.6vw,3.85rem)] font-bold leading-[1.04] tracking-[-0.03em] text-[#111318]">
                  Comprehensive capabilities,{" "}
                  <span className="text-[#FF6A1A]">custom-engineered</span> for
                  your business.
                </h1>
              </div>
              <div className="lg:col-span-4">
                <p className="text-sm leading-relaxed text-[#4B5563] sm:text-base">
                  Every offering below represents a bespoke engineering
                  capability we architect and build around your exact workflows,
                  data, and compliance needs.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* INTERACTIVE STICKY SERVICE NAVIGATION & SEARCH */}
        <div className="sticky top-[4.5rem] z-40 border-y border-black/[0.08] bg-[#FAF8F5]/90 backdrop-blur-2xl">
          <div className="mx-auto flex max-w-7xl flex-col gap-3 px-5 py-3.5 sm:px-8 lg:flex-row lg:items-center lg:justify-between lg:px-10">
            <div
              className="flex items-center gap-1.5 overflow-x-auto pb-1 lg:pb-0"
              role="tablist"
              aria-label="Service divisions"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeDivision === "all"}
                onClick={() => setActiveDivision("all")}
                className={cn(
                  "shrink-0 rounded-full px-3.5 py-1.5 font-mono text-[0.6875rem] font-semibold uppercase tracking-[0.06em] transition-all cursor-pointer",
                  activeDivision === "all"
                    ? "bg-[#111318] text-white shadow-sm"
                    : "border border-black/10 bg-white text-[#4B5563] hover:border-[#FF6A1A] hover:text-[#111318]"
                )}
              >
                All ({TOTAL_SERVICE_COUNT})
              </button>
              {SERVICE_DIVISIONS.map((div) => {
                const isSelected = activeDivision === div.slug;
                return (
                  <button
                    key={div.slug}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveDivision(div.slug)}
                    className={cn(
                      "shrink-0 rounded-full px-3.5 py-1.5 font-mono text-[0.6875rem] font-semibold uppercase tracking-[0.06em] transition-all cursor-pointer",
                      isSelected
                        ? "bg-[#FF6A1A] text-white shadow-sm"
                        : "border border-black/10 bg-white text-[#4B5563] hover:border-[#FF6A1A] hover:text-[#111318]"
                    )}
                  >
                    {div.number} · {div.shortTitle}
                  </button>
                );
              })}
            </div>

            <div className="relative w-full lg:w-72 shrink-0">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#6B7280]" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Filter services or tech…"
                aria-label="Filter services or technologies"
                className="w-full rounded-full border border-black/12 bg-white py-2 pl-9 pr-9 text-xs text-[#111318] placeholder:text-[#9CA3AF] focus:border-[#FF6A1A] focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#6B7280] hover:text-[#111318] cursor-pointer"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          </div>
        </div>

        {/* EMPTY SEARCH STATE */}
        {filteredDivisions.length === 0 && (
          <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-10">
            <div className="rounded-[2rem] border border-black/[0.08] bg-white/90 p-10 text-center shadow-sm">
              <p className="font-display text-xl font-bold text-[#111318]">
                No capabilities match “{searchQuery}”
              </p>
              <p className="mt-2 text-sm text-[#4B5563]">
                Try searching for AI, GST, WhatsApp, Next.js, CRM, or reset the
                filter to view all {TOTAL_SERVICE_COUNT} capabilities.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery("");
                  setActiveDivision("all");
                  setDiv5Filter("all");
                }}
                className="mt-6 rounded-full bg-[#FF6A1A] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#E85507] cursor-pointer"
              >
                Reset Filters
              </button>
            </div>
          </div>
        )}

        {/* FIVE SERVICE DIVISIONS */}
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          {filteredDivisions.map((division, divIndex) => (
            <section
              key={division.slug}
              id={division.slug}
              className={cn(
                "scroll-mt-36 py-16 sm:py-20",
                divIndex > 0 && "border-t border-black/[0.07]"
              )}
            >
              {/* Division Header + Unique Procedural 3D Visual */}
              <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
                <div className="lg:col-span-7">
                  <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#FF6A1A]">
                    DIVISION {division.number} — {division.eyebrow}
                  </p>
                  <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#111318] sm:text-4xl">
                    {division.title}
                  </h2>
                  <p className="mt-2 font-display text-lg font-medium text-[#111318]">
                    {division.headline}
                  </p>
                  <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#4B5563] sm:text-base">
                    {division.summary}
                  </p>

                  <ul className="mt-5 space-y-2">
                    {division.coreBenefits.map((benefit) => (
                      <li
                        key={benefit}
                        className="flex items-start gap-2.5 text-sm text-[#111318]"
                      >
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#FF6A1A]" />
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {division.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-black/10 bg-white px-3 py-1 font-mono text-[0.6875rem] text-[#111318]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Unique Procedural 3D Stage */}
                <div className="lg:col-span-5">
                  <div className="h-[280px] sm:h-[320px] overflow-hidden rounded-[2rem] border border-black/[0.08] bg-[#0B0D12] shadow-[0_24px_60px_-24px_rgba(17,19,24,0.35)]">
                    <DivisionVisualStage
                      variant={division.visualVariant}
                      className="h-full w-full"
                    />
                  </div>
                </div>
              </div>

              {/* Division 05 Sub-Filter */}
              {division.slug === "clinic-business-management" && (
                <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-y border-black/[0.07] py-4">
                  <span className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#4B5563]">
                    Filter Management Track
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {(
                      ["all", "Clinic Systems", "Business Management"] as const
                    ).map((group) => (
                      <button
                        key={group}
                        type="button"
                        onClick={() => setDiv5Filter(group)}
                        className={cn(
                          "rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all cursor-pointer",
                          div5Filter === group
                            ? "bg-[#FF6A1A] text-white"
                            : "border border-black/10 bg-white text-[#4B5563] hover:border-[#FF6A1A]"
                        )}
                      >
                        {group === "all" ? "All Tracks (13)" : group}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Service Capability Cards */}
              <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
                {division.services.map((service, idx) => (
                  <article
                    key={service.slug}
                    className="group flex h-full flex-col justify-between rounded-2xl border border-black/[0.08] bg-white/90 p-6 shadow-[0_16px_40px_-24px_rgba(17,19,24,0.14)] transition-all hover:-translate-y-0.5 hover:border-[#FF6A1A]/40"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="rounded-full bg-[#FFF3EB] px-2.5 py-0.5 font-mono text-[0.625rem] font-semibold uppercase tracking-wider text-[#FF6A1A]">
                          {service.subgroup ?? "Custom Capability"}
                        </span>
                        <span className="font-mono text-[0.6875rem] text-[#6B7280]">
                          {division.number}.{String(idx + 1).padStart(2, "0")}
                        </span>
                      </div>

                      <h3 className="mt-4 font-display text-lg font-bold text-[#111318]">
                        {service.name}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#4B5563]">
                        {service.description}
                      </p>

                      <div className="mt-4 rounded-xl border border-black/[0.06] bg-[#FAF8F5] p-3">
                        <p className="font-mono text-[0.625rem] font-semibold uppercase tracking-[0.12em] text-[#FF6A1A]">
                          Real-World Use Case
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-[#4B5563]">
                          {service.useCases[0].scenario}
                        </p>
                      </div>

                      <p className="mt-3.5 flex items-start gap-2 text-xs text-[#111318]">
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#FF6A1A]" />
                        <span>{service.benefits[0]}</span>
                      </p>

                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {service.technologies.slice(0, 3).map((tech) => (
                          <span
                            key={tech}
                            className="rounded-full border border-black/[0.08] bg-[#FAF8F5] px-2.5 py-0.5 font-mono text-[0.625rem] text-[#111318]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="mt-6 flex items-center justify-between gap-2 border-t border-black/[0.06] pt-4">
                      <Link
                        href={`/services/${division.slug}/${service.slug}`}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#111318] transition-colors group-hover:text-[#FF6A1A]"
                      >
                        <span>Explore Capability</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                      <Link
                        href={`/contact?service=${encodeURIComponent(division.shortTitle)}#enquiry`}
                        className="font-mono text-[0.6875rem] font-semibold text-[#FF6A1A] hover:underline"
                      >
                        Inquire →
                      </Link>
                    </div>
                  </article>
                ))}
              </div>

              {/* Division Contact CTA Strip */}
              <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-2xl bg-[#0B0D12] p-6 text-white sm:flex-row sm:items-center">
                <div>
                  <p className="font-mono text-[0.6875rem] uppercase tracking-[0.14em] text-[#FF6A1A]">
                    Bespoke {division.title} Engineering
                  </p>
                  <p className="mt-1 text-sm text-slate-200">
                    Need a tailored roadmap or custom build within{" "}
                    <span className="font-semibold text-white">
                      {division.title}
                    </span>
                    ?
                  </p>
                </div>
                <Link
                  href="/contact#enquiry"
                  className="inline-flex items-center gap-2 rounded-full bg-[#FF6A1A] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#E85507]"
                >
                  Scope {division.shortTitle}
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </section>
          ))}

          {filteredDivisions.length > 0 && (
            <div className="pb-16 text-center">
              <p className="font-mono text-xs text-[#6B7280]">
                Showing {totalVisibleServices} of {TOTAL_SERVICE_COUNT} custom
                engineering capabilities across {filteredDivisions.length}{" "}
                {filteredDivisions.length === 1 ? "division" : "divisions"}.
              </p>
            </div>
          )}
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
