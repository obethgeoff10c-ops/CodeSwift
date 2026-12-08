"use client";

import * as React from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Bot,
  Check,
  Copy,
  Cpu,
  Globe,
  Layers,
  MousePointer2,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  Terminal,
} from "lucide-react";
import { BRAND } from "@/lib/brand";
import { colorTokens, typographyTokens } from "@/lib/tokens";
import {
  AnimatedHeading,
  Badge,
  BrandMark,
  CustomCursor,
  FloatingObject,
  GlassButton,
  GlassCard,
  GlassNavbar,
  GlassSection,
  GradientBackground,
  MagneticButton,
  SectionReveal,
  SpatialPrismStage,
} from "@/components";

const swatchGroups = [
  {
    title: "Warm Ivory, Champagne & Obsidian",
    items: [
      { name: "Warm Ivory", token: "--bg-cream", hex: colorTokens.canvas.ivory },
      { name: "Pure White", token: "--bg-white", hex: colorTokens.canvas.white },
      { name: "Champagne", token: "--bg-champagne", hex: colorTokens.canvas.champagne },
      { name: "Obsidian Black", token: "--bg-dark-card", hex: colorTokens.canvas.obsidian },
    ],
  },
  {
    title: "Signature Orange & Amber Accents",
    items: [
      {
        name: "CodeSwift Orange",
        token: "--accent-orange",
        hex: colorTokens.accent.orange,
      },
      {
        name: "Orange Bright",
        token: "--accent-orange-bright",
        hex: colorTokens.accent.orangeBright,
      },
      {
        name: "Orange Deep",
        token: "--accent-orange-deep",
        hex: colorTokens.accent.orangeDeep,
      },
      {
        name: "Amber Glow",
        token: "--accent-amber",
        hex: colorTokens.accent.amberGlow,
      },
    ],
  },
] as const;

const capabilityIcons = [Bot, Globe, Stethoscope, Cpu];

