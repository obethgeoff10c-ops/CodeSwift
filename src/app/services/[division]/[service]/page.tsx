import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BRAND } from "@/lib/brand";
import { SITE_URL, buildPageMetadata } from "@/lib/seo";
import {
  getAllServiceParams,
  getServiceBySlugs,
} from "@/lib/services-catalog";
import { ServiceDetailView } from "@/components/services/service-detail-view";

interface ServicePageProps {
  params: Promise<{ division: string; service: string }>;
}

export function generateStaticParams() {
  return getAllServiceParams();
}

export async function generateMetadata({
  params,
}: ServicePageProps): Promise<Metadata> {
  const { division: divisionSlug, service: serviceSlug } = await params;
  const match = getServiceBySlugs(divisionSlug, serviceSlug);
  if (!match) {
    return { title: "Service Not Found" };
  }
  return buildPageMetadata({
    title: `${match.service.name} — ${match.division.title}`,
    description: `${match.service.tagline} ${match.service.description}`,
    path: `/services/${divisionSlug}/${serviceSlug}`,
  });
}

export default async function IndividualServicePage({
  params,
}: ServicePageProps) {
  const { division: divisionSlug, service: serviceSlug } = await params;
  const match = getServiceBySlugs(divisionSlug, serviceSlug);
  if (!match) {
    notFound();
  }

  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: match.service.name,
    description: match.service.description,
    serviceType: match.division.title,
    provider: {
      "@type": "ProfessionalService",
      name: BRAND.name,
      url: SITE_URL,
    },
    url: `${SITE_URL}/services/${divisionSlug}/${serviceSlug}`,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />
      <ServiceDetailView division={match.division} service={match.service} />
    </>
  );
}
