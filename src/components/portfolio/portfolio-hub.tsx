"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ExternalLink } from "lucide-react";
import {
  PORTFOLIO_FILTERS,
  PORTFOLIO_PROJECTS,
  type PortfolioCategory,
} from "@/lib/portfolio-data";
import { GlassNavbar, GradientBackground } from "@/components";
import { SiteFooter } from "@/components/home/site-footer";

const projectImages: Record<string, string> = {
  "reno-ai": "/images/project-reno.jpg",
  voidwatch: "/images/project-voidwatch.jpg",
  "clinic-management-system": "/images/project-clinic.jpg",
  "smart-billing-system": "/images/project-billing.jpg",
  "ai-voice-assistant": "/images/cta-ring.jpg",
  "business-website-development": "/images/industry-office.jpg",
};

export function PortfolioHub() {
  const [activeFilter, setActiveFilter] = React.useState<
    "All Projects" | PortfolioCategory
  >("All Projects");

  const filtered = React.useMemo(() => {
    if (activeFilter === "All Projects") return PORTFOLIO_PROJECTS;
    return PORTFOLIO_PROJECTS.filter((p) => p.category === activeFilter);
  }, [activeFilter]);

  return (
    <div className="relative min-h-screen overflow-x-clip">
      <GradientBackground />
      <GlassNavbar ctaLabel="Start a Project" ctaHref="/#contact" />

      <main className="mx-auto max-w-7xl px-5 pt-28 pb-20 sm:px-8 sm:pt-36 lg:px-10">
        {/* Header */}
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-white/80 px-3.5 py-1.5 text-xs font-medium text-[#111318]">
            <span className="h-2 w-2 rounded-full bg-[#FF6A1A]" />
            Selected Portfolio &amp; Case Studies
          </div>
          <h1 className="mt-5 font-display text-[clamp(2.25rem,4.5vw,3.75rem)] font-bold leading-[1.05] tracking-[-0.03em] text-[#111318]">
            Real Projects. Real{" "}
            <span className="text-[#FF6A1A]">Impact.</span>
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#4B5563]">
            Explore our personal engineering projects, prototypes, and
            interactive demonstrations—each documented with honest architecture,
            problem framing, and verified scope.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div
          className="mt-10 flex flex-wrap gap-2"
          role="tablist"
          aria-label="Filter portfolio projects"
        >
          {PORTFOLIO_FILTERS.map((filter) => {
            const isActive = activeFilter === filter;
            return (
              <button
                key={filter}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveFilter(filter)}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition-all cursor-pointer ${
                  isActive
                    ? "bg-[#111318] text-white shadow-sm"
                    : "border border-black/10 bg-white/80 text-[#4B5563] hover:border-[#FF6A1A] hover:text-[#111318]"
                }`}
              >
                {filter}
              </button>
            );
          })}
        </div>

        {/* Project Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((project) => (
            <article
              key={project.slug}
              className="group flex flex-col justify-between overflow-hidden rounded-[1.5rem] border border-black/[0.08] bg-white/85 backdrop-blur-xl shadow-[0_20px_50px_-24px_rgba(17,19,24,0.16)] transition-all hover:-translate-y-1 hover:border-[#FF6A1A]/35"
            >
              <div>
                {/* Preview Visual Header */}
                <div className="relative h-48 w-full overflow-hidden bg-[#0B0D12] p-5 text-white flex flex-col justify-between">
                  {projectImages[project.slug] && (
                    <Image
                      src={projectImages[project.slug]}
                      alt={`${project.title} — ${project.shortSubtitle}`}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 380px"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B0D12]/92 via-[#0B0D12]/40 to-black/30" />
                  <div className="relative z-10 flex items-center justify-between gap-2">
                    <span className="rounded-full border border-white/20 bg-black/45 px-2.5 py-0.5 text-[0.6875rem] font-medium backdrop-blur-md">
                      {project.badgeLabel}
                    </span>
                    <span className="rounded-full bg-black/55 px-2.5 py-0.5 font-mono text-[0.625rem] uppercase tracking-wider text-slate-200 backdrop-blur-md">
                      {project.status}
                    </span>
                  </div>

                  <div className="relative z-10">
                    <p className="font-mono text-[0.625rem] uppercase tracking-wider text-[#FFB380]">
                      {project.category}
                    </p>
                    <h2 className="mt-0.5 font-display text-xl font-bold">
                      {project.title}
                    </h2>
                  </div>
                </div>

                {/* Body */}
                <div className="p-5">
                  <p className="text-sm leading-relaxed text-[#4B5563]">
                    {project.description}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-black/[0.08] bg-[#FAF8F5] px-2.5 py-0.5 font-mono text-[0.625rem] text-[#111318]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Footer Link */}
              <div className="flex items-center justify-between border-t border-black/[0.06] px-5 py-4">
                <Link
                  href={`/portfolio/${project.slug}`}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#111318] transition-colors group-hover:text-[#FF6A1A]"
                >
                  View Project
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>

                {project.liveDemoUrl && (
                  <Link
                    href={project.liveDemoUrl}
                    className="inline-flex items-center gap-1 font-mono text-[0.6875rem] text-[#6B7280] hover:text-[#FF6A1A]"
                  >
                    Demo
                    <ExternalLink className="h-3 w-3" />
                  </Link>
                )}
              </div>
            </article>
          ))}
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