export function BrandFoundationShowcase() {
  const [cursorEnabled, setCursorEnabled] = React.useState(true);
  const [prismMode, setPrismMode] = React.useState<"auto" | "webgl" | "fallback">("auto");
  const [copiedHex, setCopiedHex] = React.useState<string | null>(null);

  const handleCopyHex = (hex: string) => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(hex).catch(() => {});
    }
    setCopiedHex(hex);
    window.setTimeout(() => setCopiedHex(null), 1600);
  };

  return (
    <div className="relative min-h-screen overflow-x-clip">
      <GradientBackground intensity="standard" showGrid />
      <CustomCursor enabled={cursorEnabled} />

      <GlassNavbar
        ctaLabel="Start a Project"
        ctaHref="#capabilities"
        rightSlot={
          <button
            type="button"
            onClick={() => setCursorEnabled((v) => !v)}
            aria-pressed={cursorEnabled}
            title="Toggle desktop spatial cursor"
            className="hidden lg:inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 font-mono text-[0.6875rem] text-slate-300 transition-colors hover:border-white/20 hover:text-white cursor-pointer"
          >
            <MousePointer2 className="h-3 w-3 text-blue-400" />
            <span>Cursor: {cursorEnabled ? "ON" : "OFF"}</span>
          </button>
        }
      />

      <main>
        {/* 00 — HERO / BRAND FOUNDATION */}
        <section
          id="foundation"
          className="relative flex min-h-[92vh] items-center pt-28 pb-20 sm:pt-36 sm:pb-28"
        >
          <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10 lg:px-10">
            {/* Left Swiss Narrative Column */}
            <div className="lg:col-span-7 flex flex-col items-start">
              <SectionReveal delay={0}>
                <div className="mb-6 flex flex-wrap items-center gap-2.5">
                  <Badge variant="blue">
                    <span className="h-1.5 w-1.5 rounded-full bg-blue-400 shadow-[0_0_8px_#60a5fa]" />
                    {BRAND.descriptor}
                  </Badge>
                  <Badge variant="glass">{BRAND.identity}</Badge>
                </div>
              </SectionReveal>

              <AnimatedHeading
                as="h1"
                highlight="intelligent future"
                className="max-w-3xl"
              >
                We engineer the intelligent future of your business.
              </AnimatedHeading>

              <SectionReveal delay={0.12}>
                <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
                  <span className="font-medium text-white">{BRAND.tagline}</span>{" "}
                  CodeSwift partners with ambitious founders and operators to
                  architect AI automation, spatial web platforms, and bespoke
                  software systems built with Swiss precision.
                </p>
              </SectionReveal>

              <SectionReveal delay={0.2}>
                <div className="mt-9 flex flex-wrap items-center gap-3.5">
                  <MagneticButton strength={0.26}>
                    <GlassButton asChild variant="primary" size="lg">
                      <a href="#components">
                        Explore Design System
                        <ArrowRight className="h-4 w-4" />
                      </a>
                    </GlassButton>
                  </MagneticButton>

                  <MagneticButton strength={0.2}>
                    <GlassButton asChild variant="glass" size="lg">
                      <a href="#tokens">
                        Inspect Tokens
                        <ArrowUpRight className="h-4 w-4 text-blue-300" />
                      </a>
                    </GlassButton>
                  </MagneticButton>
                </div>
              </SectionReveal>

              {/* Target Audience Strip */}
              <SectionReveal delay={0.28} className="mt-12 w-full">
                <p className="mb-3 font-mono text-[0.6875rem] uppercase tracking-[0.16em] text-slate-500">
                  Engineered for
                </p>
                <div className="flex flex-wrap gap-2">
                  {BRAND.audiences.map((segment) => (
                    <span
                      key={segment}
                      className="rounded-full border border-white/[0.08] bg-white/[0.025] px-3 py-1 text-xs text-slate-300"
                    >
                      {segment}
                    </span>
                  ))}
                </div>
              </SectionReveal>
            </div>

            {/* Right Spatial 3D Chamber */}
            <div className="lg:col-span-5 relative">
              <SectionReveal delay={0.16}>
                <div className="relative mx-auto aspect-square w-full max-w-[460px] rounded-[2rem] border border-white/12 bg-gradient-to-b from-white/[0.05] via-[#0B0E18]/65 to-[#05060A]/90 shadow-[0_40px_100px_-30px_rgba(0,0,0,0.95),inset_0_1px_0_rgba(255,255,255,0.18)] overflow-hidden">
                  {/* Subtle inner coordinate crosshairs */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-4 rounded-[1.5rem] border border-white/[0.04]"
                  />

                  <SpatialPrismStage className="h-full w-full" mode="auto" />

                  {/* Floating Glass Telemetry Chips */}
                  <FloatingObject
                    amplitude={7}
                    duration={6.5}
                    rotate={1.2}
                    className="pointer-events-none absolute left-4 top-4 sm:left-5 sm:top-5"
                  >
                    <div className="rounded-2xl border border-white/14 bg-[#0B0F1A]/75 px-3.5 py-2 backdrop-blur-xl shadow-[inset_0_1px_0_rgba(255,255,255,0.2)]">
                      <p className="font-mono text-[0.625rem] uppercase tracking-[0.14em] text-blue-300">
                        Spatial Core v1.0
                      </p>
                      <p className="mt-0.5 text-xs font-medium text-white">
                        Build · Automate · Innovate
                      </p>
                    </div>
                  </FloatingObject>

                  <FloatingObject
                    amplitude={8}
                    duration={7.5}
                    delay={0.8}
                    rotate={-1.2}
                    className="pointer-events-none absolute bottom-4 right-4 sm:bottom-5 sm:right-5"
                  >
                    <div className="rounded-2xl border border-violet-400/25 bg-[#0E1020]/78 px-3.5 py-2 backdrop-blur-xl shadow-[inset_0_1px_0_rgba(255,255,255,0.18)]">
                      <p className="font-mono text-[0.625rem] uppercase tracking-[0.14em] text-violet-300">
                        Optical Physics
                      </p>
                      <p className="mt-0.5 text-xs font-medium text-slate-200">
                        IOR 1.46 · Procedural 3D
                      </p>
                    </div>
                  </FloatingObject>
                </div>
              </SectionReveal>
            </div>
          </div>
        </section>

        {/* 01 — DESIGN TOKENS: PALETTE & SWISS TYPOGRAPHY */}
        <GlassSection id="tokens" index="01" eyebrow="Design Token System">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <AnimatedHeading as="h2" highlight="disciplined tokens.">
                Obsidian depth, electric precision, and disciplined tokens.
              </AnimatedHeading>
            </div>
            <div className="lg:col-span-5">
              <p className="text-sm leading-relaxed text-slate-400 sm:text-base">
                Every surface, glass refraction, and typographic interval is
                governed by semantic CSS variables and typed TypeScript tokens
                in <code className="font-mono text-blue-300">src/lib/tokens.ts</code>.
              </p>
            </div>
          </div>

          {/* Color Swatches */}
          <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-2">
            {swatchGroups.map((group, gIdx) => (
              <SectionReveal key={group.title} delay={gIdx * 0.08}>
                <GlassCard variant="default" padding="md">
                  <div className="mb-5 flex items-center justify-between">
                    <h3 className="font-display text-base font-medium text-white">
                      {group.title}
                    </h3>
                    <span className="font-mono text-[0.6875rem] uppercase tracking-[0.14em] text-slate-500">
                      Click to copy
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                    {group.items.map((swatch) => {
                      const isCopied = copiedHex === swatch.hex;
                      return (
                        <button
                          key={swatch.token}
                          type="button"
                          onClick={() => handleCopyHex(swatch.hex)}
                          className="group flex flex-col rounded-xl border border-white/[0.08] bg-white/[0.02] p-2.5 text-left transition-all hover:border-white/20 hover:bg-white/[0.05] cursor-pointer"
                        >
                          <span
                            className="h-14 w-full rounded-lg border border-white/15 shadow-inner"
                            style={{ backgroundColor: swatch.hex }}
                          />
                          <span className="mt-2.5 text-xs font-medium text-white">
                            {swatch.name}
                          </span>
                          <span className="mt-0.5 flex items-center justify-between font-mono text-[0.6875rem] text-slate-400">
                            <span>{swatch.hex}</span>
                            {isCopied ? (
                              <Check className="h-3 w-3 text-emerald-400" />
                            ) : (
                              <Copy className="h-3 w-3 opacity-0 transition-opacity group-hover:opacity-100" />
                            )}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </GlassCard>
              </SectionReveal>
            ))}
          </div>

          {/* Swiss Typography Scale */}
          <SectionReveal delay={0.12} className="mt-8">
            <GlassCard variant="elevated" padding="md">
              <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] pb-4">
                <div>
                  <h3 className="font-display text-lg font-medium text-white">
                    Swiss Typographic Hierarchy
                  </h3>
                  <p className="text-xs text-slate-400">
                    Space Grotesk Display · Geist Sans UI · Geist Mono Metadata
                  </p>
                </div>
                <Badge variant="violet">Fluid Clamp Scale</Badge>
              </div>

              <div className="divide-y divide-white/[0.06]">
                {typographyTokens.scale.map((row) => (
                  <div
                    key={row.token}
                    className="grid grid-cols-1 items-baseline gap-3 py-4 sm:grid-cols-12"
                  >
                    <div className="sm:col-span-3">
                      <span className="font-mono text-xs text-blue-300">
                        {row.token}
                      </span>
                      <p className="mt-0.5 font-mono text-[0.6875rem] text-slate-500">
                        LH {row.lineHeight} · LS {row.tracking}
                      </p>
                    </div>
                    <div className="sm:col-span-6">
                      <p
                        className={
                          row.token.startsWith("display") ||
                          row.token.startsWith("heading")
                            ? "font-display text-white"
                            : row.token === "mono-eyebrow"
                              ? "font-mono uppercase text-blue-300"
                              : "font-sans text-slate-200"
                        }
                        style={{
                          fontSize:
                            row.token === "display-xl"
                              ? "clamp(1.75rem, 3.2vw, 2.75rem)"
                              : row.token === "display-lg"
                                ? "clamp(1.5rem, 2.4vw, 2.1rem)"
                                : row.size,
                          lineHeight: row.lineHeight,
                          letterSpacing: row.tracking,
                          fontWeight: row.weight,
                        }}
                      >
                        {row.token === "mono-eyebrow"
                          ? "01 / TECHNOLOGY & INTELLIGENCE"
                          : "Building Smarter. Moving Faster."}
                      </p>
                    </div>
                    <div className="sm:col-span-3 sm:text-right">
                      <span className="text-xs text-slate-400">{row.usage}</span>
                    </div>
                  </div>
                ))}
              </div>
            </GlassCard>
          </SectionReveal>
        </GlassSection>

        {/* 02 — LIQUID GLASS MATERIAL ARCHITECTURE */}
        <GlassSection id="materials" index="02" eyebrow="Liquid Glass Optics">
          <div className="max-w-2xl">
            <AnimatedHeading as="h2" highlight="liquid glass">
              Apple-grade liquid glass tuned for obsidian interfaces.
            </AnimatedHeading>
            <p className="mt-4 text-sm leading-relaxed text-slate-400 sm:text-base">
              Layered backdrop blur, 1px specular top rims, subtle saturation
              boost, and pointer-tracked optical reflections create physical
              depth without visual noise.
            </p>
          </div>

          <div className="relative mt-12">
            {/* Ambient light field behind glass cards to demonstrate true translucency */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-64 w-[80%] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[90px]"
              style={{
                background:
                  "linear-gradient(90deg, rgba(59,130,246,0.28) 0%, rgba(139,92,246,0.32) 50%, rgba(56,189,248,0.22) 100%)",
              }}
            />

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              <SectionReveal delay={0}>
                <GlassCard variant="default" glow="neutral" className="h-full">
                  <Badge variant="glass" className="mb-4">
                    default
                  </Badge>
                  <h3 className="font-display text-lg font-medium text-white">
                    Base Glass
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">
                    22px blur, 160% saturation, hairline specular top edge. Ideal
                    for structural panels and metrics.
                  </p>
                </GlassCard>
              </SectionReveal>

              <SectionReveal delay={0.07}>
                <GlassCard variant="elevated" glow="blue" className="h-full">
                  <Badge variant="blue" className="mb-4">
                    elevated
                  </Badge>
                  <h3 className="font-display text-lg font-medium text-white">
                    Elevated Frosted
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">
                    28px blur with deep obsidian backing and stronger top rim
                    reflection for foreground containers.
                  </p>
                </GlassCard>
              </SectionReveal>

              <SectionReveal delay={0.14}>
                <GlassCard variant="interactive" glow="blue" className="h-full">
                  <Badge variant="blue" className="mb-4">
                    interactive
                  </Badge>
                  <h3 className="font-display text-lg font-medium text-white">
                    Spatial Interactive
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">
                    Hover to experience lift, crisp rim brightening, and dynamic
                    pointer-tracked radial refraction.
                  </p>
                </GlassCard>
              </SectionReveal>

              <SectionReveal delay={0.21}>
                <GlassCard variant="prism" glow="violet" className="h-full">
                  <Badge variant="violet" className="mb-4">
                    prism
                  </Badge>
                  <h3 className="font-display text-lg font-medium text-white">
                    Prism Signature
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">
                    Electric blue to violet chromatic wash for hero callouts,
                    featured case studies, and key CTAs.
                  </p>
                </GlassCard>
              </SectionReveal>
            </div>
          </div>
        </GlassSection>

        {/* 03 — REUSABLE COMPONENT GALLERY */}
        <GlassSection id="components" index="03" eyebrow="Component Primitives">
          <div className="max-w-2xl">
            <AnimatedHeading as="h2" highlight="reusable architecture.">
              Tactile interactions built on a reusable architecture.
            </AnimatedHeading>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* GlassButton & MagneticButton Sandbox */}
            <SectionReveal className="lg:col-span-7">
              <GlassCard variant="elevated" padding="lg" className="h-full">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-display text-lg font-medium text-white">
                    GlassButton &amp; MagneticButton
                  </h3>
                  <span className="font-mono text-[0.6875rem] text-slate-400">
                    CVA + Radix Slot + Spring
                  </span>
                </div>
                <p className="mt-2 text-sm text-slate-400">
                  Specular sweep buttons with optional magnetic pointer physics
                  (automatically disabled on touch devices and reduced motion).
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-3.5">
                  <MagneticButton strength={0.3}>
                    <GlassButton variant="primary" size="lg">
                      <Sparkles className="h-4 w-4" />
                      Primary Magnetic
                    </GlassButton>
                  </MagneticButton>

                  <MagneticButton strength={0.25}>
                    <GlassButton variant="glass" size="lg">
                      Liquid Glass
                    </GlassButton>
                  </MagneticButton>

                  <GlassButton variant="outline" size="md">
                    Outline Precision
                  </GlassButton>

                  <GlassButton variant="ghost" size="sm">
                    Ghost Link
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </GlassButton>
                </div>

                <div className="mt-8 rounded-2xl border border-white/[0.07] bg-black/30 p-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      <MousePointer2 className="h-4 w-4 text-blue-400" />
                      <div>
                        <p className="text-sm font-medium text-white">
                          Desktop Spatial CustomCursor
                        </p>
                        <p className="text-xs text-slate-400">
                          Fine-pointer only, spring-tracked ring with interactive
                          target detection.
                        </p>
                      </div>
                    </div>
                    <GlassButton
                      variant={cursorEnabled ? "primary" : "glass"}
                      size="sm"
                      onClick={() => setCursorEnabled((v) => !v)}
                    >
                      {cursorEnabled ? "Enabled" : "Disabled"}
                    </GlassButton>
                  </div>
                </div>
              </GlassCard>
            </SectionReveal>

            {/* FloatingObject & Motion Physics */}
            <SectionReveal delay={0.1} className="lg:col-span-5">
              <GlassCard
                variant="prism"
                glow="violet"
                padding="lg"
                className="flex h-full flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <h3 className="font-display text-lg font-medium text-white">
                      FloatingObject
                    </h3>
                    <Layers className="h-4 w-4 text-violet-300" />
                  </div>
                  <p className="mt-2 text-sm text-slate-300/80">
                    GPU-composited ambient levitation for spatial cards, badges,
                    and geometric tokens.
                  </p>
                </div>

                <div className="my-8 flex items-center justify-center gap-4">
                  <FloatingObject amplitude={9} duration={5.5} rotate={2}>
                    <div className="rounded-2xl border border-white/20 bg-white/[0.08] px-4 py-3 backdrop-blur-xl shadow-[0_18px_40px_-14px_rgba(0,0,0,0.85)]">
                      <Terminal className="mb-2 h-4 w-4 text-blue-300" />
                      <p className="font-mono text-xs text-white">AI Agents</p>
                    </div>
                  </FloatingObject>

                  <FloatingObject
                    amplitude={11}
                    duration={6.8}
                    delay={0.6}
                    rotate={-2}
                  >
                    <div className="rounded-2xl border border-violet-300/25 bg-violet-500/15 px-4 py-3 backdrop-blur-xl shadow-[0_18px_40px_-14px_rgba(139,92,246,0.4)]">
                      <ShieldCheck className="mb-2 h-4 w-4 text-violet-300" />
                      <p className="font-mono text-xs text-white">Zero-Latency</p>
                    </div>
                  </FloatingObject>
                </div>

                <p className="font-mono text-[0.6875rem] uppercase tracking-[0.14em] text-slate-400">
                  Auto-disables under prefers-reduced-motion
                </p>
              </GlassCard>
            </SectionReveal>
          </div>
        </GlassSection>

        {/* 04 — PROCEDURAL 3D SPATIAL ARCHITECTURE */}
        <GlassSection id="spatial" index="04" eyebrow="3D Performance Architecture">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <AnimatedHeading as="h2" highlight="performance budget.">
                Procedural 3D built on a strict performance budget.
              </AnimatedHeading>
              <p className="mt-4 text-sm leading-relaxed text-slate-400 sm:text-base">
                Instead of shipping multi-megabyte GLB models or HDRI textures,
                CodeSwift synthesizes refractive glass and brushed titanium
                procedurally in Three.js with lazy loading, DPR capping,
                off-screen pause, and a pure-CSS mobile fallback.
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                {(["auto", "webgl", "fallback"] as const).map((m) => (
                  <GlassButton
                    key={m}
                    size="sm"
                    variant={prismMode === m ? "primary" : "glass"}
                    onClick={() => setPrismMode(m)}
                  >
                    {m === "auto"
                      ? "Auto Adaptive"
                      : m === "webgl"
                        ? "Force WebGL 3D"
                        : "Inspect Fallback"}
                  </GlassButton>
                ))}
              </div>

              <ul className="mt-7 space-y-2.5 text-sm text-slate-300">
                <li className="flex items-center gap-2.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-blue-400" />
                  Lazy-loaded via <code className="font-mono text-xs text-blue-300">next/dynamic</code> (SSR disabled)
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-violet-400" />
                  IntersectionObserver pauses WebGL loop when scrolled off-screen
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
                  Automatic mobile &amp; <code className="font-mono text-xs text-blue-300">prefers-reduced-motion</code> fallback
                </li>
              </ul>
            </div>

            <div className="lg:col-span-7">
              <GlassCard variant="elevated" padding="none" className="h-[380px] sm:h-[430px]">
                <SpatialPrismStage
                  className="h-full w-full"
                  mode={prismMode}
                  interactive
                />
              </GlassCard>
            </div>
          </div>
        </GlassSection>

        {/* 05 — CONSULTANCY CAPABILITIES PREVIEW */}
        <GlassSection id="capabilities" index="05" eyebrow="CodeSwift Practice">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <AnimatedHeading as="h2" highlight="every business.">
                Technology solutions engineered for every business.
              </AnimatedHeading>
            </div>
            <MagneticButton strength={0.22}>
              <GlassButton asChild variant="primary" size="md">
                <a href={`mailto:${BRAND.email}`}>
                  Schedule a Consultation
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </GlassButton>
            </MagneticButton>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2">
            {BRAND.capabilities.map((cap, idx) => {
              const Icon = capabilityIcons[idx] ?? Cpu;
              return (
                <SectionReveal key={cap.index} delay={idx * 0.07}>
                  <GlassCard
                    variant="interactive"
                    glow={idx % 2 === 0 ? "blue" : "violet"}
                    className="h-full"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/12 bg-white/[0.05] text-blue-300 shadow-[inset_0_1px_0_rgba(255,255,255,0.18)]">
                        <Icon className="h-5 w-5" />
                      </span>
                      <Badge variant={idx % 2 === 0 ? "blue" : "violet"}>
                        {cap.index} · {cap.tag}
                      </Badge>
                    </div>
                    <h3 className="mt-6 font-display text-xl font-medium text-white">
                      {cap.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-400">
                      {cap.summary}
                    </p>
                  </GlassCard>
                </SectionReveal>
              );
            })}
          </div>
        </GlassSection>
      </main>

      {/* SWISS BRAND FOOTER */}
      <footer className="border-t border-white/[0.07] bg-[#040509]/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-5 py-12 sm:flex-row sm:items-center sm:px-8 lg:px-10">
          <div>
            <BrandMark size="md" showWordmark showDescriptor />
            <p className="mt-3 text-xs text-slate-500">
              {BRAND.tagline} · {BRAND.identity}
            </p>
          </div>
          <div className="flex flex-col items-start gap-1.5 sm:items-end">
            <a
              href={`mailto:${BRAND.email}`}
              className="font-mono text-xs text-blue-300 transition-colors hover:text-white"
            >
              {BRAND.email}
            </a>
            <p className="font-mono text-[0.6875rem] text-slate-500">
              © 2026 {BRAND.name}. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
