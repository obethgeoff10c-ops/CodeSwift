"use client";

import * as React from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Menu, X } from "lucide-react";
import { BRAND } from "@/lib/brand";
import { cn } from "@/lib/utils";
import { BrandMark } from "@/components/brand/brand-mark";

export interface GlassNavbarProps {
  ctaLabel?: string;
  ctaHref?: string;
  rightSlot?: React.ReactNode;
}

const NAV_ITEMS = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Solutions", href: "/solutions" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export function GlassNavbar({
  ctaLabel = "Start a Project",
  ctaHref = "/contact",
  rightSlot,
}: GlassNavbarProps) {
  const [scrolled, setScrolled] = React.useState(false);
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const prefersReducedMotion = useReducedMotion();

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-3 sm:px-6">
      <nav
        aria-label="Primary"
        className={cn(
          "mx-auto flex h-15 max-w-7xl items-center justify-between rounded-full px-4 sm:px-6 transition-all duration-300",
          scrolled
            ? "border border-black/10 bg-white/88 backdrop-blur-2xl shadow-[0_14px_40px_-18px_rgba(17,19,24,0.16)]"
            : "border border-black/[0.06] bg-white/65 backdrop-blur-xl"
        )}
      >
        <Link
          href="/"
          className="inline-flex items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6A1A]/60 rounded-xl"
          aria-label={`${BRAND.name} — ${BRAND.descriptor}`}
        >
          <BrandMark variant="compact" surface="light" size="sm" interactive />
        </Link>

        {/* Center Navigation */}
        <ul className="hidden md:flex items-center gap-1">
          {NAV_ITEMS.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className="rounded-full px-3.5 py-2 text-[0.8125rem] font-medium text-[#4B5563] transition-colors hover:bg-black/[0.04] hover:text-[#111318]"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Right Controls */}
        <div className="flex items-center gap-2.5">
          {rightSlot}
          <Link
            href={ctaHref}
            className="hidden sm:inline-flex items-center gap-2 rounded-full bg-[#111318] px-4 py-2 text-xs font-medium text-white shadow-[0_10px_24px_-10px_rgba(17,19,24,0.45)] transition-all hover:bg-[#FF6A1A]"
          >
            <span>{ctaLabel}</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>

          <button
            type="button"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-black/10 bg-white/80 text-[#111318] md:hidden cursor-pointer"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -10 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="mx-auto mt-2.5 max-w-7xl overflow-hidden rounded-3xl border border-black/10 bg-white/95 p-4 backdrop-blur-2xl shadow-[0_24px_60px_-20px_rgba(17,19,24,0.2)] md:hidden"
          >
            <div className="flex flex-col gap-1">
              {NAV_ITEMS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-between rounded-2xl px-4 py-3 text-sm font-medium text-[#111318] transition-colors hover:bg-black/[0.04]"
                >
                  <span>{item.label}</span>
                  <ArrowRight className="h-3.5 w-3.5 text-[#FF6A1A]" />
                </Link>
              ))}
              <div className="mt-2 border-t border-black/[0.08] pt-3">
                <Link
                  href={ctaHref}
                  onClick={() => setMobileOpen(false)}
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-[#111318] px-5 py-3 text-sm font-medium text-white"
                >
                  {ctaLabel}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
