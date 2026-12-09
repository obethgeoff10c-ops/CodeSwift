"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowRight, Check, Mail } from "lucide-react";
import { BRAND } from "@/lib/brand";
import { CONTACT_CONFIG } from "@/lib/contact-config";
import { BrandMark } from "@/components";

function LinkedInIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

function GitHubIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

export function SiteFooter() {
  const [email, setEmail] = React.useState("");
  const [subscribed, setSubscribed] = React.useState(false);

  const handleSubscribe = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <footer className="relative border-t border-black/[0.07] bg-white/80 backdrop-blur-xl">
      <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <Link href="/" aria-label={BRAND.name} className="inline-block">
              <BrandMark variant="full" surface="light" size="md" interactive />
            </Link>
            <p className="mt-3 max-w-xs text-xs leading-relaxed text-[#6B7280]">
              Independent Technology Consultancy · {BRAND.descriptor}
            </p>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#111318]">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#4B5563]">
              {[
                { label: "Home", href: "/" },
                { label: "Services", href: "/services" },
                { label: "Solutions", href: "/solutions" },
                { label: "Portfolio", href: "/portfolio" },
              ].map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="transition-colors hover:text-[#FF6A1A]">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Our Services */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#111318]">
              Our Services
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#4B5563]">
              {[
                { label: "AI & Automation", href: "/services#ai-automation" },
                { label: "Web Development", href: "/services#website-application-development" },
                { label: "Data Science", href: "/services#machine-learning-data-science" },
                { label: "Business Systems", href: "/services#clinic-business-management" },
              ].map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="transition-colors hover:text-[#FF6A1A]">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div className="lg:col-span-1">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#111318]">
              Support
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#4B5563]">
              <li>
                <Link href="/about" className="hover:text-[#FF6A1A]">
                  About
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[#FF6A1A]">
                  Contact
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="hover:text-[#FF6A1A]">
                  Privacy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-[#FF6A1A]">
                  Terms
                </Link>
              </li>
            </ul>
          </div>

          {/* Stay Connected */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#111318]">
              Stay Connected
            </h3>
            <div className="mt-4 flex items-center gap-2">
              {[
                ...(CONTACT_CONFIG.linkedinUrl
                  ? [{ label: "LinkedIn", href: CONTACT_CONFIG.linkedinUrl, Icon: LinkedInIcon }]
                  : []),
                { label: "GitHub", href: "https://github.com/obethgeoff10c-ops", Icon: GitHubIcon },
                { label: "Email", href: `mailto:${BRAND.email}`, Icon: Mail },
              ].map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                  aria-label={label}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#111318] text-white transition-colors hover:bg-[#FF6A1A]"
                >
                  <Icon className="h-3.5 w-3.5" />
                </a>
              ))}
            </div>

            {subscribed ? (
              <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-50 px-3.5 py-2 text-xs text-emerald-700">
                <Check className="h-3.5 w-3.5" />
                Subscribed!
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="mt-4 flex items-center rounded-full border border-black/10 bg-[#FAF8F5] p-1">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  aria-label="Email address"
                  className="min-w-0 flex-1 bg-transparent px-3 py-1.5 text-xs text-[#111318] placeholder:text-[#9CA3AF] focus:outline-none"
                />
                <button
                  type="submit"
                  aria-label="Subscribe"
                  className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#FF6A1A] text-white transition-transform hover:scale-105 cursor-pointer"
                >
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </form>
            )}
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-black/[0.06] pt-6 sm:flex-row sm:items-center">
          <p className="text-xs text-[#6B7280]">
            © 2026 {BRAND.name}. All rights reserved.
          </p>
          <p className="text-xs text-[#6B7280]">
            {BRAND.descriptor} —
          </p>
        </div>
      </div>
    </footer>
  );
}
