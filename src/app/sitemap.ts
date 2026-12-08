import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";
import { getAllServiceParams } from "@/lib/services-catalog";
import { PORTFOLIO_PROJECTS } from "@/lib/portfolio-data";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    { path: "", priority: 1.0, changeFrequency: "weekly" as const },
    { path: "/services", priority: 0.9, changeFrequency: "weekly" as const },
    { path: "/solutions", priority: 0.9, changeFrequency: "weekly" as const },
    { path: "/portfolio", priority: 0.85, changeFrequency: "weekly" as const },
    { path: "/about", priority: 0.8, changeFrequency: "monthly" as const },
    { path: "/contact", priority: 0.9, changeFrequency: "monthly" as const },
    { path: "/privacy", priority: 0.3, changeFrequency: "yearly" as const },
    { path: "/terms", priority: 0.3, changeFrequency: "yearly" as const },
  ].map((r) => ({
    url: `${SITE_URL}${r.path}`,
    changeFrequency: r.changeFrequency,
    priority: r.priority,
  }));

  const serviceRoutes = getAllServiceParams().map(({ division, service }) => ({
    url: `${SITE_URL}/services/${division}/${service}`,
    changeFrequency: "monthly" as const,
    priority: 0.75,
  }));

  const portfolioRoutes = PORTFOLIO_PROJECTS.map((project) => ({
    url: `${SITE_URL}/portfolio/${project.slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.75,
  }));

  return [...staticRoutes, ...serviceRoutes, ...portfolioRoutes];
}
