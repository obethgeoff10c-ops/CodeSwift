import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  ExternalLink,
} from "lucide-react";
import { BRAND } from "@/lib/brand";
import {
  PORTFOLIO_PROJECTS,
  getPortfolioBySlug,
} from "@/lib/portfolio-data";
import { GlassNavbar, GradientBackground } from "@/components";
import { SiteFooter } from "@/components/home/site-footer";

interface CaseStudyPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return PORTFOLIO_PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: CaseStudyPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getPortfolioBySlug(slug);
  if (!project) return { title: "Project Not Found — CodeSwift" };
  return {
    title: `${project.title} — Case Study | CodeSwift`,
    description: project.description,
  };
}

export default async function CaseStudyPage({ params }: CaseStudyPageProps) {
  const { slug } = await params;
  const project = getPortfolioBySlug(slug);
  if (!project) notFound();

  return (
    <div className="relative min-h-screen overflow-x-clip">
      <GradientBackground />
      <GlassNavbar ctaLabel="Start a Project" ctaHref="/#contact" />

      <main className="mx-auto max-w-5xl px-5 pt-28 pb-20 sm:px-8 sm:pt-36 lg:px-10">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="mb-8 flex flex-wrap items-center gap-2 font-mono text-xs text-[#6B7280]"
        >
          <Link href="/" className="hover:text-[#111318]">
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <Link href="/portfolio" className="hover:text-[#111318]">
            Portfolio
          </Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <span className="text-[#FF6A1A]">{project.title}</span>
        </nav>

        {/* Header Card */}
        <div className="rounded-[2rem] border border-black/[0.08] bg-white/85 p-6 backdrop-blur-xl shadow-[0_24px_60px_-28px_rgba(17,19,24,0.16)] sm:p-10">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="rounded-full bg-[#FFF3EB] px-3 py-1 text-xs font-semibold text-[#FF6A1A]">
              {project.category}
            </span>
            <span className="rounded-full border border-black/10 bg-[#FAF8F5] px-3 py-1 font-mono text-xs text-[#111318]">
              {project.status}
            </span>
          </div>

          <h1 className="mt-5 font-display text-3xl font-bold tracking-tight text-[#111318] sm:text-5xl">
            {project.title}
          </h1>
          <p className="mt-2 text-base font-medium text-[#FF6A1A]">
            {project.shortSubtitle}
          </p>
          <p className="mt-4 text-base leading-relaxed text-[#4B5563]">
            {project.overview}
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            {project.liveDemoUrl && (
              <Link
                href={project.liveDemoUrl}
                className="inline-flex items-center gap-2 rounded-full bg-[#FF6A1A] px-5 py-2.5 text-xs font-semibold text-white shadow-sm hover:bg-[#E85507]"
              >
                Live Demonstration
                <ExternalLink className="h-3.5 w-3.5" />
              </Link>
            )}
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-black/12 bg-white px-5 py-2.5 text-xs font-semibold text-[#111318] hover:border-[#FF6A1A]"
              >
                GitHub Repository
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            )}
            <Link
              href="/portfolio"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#4B5563] hover:text-[#111318]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              All Projects
            </Link>
          </div>
        </div>

        {/* Problem & Solution */}
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-black/[0.07] bg-white/85 p-6">
            <h2 className="text-xs font-bold uppercase tracking-wider text-[#111318]">
              Problem Statement
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#4B5563]">
              {project.problemStatement}
            </p>
          </div>
          <div className="rounded-2xl border border-black/[0.07] bg-white/85 p-6">
            <h2 className="text-xs font-bold uppercase tracking-wider text-[#FF6A1A]">
              Engineered Solution
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#4B5563]">
              {project.solution}
            </p>
          </div>
        </div>

        {/* Technical Architecture & Stack */}
        <div className="mt-8 rounded-2xl border border-black/[0.07] bg-white/85 p-6 sm:p-8">
          <h2 className="font-display text-xl font-bold text-[#111318]">
            Technical Architecture
          </h2>
          <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-3">
            {project.architecture.map((item) => (
              <div
                key={item.layer}
                className="rounded-xl border border-black/[0.06] bg-[#FAF8F5] p-4"
              >
                <p className="font-mono text-xs font-semibold uppercase text-[#FF6A1A]">
                  {item.layer}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-[#4B5563]">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>

          <h3 className="mt-7 text-xs font-bold uppercase tracking-wider text-[#111318]">
            Technology Stack
          </h3>
          <div className="mt-3 flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-black/10 bg-[#FAF8F5] px-3.5 py-1 font-mono text-xs text-[#111318]"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Main Features & Screenshots */}
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-black/[0.07] bg-white/85 p-6">
            <h2 className="font-display text-lg font-bold text-[#111318]">
              Main Features
            </h2>
            <ul className="mt-4 space-y-2.5">
              {project.features.map((f) => (
                <li
                  key={f}
                  className="flex items-start gap-2.5 text-sm text-[#4B5563]"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#FF6A1A]" />
                  <span>{f}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-black/[0.07] bg-white/85 p-6">
            <h2 className="font-display text-lg font-bold text-[#111318]">
              Verified Scope &amp; Observations
            </h2>
            <ul className="mt-4 space-y-2.5">
              {project.verifiedOutcomes.map((o) => (
                <li
                  key={o}
                  className="flex items-start gap-2.5 text-sm text-[#4B5563]"
                >
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#111318]" />
                  <span>{o}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* UI Preview Panels */}
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {project.screenshots.map((shot) => (
            <div
              key={shot.title}
              className="rounded-2xl border border-black/[0.08] bg-[#0B0D12] p-6 text-white"
            >
              <span className="rounded-full bg-white/10 px-2.5 py-0.5 font-mono text-[0.625rem] uppercase tracking-wider text-[#FF6A1A]">
                UI Preview
              </span>
              <h3 className="mt-4 font-display text-base font-bold">
                {shot.title}
              </h3>
              <p className="mt-1 text-xs text-slate-300">{shot.caption}</p>
            </div>
          ))}
        </div>

        {/* Enquiry CTA */}
        <div className="mt-10 flex flex-col items-start justify-between gap-4 rounded-[1.5rem] bg-[#0B0D12] p-7 text-white sm:flex-row sm:items-center">
          <div>
            <h2 className="font-display text-xl font-bold">
              Want to build something similar?
            </h2>
            <p className="mt-1 text-xs text-slate-300">
              Let’s discuss how this architecture can be tailored to your
              business.
            </p>
          </div>
          <a
            href={`mailto:${BRAND.email}?subject=${encodeURIComponent(`Project Enquiry: Similar to ${project.title}`)}`}
            className="inline-flex items-center gap-2 rounded-full bg-[#FF6A1A] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#E85507]"
          >
            Enquire Now
            <ArrowRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
