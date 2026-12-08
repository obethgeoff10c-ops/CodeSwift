"use client";

import { ArrowUpRight } from "lucide-react";
import { INTRO_PRINCIPLES } from "@/lib/homepage-data";
import {
  AnimatedHeading,
  GlassButton,
  GlassCard,
  GlassSection,
  SectionReveal,
} from "@/components";

export function IntroSection() {
  return (
    <GlassSection id="about" index="01" eyebrow="Introduction to CodeSwift">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-7">
          <AnimatedHeading as="h2" highlight="solve problems,">
            Technology should solve problems, not create them.
          </AnimatedHeading>
        </div>
        <div className="lg:col-span-5 flex flex-col items-start gap-5">
          <SectionReveal delay={0.1}>
            <p className="text-base leading-relaxed text-slate-300 sm:text-lg">
              We combine software engineering, artificial intelligence and
              business understanding to build technology that works in the real
              world.
            </p>
          </SectionReveal>
          <SectionReveal delay={0.16}>
            <GlassButton asChild variant="outline" size="sm">
              <a href="#process">
                See How We Work
                <ArrowUpRight className="h-3.5 w-3.5 text-blue-300" />
              </a>
            </GlassButton>
          </SectionReveal>
        </div>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3">
        {INTRO_PRINCIPLES.map((item, idx) => (
          <SectionReveal key={item.index} delay={idx * 0.08}>
            <GlassCard
              variant="default"
              glow={idx === 1 ? "violet" : "blue"}
              className="h-full"
            >
              <span className="font-mono text-xs text-blue-300">
                {item.index}
              </span>
              <h3 className="mt-4 font-display text-lg font-medium text-white">
                {item.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-400">
                {item.description}
              </p>
            </GlassCard>
          </SectionReveal>
        ))}
      </div>
    </GlassSection>
  );
}
