import Link from "next/link";
import { BRAND } from "@/lib/brand";
import { buildPageMetadata } from "@/lib/seo";
import { GlassNavbar, GradientBackground } from "@/components";
import { SiteFooter } from "@/components/home/site-footer";

export const metadata = buildPageMetadata({
  title: "Privacy Policy",
  description:
    "How CodeSwift collects, protects, and uses client enquiry information.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <div className="relative min-h-screen overflow-x-clip">
      <GradientBackground />
      <GlassNavbar />

      <main
        id="main-content"
        className="mx-auto max-w-3xl px-5 pt-32 pb-20 sm:px-8"
      >
        <div className="rounded-[2rem] border border-black/[0.08] bg-white/90 p-7 sm:p-10 shadow-sm space-y-6">
          <p className="font-mono text-xs uppercase tracking-wider text-[#FF6A1A]">
            Privacy &amp; Data Protection
          </p>
          <h1 className="font-display text-3xl font-bold text-[#111318]">
            Privacy Policy
          </h1>
          <p className="text-sm leading-relaxed text-[#4B5563]">
            {BRAND.name} respects your privacy. Information submitted through
            our Project Enquiry Form—including your name, email address, phone
            number, business name, and project description—is used solely to
            evaluate your request and communicate directly with you regarding
            your project.
          </p>
          <div className="space-y-3 text-sm leading-relaxed text-[#4B5563]">
            <h2 className="font-display text-lg font-bold text-[#111318]">
              How We Protect Your Data
            </h2>
            <p>
              Enquiry records are stored in a Row-Level Security protected
              PostgreSQL database accessible only to the authenticated
              administrator of {BRAND.name}. We never sell, rent, or distribute
              client contact details to third-party marketers.
            </p>
            <h2 className="font-display text-lg font-bold text-[#111318] pt-2">
              Data Deletion &amp; Requests
            </h2>
            <p>
              You may request access to, correction of, or deletion of your
              enquiry data at any time by emailing{" "}
              <a
                href={`mailto:${BRAND.email}`}
                className="font-semibold text-[#FF6A1A] underline"
              >
                {BRAND.email}
              </a>
              .
            </p>
          </div>
          <div className="pt-4 border-t border-black/[0.06]">
            <Link
              href="/contact"
              className="text-xs font-semibold text-[#111318] hover:text-[#FF6A1A]"
            >
              ← Return to Contact Page
            </Link>
          </div>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
