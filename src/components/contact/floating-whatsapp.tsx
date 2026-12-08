"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Check, Copy, MessageCircle, X } from "lucide-react";
import {
  buildWhatsAppGreeting,
  getWhatsAppUrl,
} from "@/lib/contact-config";

function inferServiceFromPath(pathname: string): string | undefined {
  if (!pathname) return undefined;
  const parts = pathname.split("/").filter(Boolean);
  if (parts[0] === "services" && parts[2]) {
    return parts[2]
      .split("-")
      .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
      .join(" ");
  }
  if (parts[0] === "portfolio" && parts[1]) {
    return parts[1]
      .split("-")
      .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
      .join(" ");
  }
  return undefined;
}

export function FloatingWhatsApp() {
  const pathname = usePathname();
  const [openFallback, setOpenFallback] = React.useState(false);
  const [copied, setCopied] = React.useState(false);

  const inferredService = inferServiceFromPath(pathname);
  const whatsappUrl = getWhatsAppUrl(inferredService);
  const greeting = buildWhatsAppGreeting(inferredService);

  const handleCopy = () => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(greeting).catch(() => {});
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  if (whatsappUrl) {
    return (
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with CodeSwift on WhatsApp"
        className="fixed bottom-5 right-5 z-50 inline-flex items-center gap-2.5 rounded-full bg-[#111318] px-4 py-3 text-xs font-semibold text-white shadow-[0_18px_40px_-10px_rgba(17,19,24,0.55)] ring-1 ring-white/15 transition-all hover:scale-105 hover:bg-[#25D366] hover:text-[#111318] sm:px-5"
      >
        <MessageCircle className="h-4.5 w-4.5 shrink-0" />
        <span className="hidden sm:inline">WhatsApp</span>
      </a>
    );
  }

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end">
      {openFallback && (
        <div className="mb-3 w-80 max-w-[calc(100vw-2.5rem)] rounded-2xl border border-black/10 bg-white/95 p-4 shadow-[0_24px_60px_-18px_rgba(17,19,24,0.28)] backdrop-blur-xl">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#111318]">
              <MessageCircle className="h-4 w-4 text-[#FF6A1A]" />
              WhatsApp Quick Message
            </span>
            <button
              type="button"
              onClick={() => setOpenFallback(false)}
              aria-label="Close WhatsApp panel"
              className="rounded-full p-1 text-[#6B7280] hover:bg-black/5 hover:text-[#111318] cursor-pointer"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>

          <p className="mt-2 text-[0.6875rem] leading-relaxed text-[#6B7280]">
            WhatsApp direct launch activates automatically once{" "}
            <code className="font-mono text-[#111318]">NEXT_PUBLIC_WHATSAPP_NUMBER</code>{" "}
            is set in <code className="font-mono text-[#111318]">.env.local</code>.
          </p>

          <div className="mt-2.5 rounded-xl border border-black/[0.06] bg-[#FAF8F5] p-2.5 text-[0.6875rem] text-[#111318]">
            “{greeting}”
          </div>

          <div className="mt-3 flex items-center gap-2">
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full border border-black/10 bg-white px-3 py-1.5 text-[0.6875rem] font-semibold text-[#111318] hover:border-[#FF6A1A] cursor-pointer"
            >
              {copied ? <Check className="h-3 w-3 text-emerald-600" /> : <Copy className="h-3 w-3" />}
              {copied ? "Copied" : "Copy Greeting"}
            </button>
            <Link
              href="/contact#enquiry"
              onClick={() => setOpenFallback(false)}
              className="inline-flex flex-1 items-center justify-center rounded-full bg-[#FF6A1A] px-3 py-1.5 text-[0.6875rem] font-semibold text-white hover:bg-[#E85507]"
            >
              Enquiry Form
            </Link>
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpenFallback((v) => !v)}
        aria-label="WhatsApp contact options"
        aria-expanded={openFallback}
        className="inline-flex items-center gap-2.5 rounded-full bg-[#111318] px-4 py-3 text-xs font-semibold text-white shadow-[0_18px_40px_-10px_rgba(17,19,24,0.55)] ring-1 ring-white/15 transition-all hover:scale-105 hover:bg-[#FF6A1A] cursor-pointer sm:px-5"
      >
        <MessageCircle className="h-4.5 w-4.5 shrink-0" />
        <span className="hidden sm:inline">WhatsApp</span>
      </button>
    </div>
  );
}
