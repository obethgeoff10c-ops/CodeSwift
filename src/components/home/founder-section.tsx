"use client";

import Link from "next/link";
import { ArrowRight, ExternalLink, UserRound } from "lucide-react";
import { BRAND } from "@/lib/brand";
import { CONTACT_CONFIG } from "@/lib/contact-config";
import { CONSULTANT_PROFILE } from "@/lib/consultant-profile";
import { BrandMark, SectionReveal } from "@/components";

function LinkedInMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

export function FounderSection() {
  const linkedinUrl = CONTACT_CONFIG.linkedinUrl;

  return (
    <section id="founder" className="py-16 sm:py-20">
      <SectionReveal>
        <div className="relative overflow-hidden rounded-[2.25rem] border border-white/90 bg-white/85 p-6 backdrop-blur-xl shadow-[0_28px_70px_-28px_rgba(17,19,24,0.16),inset_0_1px_0_rgba(255,255,255,1)] sm:p-10 lg:p-12">
          {/* Subtle champagne & orange ambient glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-[#FF6A1A]/10 blur-[90px]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 -left-16 h-64 w-64 rounded-full bg-[#F5E9DC]/70 blur-[80px]"
          />

          <div className="relative z-10 grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            {/* Professional Photo Placeholder / Portrait Frame */}
            <div className="lg:col-span-4 flex justify-center lg:justify-start">
              <div className="relative aspect-[4/4.4] w-full max-w-[300px] overflow-hidden rounded-[1.75rem] border border-black/[0.08] bg-gradient-to-br from-[#FFF4EA] via-[#FAF7F2] to-[#F2E2D0] shadow-[0_22px_55px_-22px_rgba(17,19,24,0.22),inset_0_1px_0_rgba(255,255,255,0.95)] flex items-center justify-center">
                {CONSULTANT_PROFILE.photoUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={CONSULTANT_PROFILE.photoUrl}
                    alt={CONSULTANT_PROFILE.photoAlt ?? "Obeth Geoff"}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex flex-col items-center px-6 text-center">
                    <span className="inline-flex h-20 w-20 items-center justify-center rounded-3xl bg-[#111318] text-[#FF6A1A] shadow-[0_14px_34px_-10px_rgba(17,19,24,0.5)]">
                      <UserRound className="h-9 w-9" />
                    </span>
                    <p className="mt-5 font-display text-base font-bold text-[#111318]">
                      Obeth Geoff
                    </p>
                    <p className="mt-1 font-mono text-[0.6875rem] text-[#6B7280]">
                      Founder Portrait Placeholder
                    </p>
                    <span className="mt-3 rounded-full border border-black/[0.08] bg-white/80 px-3 py-1 font-mono text-[0.625rem] text-[#4B5563]">
                      Add photo in consultant-profile.ts
                    </span>
                  </div>
                )}

                {/* Subtle CodeSwift Emblem Stamp */}
                <div className="absolute bottom-3.5 right-3.5 rounded-xl border border-white/80 bg-white/85 p-1.5 shadow-sm backdrop-blur-md">
                  <BrandMark variant="emblem" size="sm" />
                </div>
              </div>
            </div>

            {/* Founder Identity & Narrative */}
            <div className="lg:col-span-8">
              <div className="flex flex-wrap items-center gap-3">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#FF6A1A]">
                  MEET THE FOUNDER —
                </p>
                <span className="rounded-full border border-black/[0.08] bg-[#FAF7F2] px-3 py-1 text-[0.6875rem] font-semibold text-[#111318]">
                  {BRAND.name} – {BRAND.descriptor}
                </span>
              </div>

              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#111318] sm:text-4xl">
                Obeth Geoff
              </h2>
              <p className="mt-1 text-sm font-semibold text-[#FF6A1A] sm:text-base">
                Founder &amp; Independent Technology Consultant
              </p>

              <p className="mt-5 max-w-2xl text-sm leading-relaxed text-[#4B5563] sm:text-base">
                Obeth Geoff leads CodeSwift as an independent technology
                consultancy focused on artificial intelligence, intelligent
                automation, software engineering, and custom business systems.
                Every client works directly with Obeth—from clarifying business
                requirements to architecting and shipping reliable digital
                solutions that solve real operational challenges.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3.5">
                {linkedinUrl && (
                  <a
                    href={linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-[#111318] px-6 py-3 text-xs font-semibold text-white shadow-[0_12px_28px_-10px_rgba(17,19,24,0.45)] transition-all hover:bg-[#FF6A1A]"
                  >
                    <LinkedInMark className="h-4 w-4" />
                    Connect on LinkedIn
                    <ExternalLink className="h-3.5 w-3.5 opacity-80" />
                  </a>
                )}

                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#FF6A1A] to-[#E85507] px-6 py-3 text-xs font-semibold text-white shadow-[0_12px_28px_-10px_rgba(255,106,26,0.55)] transition-all hover:brightness-105"
                >
                  Work With Obeth
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>

                <Link
                  href="/about"
                  className="inline-flex items-center gap-1.5 rounded-full border border-black/10 bg-white px-5 py-3 text-xs font-semibold text-[#111318] transition-colors hover:border-[#FF6A1A] hover:text-[#FF6A1A]"
                >
                  About CodeSwift
                </Link>
              </div>
            </div>
          </div>
        </div>
      </SectionReveal>
    </section>
  );
}
