"use client";

import * as React from "react";
import { useSearchParams } from "next/navigation";
import {
  ArrowRight,
  Calendar,
  Check,
  Copy,
  ExternalLink,
  Mail,
  MessageCircle,
  MessageSquareCheck,
} from "lucide-react";
import {
  CONTACT_CONFIG,
  buildWhatsAppGreeting,
  getMailtoUrl,
  getWhatsAppUrl,
} from "@/lib/contact-config";
import { GlassNavbar, GradientBackground } from "@/components";
import { SiteFooter } from "@/components/home/site-footer";
import { ProjectEnquiryForm } from "./project-enquiry-form";

function EnquiryFormWithParams() {
  const searchParams = useSearchParams();
  const serviceParam = searchParams.get("service") ?? undefined;
  const budgetParam = searchParams.get("budget") ?? undefined;
  return (
    <ProjectEnquiryForm
      initialService={serviceParam}
      initialBudget={budgetParam}
    />
  );
}

export function ContactPageView() {
  const [copiedEmail, setCopiedEmail] = React.useState(false);

  const whatsappUrl = getWhatsAppUrl();
  const calendlyUrl = CONTACT_CONFIG.calendlyUrl;
  const mailtoUrl = getMailtoUrl(
    "Project Enquiry — CodeSwift",
    "Hello CodeSwift,\n\nI'd like to discuss a project for my business:\n"
  );

  const handleCopyEmail = () => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(CONTACT_CONFIG.email).catch(() => {});
    }
    setCopiedEmail(true);
    window.setTimeout(() => setCopiedEmail(false), 1800);
  };

  return (
    <div className="relative min-h-screen overflow-x-clip">
      <GradientBackground />
      <GlassNavbar ctaLabel="Start a Project" ctaHref="#enquiry" />

      <main className="mx-auto max-w-7xl px-5 pt-28 pb-20 sm:px-8 sm:pt-36 lg:px-10">
        {/* HERO HEADER */}
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-white/80 px-3.5 py-1.5 text-xs font-medium text-[#111318] shadow-sm">
            <span className="h-2 w-2 rounded-full bg-[#FF6A1A]" />
            Direct Consultant Communication · 4 Ways to Connect
          </div>
          <h1 className="mt-5 font-display text-[clamp(2.4rem,4.8vw,4rem)] font-bold leading-[1.04] tracking-[-0.03em] text-[#111318]">
            Have an idea?{" "}
            <span className="text-[#FF6A1A]">Let’s engineer it.</span>
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#4B5563]">
            Submit a detailed project enquiry, start a WhatsApp conversation,
            email us directly, or schedule a discovery consultation—every
            message goes straight to the independent consultant at CodeSwift.
          </p>
        </div>

        {/* DIRECT COMMUNICATION CHANNELS (METHODS 2, 3 & 4) */}
        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
          {/* METHOD 2 — WHATSAPP */}
          <div
            id="whatsapp"
            className="flex flex-col justify-between rounded-2xl border border-black/[0.08] bg-white/88 p-6 backdrop-blur-xl shadow-[0_18px_45px_-24px_rgba(17,19,24,0.16)]"
          >
            <div>
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#FFF3EB] text-[#FF6A1A]">
                <MessageCircle className="h-5 w-5" />
              </span>
              <p className="mt-4 font-mono text-[0.6875rem] uppercase tracking-wider text-[#FF6A1A]">
                Method 02 · WhatsApp
              </p>
              <h2 className="mt-1 font-display text-lg font-bold text-[#111318]">
                Chat on WhatsApp
              </h2>
              <p className="mt-2 text-xs leading-relaxed text-[#4B5563]">
                Open WhatsApp with a prepopulated greeting and send your project
                question manually at your own pace.
              </p>
            </div>

            <div className="mt-5">
              {whatsappUrl ? (
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#111318] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#FF6A1A]"
                >
                  Open WhatsApp
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              ) : (
                <div className="space-y-2">
                  <p className="rounded-xl border border-black/[0.06] bg-[#FAF8F5] p-2.5 text-[0.6875rem] text-[#6B7280]">
                    Configure{" "}
                    <code className="font-mono text-[#111318]">
                      NEXT_PUBLIC_WHATSAPP_NUMBER
                    </code>{" "}
                    to enable direct WhatsApp launch. Preview greeting: “
                    {buildWhatsAppGreeting().slice(0, 62)}…”
                  </p>
                  <a
                    href="#enquiry"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-black/12 bg-white px-4 py-2.5 text-xs font-semibold text-[#111318] hover:border-[#FF6A1A]"
                  >
                    Use Enquiry Form Instead
                    <ArrowRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              )}
            </div>
          </div>

          {/* METHOD 3 — EMAIL CONTACT */}
          <div
            id="email"
            className="flex flex-col justify-between rounded-2xl border border-black/[0.08] bg-white/88 p-6 backdrop-blur-xl shadow-[0_18px_45px_-24px_rgba(17,19,24,0.16)]"
          >
            <div>
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#FFF3EB] text-[#FF6A1A]">
                <Mail className="h-5 w-5" />
              </span>
              <p className="mt-4 font-mono text-[0.6875rem] uppercase tracking-wider text-[#FF6A1A]">
                Method 03 · Direct Email
              </p>
              <h2 className="mt-1 font-display text-lg font-bold text-[#111318]">
                Official Business Email
              </h2>
              <p className="mt-2 font-mono text-xs font-semibold text-[#111318]">
                {CONTACT_CONFIG.email}
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-[#4B5563]">
                Prefer your own email client? Open a pre-addressed draft or copy
                our address in one click.
              </p>
            </div>

            <div className="mt-5 flex items-center gap-2">
              <a
                href={mailtoUrl}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#111318] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#FF6A1A]"
              >
                <Mail className="h-3.5 w-3.5" />
                Email Us
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label="Copy business email"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-black/12 bg-white text-[#111318] hover:border-[#FF6A1A] cursor-pointer"
              >
                {copiedEmail ? (
                  <Check className="h-3.5 w-3.5 text-emerald-600" />
                ) : (
                  <Copy className="h-3.5 w-3.5" />
                )}
              </button>
            </div>
          </div>

          {/* METHOD 4 — CONSULTATION BOOKING */}
          <div
            id="booking"
            className="flex flex-col justify-between rounded-2xl border border-black/[0.08] bg-white/88 p-6 backdrop-blur-xl shadow-[0_18px_45px_-24px_rgba(17,19,24,0.16)]"
          >
            <div>
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#FFF3EB] text-[#FF6A1A]">
                <Calendar className="h-5 w-5" />
              </span>
              <p className="mt-4 font-mono text-[0.6875rem] uppercase tracking-wider text-[#FF6A1A]">
                Method 04 · Consultation
              </p>
              <h2 className="mt-1 font-display text-lg font-bold text-[#111318]">
                Book a Discovery Call
              </h2>
              <p className="mt-2 text-xs leading-relaxed text-[#4B5563]">
                {calendlyUrl
                  ? "Choose a convenient slot directly on our Calendly calendar to discuss scope, architecture, and timelines."
                  : "Direct calendar booking is not currently enabled. Share your preferred time in the enquiry form below and we will send a meeting invite."}
              </p>
            </div>

            <div className="mt-5">
              {calendlyUrl ? (
                <a
                  href={calendlyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#FF6A1A] px-4 py-2.5 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-[#E85507]"
                >
                  Schedule via Calendly
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              ) : (
                <a
                  href="#enquiry"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#FF6A1A] px-4 py-2.5 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-[#E85507]"
                >
                  Request Consultation Call
                  <ArrowRight className="h-3.5 w-3.5" />
                </a>
              )}
            </div>
          </div>
        </div>

        {/* METHOD 1 — MULTI-SECTION PROJECT ENQUIRY FORM */}
        <section id="enquiry" className="mt-14 scroll-mt-24">
          <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#FF6A1A]">
                METHOD 01 · PROJECT ENQUIRY FORM —
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold text-[#111318] sm:text-3xl">
                Tell us about your project.
              </h2>
            </div>
            <div className="inline-flex items-center gap-2 rounded-full border border-black/[0.08] bg-white/80 px-3.5 py-1.5 text-xs text-[#4B5563]">
              <MessageSquareCheck className="h-3.5 w-3.5 text-[#FF6A1A]" />
              Reviewed directly by the CodeSwift consultant
            </div>
          </div>

          <React.Suspense
            fallback={
              <div className="rounded-[2rem] border border-black/[0.08] bg-white/80 p-10 text-sm text-[#6B7280]">
                Loading enquiry form…
              </div>
            }
          >
            <EnquiryFormWithParams />
          </React.Suspense>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
