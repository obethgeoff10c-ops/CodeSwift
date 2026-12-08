import Link from "next/link";
import { BRAND } from "@/lib/brand";
import { buildPageMetadata } from "@/lib/seo";
import { GlassNavbar, GradientBackground } from "@/components";
import { SiteFooter } from "@/components/home/site-footer";

export const metadata = buildPageMetadata({
  title: "Terms of Service",
  description:
    "Terms governing use of the CodeSwift website and consultancy engagements.",
  path: "/terms",
});

export default function TermsPage() {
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
            Legal Terms
          </p>
          <h1 className="font-display text-3xl font-bold text-[#111318]">
            Terms of Service
          </h1>
          <p className="text-sm leading-relaxed text-[#4B5563]">
            This website presents the capabilities, personal projects,
            prototypes, and interactive fictional-data demonstrations of{" "}
            {BRAND.name}, an independent technology consultancy.
          </p>
          <div className="space-y-3 text-sm leading-relaxed text-[#4B5563]">
            <h2 className="font-display text-lg font-bold text-[#111318]">
              Project Scope &amp; Agreements
            </h2>
            <p>
              Submitting an enquiry or booking a consultation does not create a
              binding commercial contract. All software development, AI
              automation, and consulting engagements are governed by a written
              project proposal and scope agreement signed by both parties.
            </p>
            <h2 className="font-display text-lg font-bold text-[#111318] pt-2">
              Demonstrations &amp; Sample Data
            </h2>
            <p>
              Interactive dashboards shown on the Industry Solutions and
              Portfolio pages use fictional demonstration data solely to
              illustrate system capabilities.
            </p>
          </div>
          <div className="pt-4 border-t border-black/[0.06]">
            <Link
              href="/"
              className="text-xs font-semibold text-[#111318] hover:text-[#FF6A1A]"
            >
              ← Return to Home
            </Link>
          </div>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
