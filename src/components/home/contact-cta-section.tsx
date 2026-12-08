"use client";

import * as React from "react";
import {
  ArrowRight,
  CheckCircle2,
  Mail,
  MessageCircle,
  Sparkles,
} from "lucide-react";
import { BRAND } from "@/lib/brand";
import {
  AnimatedHeading,
  Badge,
  GlassButton,
  GlassCard,
  GlassSection,
  MagneticButton,
  SectionReveal,
} from "@/components";

const PROJECT_TOPICS = [
  "AI & Automation",
  "Web Development",
  "Data Science & ML",
  "Finance & Billing",
  "Clinic Systems",
  "Business Software",
];

interface ContactCtaSectionProps {
  topic: string;
  onTopicChange: (nextTopic: string) => void;
}

export function ContactCtaSection({
  topic,
  onTopicChange,
}: ContactCtaSectionProps) {
  const [name, setName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [brief, setBrief] = React.useState("");
  const [submitted, setSubmitted] = React.useState(false);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!name.trim() || !email.trim()) return;
    setSubmitted(true);
  };

  return (
    <GlassSection id="contact" index="09" eyebrow="Start a Project">
      <SectionReveal>
        <GlassCard variant="prism" glow="blue" padding="lg" className="relative">
          {/* Ambient optical bloom inside CTA container */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-violet-500/20 blur-[90px]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-blue-500/20 blur-[90px]"
          />

          <div className="relative z-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            {/* Left High-Impact Pitch */}
            <div className="lg:col-span-6">
              <Badge variant="blue" className="mb-5">
                <Sparkles className="h-3 w-3" />
                Direct Principal Consultation
              </Badge>

              <AnimatedHeading as="h2" highlight="Let’s engineer it.">
                Have an idea? Let’s engineer it.
              </AnimatedHeading>

              <p className="mt-4 max-w-lg text-sm leading-relaxed text-slate-300 sm:text-base">
                Tell us about your business challenge, workflow bottleneck, or
                product vision. We’ll respond within 24 hours with clear
                architectural next steps.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <MagneticButton strength={0.2}>
                  <GlassButton asChild variant="glass" size="md">
                    <a href={`mailto:${BRAND.email}`}>
                      <Mail className="h-4 w-4 text-blue-300" />
                      {BRAND.email}
                    </a>
                  </GlassButton>
                </MagneticButton>

                <MagneticButton strength={0.2}>
                  <GlassButton asChild variant="outline" size="md">
                    <a
                      href={BRAND.whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <MessageCircle className="h-4 w-4 text-violet-300" />
                      Chat on WhatsApp
                    </a>
                  </GlassButton>
                </MagneticButton>
              </div>
            </div>

            {/* Right Interactive Project Brief Card */}
            <div className="lg:col-span-6">
              <div className="rounded-2xl border border-white/14 bg-[#070A12]/80 p-6 backdrop-blur-2xl shadow-[inset_0_1px_0_rgba(255,255,255,0.16)] sm:p-7">
                {submitted ? (
                  <div className="flex flex-col items-start py-6">
                    <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-emerald-400/30 bg-emerald-500/15 text-emerald-300">
                      <CheckCircle2 className="h-6 w-6" />
                    </span>
                    <h3 className="mt-5 font-display text-2xl font-semibold text-white">
                      Project brief received.
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-300">
                      Thank you, <span className="text-white font-medium">{name}</span>.
                      We’ve logged your inquiry regarding{" "}
                      <span className="text-blue-300">{topic}</span> and will
                      follow up at <span className="text-white">{email}</span>{" "}
                      within one business day.
                    </p>
                    <div className="mt-6">
                      <GlassButton
                        variant="glass"
                        size="sm"
                        onClick={() => {
                          setSubmitted(false);
                          setBrief("");
                        }}
                      >
                        Send Another Inquiry
                      </GlassButton>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="mb-1.5 block font-mono text-[0.6875rem] uppercase tracking-[0.12em] text-slate-400"
                        >
                          Your Name
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Alex Morgan"
                          className="w-full rounded-xl border border-white/12 bg-white/[0.04] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-blue-400/60 focus:outline-none focus:ring-2 focus:ring-blue-500/25"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="contact-email"
                          className="mb-1.5 block font-mono text-[0.6875rem] uppercase tracking-[0.12em] text-slate-400"
                        >
                          Work Email
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="alex@company.com"
                          className="w-full rounded-xl border border-white/12 bg-white/[0.04] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-blue-400/60 focus:outline-none focus:ring-2 focus:ring-blue-500/25"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-topic"
                        className="mb-1.5 block font-mono text-[0.6875rem] uppercase tracking-[0.12em] text-slate-400"
                      >
                        Project Focus
                      </label>
                      <input
                        id="contact-topic"
                        type="text"
                        value={topic}
                        onChange={(e) => onTopicChange(e.target.value)}
                        list="codeswift-topics"
                        className="w-full rounded-xl border border-white/12 bg-white/[0.04] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-blue-400/60 focus:outline-none focus:ring-2 focus:ring-blue-500/25"
                      />
                      <datalist id="codeswift-topics">
                        {PROJECT_TOPICS.map((t) => (
                          <option key={t} value={t} />
                        ))}
                      </datalist>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-brief"
                        className="mb-1.5 block font-mono text-[0.6875rem] uppercase tracking-[0.12em] text-slate-400"
                      >
                        Project Summary
                      </label>
                      <textarea
                        id="contact-brief"
                        rows={3}
                        value={brief}
                        onChange={(e) => setBrief(e.target.value)}
                        placeholder="Share your goals, timeline, or current workflow challenges..."
                        className="w-full resize-none rounded-xl border border-white/12 bg-white/[0.04] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-blue-400/60 focus:outline-none focus:ring-2 focus:ring-blue-500/25"
                      />
                    </div>

                    <div className="pt-1">
                      <GlassButton
                        type="submit"
                        variant="primary"
                        size="lg"
                        className="w-full"
                      >
                        Start a Project
                        <ArrowRight className="h-4 w-4" />
                      </GlassButton>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </GlassCard>
      </SectionReveal>
    </GlassSection>
  );
}
