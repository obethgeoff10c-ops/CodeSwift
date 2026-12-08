import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Space_Grotesk } from "next/font/google";
import { BRAND } from "@/lib/brand";
import { SITE_URL, buildOrganizationJsonLd } from "@/lib/seo";
import { FloatingWhatsApp } from "@/components/contact/floating-whatsapp";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${BRAND.name} — ${BRAND.descriptor}`,
    template: `%s | ${BRAND.name}`,
  },
  description: `${BRAND.tagline} ${BRAND.identity} engineering AI automation, web applications, machine learning, billing systems, and clinic/business management software.`,
  alternates: {
    canonical: SITE_URL,
  },
  openGraph: {
    title: `${BRAND.name} — ${BRAND.descriptor}`,
    description: `${BRAND.tagline} Independent technology consultancy engineering AI automation, web platforms, and bespoke business software.`,
    url: SITE_URL,
    siteName: BRAND.name,
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: `${BRAND.name} — ${BRAND.descriptor}`,
    description: `${BRAND.tagline} Independent technology consultancy for startups, clinics, retail, SMEs, and enterprises.`,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#FAF8F5",
  colorScheme: "light",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const orgJsonLd = buildOrganizationJsonLd();

  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${spaceGrotesk.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-[#FAF8F5] text-[#111318] flex flex-col selection:bg-orange-500/20 selection:text-[#111318]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[120] focus:rounded-full focus:bg-[#111318] focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-white focus:shadow-lg"
        >
          Skip to main content
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
        {children}
        <FloatingWhatsApp />
      </body>
    </html>
  );
}
