"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, CheckCircle2, Layers } from "lucide-react";
import { CAPABILITY_TRACKS } from "@/lib/homepage-data";
import { motionTokens } from "@/lib/tokens";
import { cn } from "@/lib/utils";
import {
  AnimatedHeading,
  Badge,
  GlassButton,
  GlassCard,
  GlassSection,
  SectionReveal,
} from "@/components";

interface CapabilitiesSectionProps {
  onSelectService?: (serviceTitle: string) => void;
}

export function CapabilitiesSection({ onSelectService }: CapabilitiesSectionProps) {
  const [activeId, setActiveId] = React.useState(CAPABILITY_TRACKS[0].id);
  const prefersReducedMotion = useReducedMotion();

  const activeTrack =
    CAPABILITY_TRACKS.find((t) => t.id === activeId) ?? CAPABILITY_TRACKS[0];

  return (
    <GlassSection
      id="capabilities"
      index="03"
      eyebrow="Interactive Technology Capabilities"
    >
      <div className="max-w-2xl">
        <AnimatedHeading as="h2" highlight="engineered depth.">
          Explore our technical architecture with engineered depth.
        </AnimatedHeading>
        <p className="mt-4 text-sm leading-relaxed text-slate-400 sm:text-base">
          Select a capability domain to inspect how we architect, benchmark, and
          ship production technology systems.
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left Interactive Selector Rail */}
        <SectionReveal className="lg:col-span-4 flex flex-col gap-2.5">
          {CAPABILITY_TRACKS.map((track) => {
            const isActive = track.id === activeTrack.id;
            return (
              <button
                key={track.id}
                type="button"
                onClick={() => setActiveId(track.id)}
                aria-pressed={isActive}
                className={cn(
                  "group flex w-full flex-col items-start rounded-2xl border p-4 text-left transition-all duration-300 cursor-pointer",
                  isActive
                    ? "border-blue-400/40 bg-gradient-to-r from-blue-500/14 via-white/[0.06] to-violet-500/10 shadow-[0_16px_40px_-16px_rgba(59,130,246,0.45),inset_0_1px_0_rgba(255,255,255,0.2)]"
                    : "border-white/[0.07] bg-white/[0.02] hover:border-white/15 hover:bg-white/[0.045]"
                )}
              >
                <div className="flex w-full items-center justify-between">
                  <span
                    className={cn(
                      "font-mono text-[0.6875rem] uppercase tracking-[0.14em]",
                      isActive ? "text-blue-300" : "text-slate-500"
                    )}
                  >
                    {track.code}
                  </span>
                  <span
                    className={cn(
                      "h-2 w-2 rounded-full transition-colors",
                      isActive
                        ? "bg-blue-400 shadow-[0_0_10px_#60a5fa]"
                        : "bg-white/15 group-hover:bg-white/30"
                    )}
                  />
                </div>
                <span className="mt-2 font-display text-base font-medium text-white">
                  {track.label}
                </span>
              </button>
            );
          })}
        </SectionReveal>

        {/* Right Live Architectural Specification Panel */}
        <div className="lg:col-span-8">
          <GlassCard variant="elevated" padding="lg" className="h-full">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTrack.id}
                initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -10 }}
                transition={{
                  duration: motionTokens.duration.fast,
                  ease: motionTokens.easing.fluid,
                }}
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <Badge variant="blue">
                    <Layers className="h-3 w-3" />
                    {activeTrack.code} · {activeTrack.label}
                  </Badge>
                  <a
                    href="#contact"
                    onClick={() => onSelectService?.(activeTrack.label)}
                    className="inline-flex items-center gap-1 font-mono text-xs text-blue-300 hover:text-white"
                  >
                    Request architecture review
                    <ArrowRight className="h-3.5 w-3.5" />
                  </a>
                </div>

                <h3 className="mt-5 font-display text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                  {activeTrack.headline}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
                  {activeTrack.description}
                </p>

                {/* Benchmark Metrics */}
                <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-3">
                  {activeTrack.metrics.map((metric) => (
                    <div
                      key={metric.label}
                      className="rounded-xl border border-white/[0.08] bg-white/[0.03] px-4 py-3"
                    >
                      <p className="font-display text-xl font-semibold text-white">
                        {metric.value}
                      </p>
                      <p className="mt-0.5 font-mono text-[0.6875rem] uppercase tracking-[0.12em] text-slate-400">
                        {metric.label}
                      </p>
                    </div>
                  ))}
                </div>

                {/* 3-Stage Architecture Pipeline */}
                <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-3">
                  {activeTrack.architectureSteps.map((step) => (
                    <div
                      key={step.stage}
                      className="rounded-xl border border-white/[0.07] bg-[#070A12]/70 p-4"
                    >
                      <div className="flex items-center gap-1.5 font-mono text-xs text-violet-300">
                        <CheckCircle2 className="h-3.5 w-3.5 text-blue-400" />
                        <span>{step.stage}</span>
                      </div>
                      <p className="mt-2 text-xs leading-relaxed text-slate-400">
                        {step.detail}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Stack Pills + Action */}
                <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.08] pt-5">
                  <div className="flex flex-wrap gap-2">
                    {activeTrack.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 font-mono text-[0.6875rem] text-slate-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <GlassButton
                    asChild
                    variant="primary"
                    size="sm"
                    onClick={() => onSelectService?.(activeTrack.label)}
                  >
                    <a href="#contact">
                      Build With This Stack
                      <ArrowRight className="h-3.5 w-3.5" />
                    </a>
                  </GlassButton>
                </div>
              </motion.div>
            </AnimatePresence>
          </GlassCard>
        </div>
      </div>
    </GlassSection>
  );
}
