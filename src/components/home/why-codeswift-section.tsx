"use client";

import { ArrowRight, ShieldCheck } from "lucide-react";
import { WHY_PILLARS } from "@/lib/homepage-data";
import {
  AnimatedHeading,
  Badge,
  GlassButton,
  GlassCard,
  GlassSection,
  SectionReveal,
} from "@/components";

export function WhyCodeSwiftSection() {
  return (
    <GlassSection id="why-codeswift" index="07" eyebrow="Why Choose CodeSwift">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Left Statement Column */}
        <div className="lg:col-span-5 flex flex-col justify-between">
          <div>
            <AnimatedHeading as="h2" highlight="built to perform.">
              Independent consultancy agility. Systems built to perform.
            </AnimatedHeading>
            <p className="mt-4 text-sm leading-relaxed text-slate-400 sm:text-base">
              Traditional agencies sell layers of overhead. Freelancers ship
              fragile prototypes. CodeSwift delivers principal-level product
              design, AI architecture, and production engineering in one focused
              partnership.
            </p>
          </div>

          <SectionReveal delay={0.14} className="mt-8">
            <GlassCard variant="prism" glow="violet" padding="md">
              <div className="flex items-center gap-2.5">
                <ShieldCheck className="h-5 w-5 text-blue-300" />
                <span className="font-display text-base font-medium text-white">
                  Zero Vendor Lock-In Guarantee
                </span>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-slate-300">
                Clean repositories, documented architecture, and 100% ownership
                of every codebase, token system, and deployment pipeline we
                create for you.
              </p>
              <div className="mt-4">
                <GlassButton asChild variant="glass" size="sm">
                  <a href="#contact">
                    Book a Discovery Call
                    <ArrowRight className="h-3.5 w-3.5" />
                  </a>
                </GlassButton>
              </div>
            </GlassCard>
          </SectionReveal>
        </div>

        {/* Right 2x2 Swiss Bento Grid */}
        <div className="lg:col-span-7 grid grid-cols-1 gap-5 sm:grid-cols-2">
          {WHY_PILLARS.map((pillar, idx) => (
            <SectionReveal key={pillar.index} delay={idx * 0.07}>
              <GlassCard
                variant="elevated"
                glow={idx % 2 === 0 ? "blue" : "violet"}
                className="flex h-full flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs text-blue-300">
                      {pillar.index}
                    </span>
                    <Badge variant={idx % 2 === 0 ? "blue" : "violet"}>
                      {pillar.metric}
                    </Badge>
                  </div>
                  <h3 className="mt-5 font-display text-xl font-medium text-white">
                    {pillar.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-400">
                    {pillar.description}
                  </p>
                </div>
              </GlassCard>
            </SectionReveal>
          ))}
        </div>
      </div>
    </GlassSection>
  );
}
