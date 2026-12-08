"use client";

import { Code2, Compass, Headphones, Rocket, Search } from "lucide-react";
import { PROCESS_STEPS } from "@/lib/homepage-data";
import {
  AnimatedHeading,
  GlassCard,
  GlassSection,
  SectionReveal,
} from "@/components";

const stepIcons = [Search, Compass, Code2, Rocket, Headphones];

export function ProcessSection() {
  return (
    <GlassSection id="process" index="06" eyebrow="Development Process">
      <div className="max-w-2xl">
        <AnimatedHeading as="h2" highlight="big impact.">
          A simple process. A big impact.
        </AnimatedHeading>
        <p className="mt-4 text-sm leading-relaxed text-slate-400 sm:text-base">
          From initial discovery to production launch and long-term evolution—a
          disciplined five-step engineering cadence with zero guesswork.
        </p>
      </div>

      <div className="relative mt-14">
        {/* Desktop luminous horizontal connector beam */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-8 right-8 top-10 hidden h-px bg-gradient-to-r from-blue-500/50 via-violet-500/50 to-blue-400/50 lg:block"
        />

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {PROCESS_STEPS.map((step, idx) => {
            const Icon = stepIcons[idx] ?? Code2;
            return (
              <SectionReveal key={step.number} delay={idx * 0.07}>
                <GlassCard
                  variant="interactive"
                  glow={idx % 2 === 0 ? "blue" : "violet"}
                  padding="sm"
                  className="flex h-full flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-[#0C101B] text-blue-300 shadow-[0_0_24px_-6px_rgba(59,130,246,0.55),inset_0_1px_0_rgba(255,255,255,0.22)]">
                        <Icon className="h-4.5 w-4.5" />
                      </span>
                      <span className="font-mono text-xs text-slate-400">
                        {step.number}
                      </span>
                    </div>

                    <h3 className="mt-5 font-display text-lg font-medium text-white">
                      {step.title}
                    </h3>
                    <p className="mt-0.5 text-xs font-medium text-blue-300/90">
                      {step.subtitle}
                    </p>
                    <p className="mt-3 text-xs leading-relaxed text-slate-400">
                      {step.detail}
                    </p>
                  </div>

                  <div className="mt-5 border-t border-white/[0.07] pt-3">
                    <span className="font-mono text-[0.625rem] uppercase tracking-[0.12em] text-slate-400">
                      Output: <span className="text-slate-200">{step.deliverable}</span>
                    </span>
                  </div>
                </GlassCard>
              </SectionReveal>
            );
          })}
        </div>
      </div>
    </GlassSection>
  );
}
