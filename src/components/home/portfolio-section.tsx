"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Sparkles, X } from "lucide-react";
import { PORTFOLIO_PROJECTS, type PortfolioProject } from "@/lib/homepage-data";
import { motionTokens } from "@/lib/tokens";
import {
  AnimatedHeading,
  Badge,
  GlassButton,
  GlassCard,
  GlassSection,
  MagneticButton,
  SectionReveal,
} from "@/components";

const visualGradients: Record<PortfolioProject["visualTone"], string> = {
  blue: "from-blue-600/35 via-indigo-950/75 to-[#06080F]",
  violet: "from-violet-600/35 via-slate-950/75 to-[#06080F]",
  cyan: "from-sky-500/30 via-blue-950/75 to-[#06080F]",
  indigo: "from-indigo-500/35 via-violet-950/75 to-[#06080F]",
};

interface PortfolioSectionProps {
  onSelectService?: (serviceTitle: string) => void;
}

export function PortfolioSection({ onSelectService }: PortfolioSectionProps) {
  const [selectedProject, setSelectedProject] =
    React.useState<PortfolioProject | null>(null);
  const prefersReducedMotion = useReducedMotion();

  return (
    <GlassSection id="portfolio" index="05" eyebrow="Selected Portfolio">
      <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <div className="max-w-2xl">
          <AnimatedHeading as="h2" highlight="Real impact.">
            Real projects. Real impact.
          </AnimatedHeading>
          <p className="mt-4 text-sm leading-relaxed text-slate-400 sm:text-base">
            Selected AI platforms, machine-learning monitors, healthcare suites,
            and financial systems engineered for production reliability.
          </p>
        </div>

        <MagneticButton strength={0.2}>
          <GlassButton asChild variant="glass" size="md">
            <a
              href="#contact"
              onClick={() => onSelectService?.("Live Portfolio Demo")}
            >
              Request a Live Demo
              <ArrowUpRight className="h-4 w-4 text-blue-300" />
            </a>
          </GlassButton>
        </MagneticButton>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2">
        {PORTFOLIO_PROJECTS.map((project, idx) => (
          <SectionReveal key={project.id} delay={idx * 0.07}>
            <GlassCard
              variant="interactive"
              glow={idx % 2 === 0 ? "blue" : "violet"}
              padding="none"
              className="flex h-full flex-col overflow-hidden"
            >
              {/* Spatial Visual Stage Header */}
              <div
                className={`relative h-44 w-full overflow-hidden border-b border-white/[0.08] bg-gradient-to-br ${visualGradients[project.visualTone]} p-6`}
              >
                <div
                  aria-hidden="true"
                  className="swiss-grid-bg pointer-events-none absolute inset-0 opacity-60"
                />
                {/* Abstract geometric reflection orb */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-10 -top-10 h-44 w-44 rounded-full border border-white/15 bg-white/[0.04] backdrop-blur-md"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-4 top-8 h-24 w-24 rounded-2xl rotate-12 border border-blue-300/25 bg-blue-500/15 blur-[1px]"
                />

                <div className="relative z-10 flex h-full flex-col justify-between">
                  <div className="flex items-center justify-between">
                    <Badge variant={project.badgeVariant}>
                      {project.category}
                    </Badge>
                    <span className="font-mono text-[0.6875rem] text-slate-300/80">
                      0{idx + 1}
                    </span>
                  </div>
                  <div>
                    <h3 className="font-display text-2xl font-semibold tracking-tight text-white">
                      {project.title}
                    </h3>
                    <p className="mt-0.5 text-xs text-slate-300">
                      {project.subtitle}
                    </p>
                  </div>
                </div>
              </div>

              {/* Project Body */}
              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <p className="text-sm leading-relaxed text-slate-400">
                    {project.summary}
                  </p>

                  {/* Metrics Row */}
                  <div className="mt-5 grid grid-cols-3 gap-2.5 border-y border-white/[0.07] py-4">
                    {project.metrics.map((m) => (
                      <div key={m.label}>
                        <p className="font-display text-base font-semibold text-white sm:text-lg">
                          {m.value}
                        </p>
                        <p className="font-mono text-[0.625rem] uppercase tracking-[0.1em] text-slate-500">
                          {m.label}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap gap-1.5">
                    {project.stack.slice(0, 3).map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-white/[0.08] bg-white/[0.03] px-2.5 py-0.5 font-mono text-[0.625rem] text-slate-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-blue-300 transition-colors hover:text-white cursor-pointer"
                  >
                    <span>Case Study</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </GlassCard>
          </SectionReveal>
        ))}
      </div>

      {/* Interactive Case Study Liquid-Glass Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0 }}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
            onClick={() => setSelectedProject(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="case-study-title"
          >
            <motion.div
              initial={
                prefersReducedMotion
                  ? { opacity: 1 }
                  : { opacity: 0, y: 18, scale: 0.97 }
              }
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, y: 12, scale: 0.97 }
              }
              transition={{
                duration: motionTokens.duration.fast,
                ease: motionTokens.easing.fluid,
              }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-xl"
            >
              <GlassCard variant="elevated" padding="lg">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <Badge variant={selectedProject.badgeVariant}>
                      {selectedProject.category}
                    </Badge>
                    <h3
                      id="case-study-title"
                      className="mt-3 font-display text-2xl font-semibold text-white"
                    >
                      {selectedProject.title}
                    </h3>
                    <p className="text-sm text-slate-400">
                      {selectedProject.subtitle}
                    </p>
                  </div>
                  <GlassButton
                    variant="glass"
                    size="icon"
                    aria-label="Close case study"
                    onClick={() => setSelectedProject(null)}
                  >
                    <X className="h-4 w-4" />
                  </GlassButton>
                </div>

                <p className="mt-5 text-sm leading-relaxed text-slate-300">
                  {selectedProject.summary}
                </p>

                <div className="mt-5 rounded-xl border border-blue-400/25 bg-blue-500/10 p-4">
                  <div className="flex items-center gap-2 font-mono text-[0.6875rem] uppercase tracking-[0.14em] text-blue-300">
                    <Sparkles className="h-3.5 w-3.5" />
                    Measured Impact
                  </div>
                  <p className="mt-1.5 text-sm font-medium text-white">
                    {selectedProject.impact}
                  </p>
                </div>

                <div className="mt-5 flex flex-wrap gap-2">
                  {selectedProject.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-[0.6875rem] text-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="mt-7 flex flex-wrap items-center justify-end gap-3 border-t border-white/[0.08] pt-5">
                  <GlassButton
                    variant="ghost"
                    size="sm"
                    onClick={() => setSelectedProject(null)}
                  >
                    Close
                  </GlassButton>
                  <GlassButton
                    asChild
                    variant="primary"
                    size="sm"
                    onClick={() => {
                      onSelectService?.(`Similar to ${selectedProject.title}`);
                      setSelectedProject(null);
                    }}
                  >
                    <a href="#contact">
                      Build Something Similar
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </GlassButton>
                </div>
              </GlassCard>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </GlassSection>
  );
}
