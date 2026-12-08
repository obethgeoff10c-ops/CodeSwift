"use client";

import { ArrowRight, ArrowUpRight, Activity, Cpu, Sparkles } from "lucide-react";
import { BRAND } from "@/lib/brand";
import { HERO_METRICS } from "@/lib/homepage-data";
import {
  AnimatedHeading,
  Badge,
  FloatingObject,
  GlassButton,
  MagneticButton,
  SectionReveal,
} from "@/components";
import { HeroIntelligenceStage } from "@/components/three/hero-intelligence-stage";

export function HeroSection() {
  return (
    <section
      id="hero"
      className="relative flex min-h-[96vh] items-center pt-28 pb-20 sm:pt-36 sm:pb-28"
    >
      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10 lg:px-10">
        {/* Left Swiss Narrative */}
        <div className="lg:col-span-6 xl:col-span-6 flex flex-col items-start">
          <SectionReveal delay={0}>
            <div className="mb-6 flex flex-wrap items-center gap-2.5">
              <Badge variant="blue">
                <span className="h-1.5 w-1.5 rounded-full bg-blue-400 shadow-[0_0_8px_#60a5fa]" />
                {BRAND.descriptor}
              </Badge>
              <Badge variant="glass">{BRAND.identity}</Badge>
            </div>
          </SectionReveal>

          <AnimatedHeading as="h1" highlight="future" className="max-w-2xl">
            We engineer the future of your business.
          </AnimatedHeading>

          <SectionReveal delay={0.12}>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
              From intelligent AI automation to powerful digital experiences, we
              transform complex business challenges into practical technology
              solutions.
            </p>
          </SectionReveal>

          <SectionReveal delay={0.2}>
            <div className="mt-9 flex flex-wrap items-center gap-3.5">
              <MagneticButton strength={0.26}>
                <GlassButton asChild variant="primary" size="lg">
                  <a href="#contact">
                    Start a Project
                    <ArrowRight className="h-4 w-4" />
                  </a>
                </GlassButton>
              </MagneticButton>

              <MagneticButton strength={0.2}>
                <GlassButton asChild variant="glass" size="lg">
                  <a href="#services">
                    Explore Our Expertise
                    <ArrowUpRight className="h-4 w-4 text-blue-300" />
                  </a>
                </GlassButton>
              </MagneticButton>
            </div>
          </SectionReveal>

          {/* Compact Swiss Proof Metrics */}
          <SectionReveal delay={0.28} className="mt-12 w-full">
            <div className="grid grid-cols-3 gap-4 border-t border-white/[0.08] pt-6 max-w-lg">
              {HERO_METRICS.map((item) => (
                <div key={item.label}>
                  <p className="font-display text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                    {item.value}
                  </p>
                  <p className="mt-1 font-mono text-[0.6875rem] uppercase tracking-[0.12em] text-slate-400">
                    {item.label}
                  </p>
                </div>
              ))}
            </div>
          </SectionReveal>
        </div>

        {/* Right Interactive 3D Centerpiece */}
        <div className="lg:col-span-6 xl:col-span-6 relative">
          <SectionReveal delay={0.14}>
            <div className="relative mx-auto aspect-square w-full max-w-[540px] rounded-[2.25rem] border border-white/12 bg-gradient-to-b from-white/[0.05] via-[#0A0D16]/65 to-[#05060A]/92 shadow-[0_44px_110px_-30px_rgba(0,0,0,0.95),inset_0_1px_0_rgba(255,255,255,0.18)] overflow-hidden">
              {/* Subtle architectural frame lines */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-4 rounded-[1.75rem] border border-white/[0.045]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-0 h-px w-2/3 -translate-x-1/2 bg-gradient-to-r from-transparent via-blue-400/50 to-transparent"
              />

              <HeroIntelligenceStage className="h-full w-full" />

              {/* Floating Translucent HUD Panel 1 */}
              <FloatingObject
                amplitude={7}
                duration={6.2}
                rotate={1.2}
                className="pointer-events-none absolute left-4 top-4 sm:left-6 sm:top-6"
              >
                <div className="rounded-2xl border border-white/15 bg-[#0A0E19]/75 px-3.5 py-2.5 backdrop-blur-xl shadow-[0_18px_40px_-14px_rgba(0,0,0,0.85),inset_0_1px_0_rgba(255,255,255,0.2)]">
                  <div className="flex items-center gap-2">
                    <Sparkles className="h-3.5 w-3.5 text-blue-400" />
                    <span className="font-mono text-[0.625rem] uppercase tracking-[0.14em] text-blue-300">
                      Intelligence Core
                    </span>
                  </div>
                  <p className="mt-1 text-xs font-medium text-white">
                    Build · Automate · Innovate
                  </p>
                </div>
              </FloatingObject>

              {/* Floating Translucent HUD Panel 2 */}
              <FloatingObject
                amplitude={8}
                duration={7.2}
                delay={0.6}
                rotate={-1.2}
                className="pointer-events-none absolute right-4 top-1/2 hidden -translate-y-1/2 sm:block sm:right-5"
              >
                <div className="rounded-2xl border border-violet-400/25 bg-[#0E1020]/78 px-3.5 py-2.5 backdrop-blur-xl shadow-[0_18px_40px_-14px_rgba(0,0,0,0.85),inset_0_1px_0_rgba(255,255,255,0.16)]">
                  <div className="flex items-center gap-1.5">
                    <Activity className="h-3.5 w-3.5 text-violet-300" />
                    <span className="font-mono text-[0.625rem] uppercase tracking-[0.14em] text-violet-300">
                      Neural Stream
                    </span>
                  </div>
                  <p className="mt-1 font-mono text-[0.6875rem] text-slate-200">
                    16 Nodes · Active
                  </p>
                </div>
              </FloatingObject>

              {/* Floating Translucent HUD Panel 3 */}
              <FloatingObject
                amplitude={6}
                duration={6.8}
                delay={1.1}
                rotate={1}
                className="pointer-events-none absolute bottom-4 left-4 right-4 sm:bottom-5 sm:left-6 sm:right-auto"
              >
                <div className="flex items-center justify-between gap-4 rounded-2xl border border-white/12 bg-[#080B13]/80 px-4 py-2.5 backdrop-blur-xl shadow-[inset_0_1px_0_rgba(255,255,255,0.16)]">
                  <div className="flex items-center gap-2.5">
                    <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-blue-500/15 text-blue-300 border border-blue-400/25">
                      <Cpu className="h-3.5 w-3.5" />
                    </span>
                    <div>
                      <p className="text-xs font-medium text-white">
                        {BRAND.tagline}
                      </p>
                      <p className="font-mono text-[0.625rem] text-slate-400">
                        Move pointer or scroll to interact
                      </p>
                    </div>
                  </div>
                </div>
              </FloatingObject>
            </div>
          </SectionReveal>
        </div>
      </div>
    </section>
  );
}
