"use client";

import * as React from "react";
import {
  ArrowUpRight,
  Briefcase,
  Building2,
  Check,
  HeartPulse,
  Layers,
  Rocket,
  ShoppingBag,
} from "lucide-react";
import { INDUSTRY_SOLUTIONS, type IndustrySolution } from "@/lib/homepage-data";
import { cn } from "@/lib/utils";
import {
  AnimatedHeading,
  Badge,
  GlassButton,
  GlassCard,
  GlassSection,
  SectionReveal,
} from "@/components";

const industryIcons: Record<
  IndustrySolution["iconName"],
  React.ComponentType<{ className?: string }>
> = {
  heartPulse: HeartPulse,
  shoppingBag: ShoppingBag,
  rocket: Rocket,
  briefcase: Briefcase,
  building: Building2,
  layers: Layers,
};

interface SolutionsSectionProps {
  onSelectService?: (serviceTitle: string) => void;
}

export function SolutionsSection({ onSelectService }: SolutionsSectionProps) {
  const [selectedId, setSelectedId] = React.useState(INDUSTRY_SOLUTIONS[0].id);
  const active =
    INDUSTRY_SOLUTIONS.find((item) => item.id === selectedId) ??
    INDUSTRY_SOLUTIONS[0];
  const ActiveIcon = industryIcons[active.iconName];

  return (
    <GlassSection id="solutions" index="04" eyebrow="Featured Solutions">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
        {/* Left Spotlight Card */}
        <div className="lg:col-span-5">
          <AnimatedHeading as="h2" highlight="your industry.">
            Tailored solutions for your industry.
          </AnimatedHeading>
          <p className="mt-4 text-sm leading-relaxed text-slate-400 sm:text-base">
            Every sector has distinct operational bottlenecks. Select an
            industry to inspect how CodeSwift engineers measurable impact.
          </p>

          <SectionReveal delay={0.1} className="mt-8">
            <GlassCard variant="prism" glow="blue" padding="lg">
              <div className="flex items-center justify-between gap-3">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/20 bg-white/10 text-blue-200">
                  <ActiveIcon className="h-5 w-5" />
                </span>
                <Badge variant="blue">Featured Vertical</Badge>
              </div>

              <h3 className="mt-5 font-display text-2xl font-semibold text-white">
                {active.title}
              </h3>
              <p className="mt-1.5 text-sm text-slate-300">{active.subtitle}</p>

              <div className="mt-5 rounded-xl border border-blue-400/25 bg-blue-500/10 px-4 py-3">
                <p className="font-mono text-[0.6875rem] uppercase tracking-[0.14em] text-blue-300">
                  Target Outcome
                </p>
                <p className="mt-1 text-sm font-medium text-white">
                  {active.outcome}
                </p>
              </div>

              <ul className="mt-5 space-y-2">
                {active.highlights.map((h) => (
                  <li
                    key={h}
                    className="flex items-center gap-2.5 text-sm text-slate-200"
                  >
                    <Check className="h-4 w-4 shrink-0 text-blue-400" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 pt-2">
                <GlassButton
                  asChild
                  variant="primary"
                  size="md"
                  onClick={() => onSelectService?.(`${active.title} Solution`)}
                >
                  <a href="#contact">
                    Explore {active.title}
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </GlassButton>
              </div>
            </GlassCard>
          </SectionReveal>
        </div>

        {/* Right 6-Industry Grid */}
        <div className="lg:col-span-7 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {INDUSTRY_SOLUTIONS.map((item, idx) => {
            const Icon = industryIcons[item.iconName];
            const isSelected = item.id === active.id;
            return (
              <SectionReveal key={item.id} delay={idx * 0.05}>
                <button
                  type="button"
                  onClick={() => setSelectedId(item.id)}
                  aria-pressed={isSelected}
                  className={cn(
                    "group flex h-full w-full flex-col items-start rounded-2xl border p-5 text-left transition-all duration-300 cursor-pointer",
                    isSelected
                      ? "border-blue-400/45 bg-gradient-to-br from-blue-500/15 via-white/[0.06] to-violet-500/12 shadow-[0_20px_50px_-20px_rgba(59,130,246,0.45),inset_0_1px_0_rgba(255,255,255,0.22)]"
                      : "liquid-glass hover:border-white/20 hover:bg-white/[0.06]"
                  )}
                >
                  <div className="flex w-full items-center justify-between">
                    <span
                      className={cn(
                        "inline-flex h-10 w-10 items-center justify-center rounded-xl border transition-colors",
                        isSelected
                          ? "border-blue-300/40 bg-blue-500/20 text-blue-200"
                          : "border-white/10 bg-white/[0.04] text-slate-300 group-hover:text-blue-300"
                      )}
                    >
                      <Icon className="h-4.5 w-4.5" />
                    </span>
                    <ArrowUpRight
                      className={cn(
                        "h-4 w-4 transition-transform",
                        isSelected
                          ? "text-blue-300 translate-x-0.5 -translate-y-0.5"
                          : "text-slate-500 group-hover:text-slate-200"
                      )}
                    />
                  </div>
                  <h3 className="mt-4 font-display text-lg font-medium text-white">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                    {item.subtitle}
                  </p>
                </button>
              </SectionReveal>
            );
          })}
        </div>
      </div>
    </GlassSection>
  );
}
