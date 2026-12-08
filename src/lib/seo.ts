import type { Metadata } from "next";
import { BRAND } from "./brand";

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://codeswift.tech"
).replace(/\/+$/, "");

interface PageMetaOptions {
  title: string;
  description: string;
  path: string;
  noIndex?: boolean;
}

export function buildPageMetadata({
  title,
  description,
  path,
  noIndex = false,
}: PageMetaOptions): Metadata {
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  const canonicalUrl = `${SITE_URL}${normalizedPath === "/" ? "" : normalizedPath}`;

  return {
    title,
    description,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      siteName: BRAND.name,
      type: "website",
      locale: "en_US",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
    robots: noIndex
      ? { index: false, follow: false }
      : { index: true, follow: true },
  };
}

export function buildOrganizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: BRAND.name,
    description: `${BRAND.tagline} ${BRAND.identity} delivering AI automation, web applications, machine learning, billing systems, and clinic/business management software.`,
    url: SITE_URL,
    email: BRAND.email,
    areaServed: "Worldwide",
    serviceType: [
      "AI & Automation",
      "Website & Application Development",
      "Machine Learning & Data Science",
      "Finance & Billing Systems",
      "Clinic & Business Management Systems",
    ],
  };
}
