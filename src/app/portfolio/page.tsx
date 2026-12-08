import type { Metadata } from "next";
import { PortfolioHub } from "@/components/portfolio/portfolio-hub";

export const metadata: Metadata = {
  title: "Portfolio & Case Studies — CodeSwift",
  description:
    "Explore CodeSwift's personal engineering projects, prototypes, and interactive software demonstrations across AI, Machine Learning, Web Development, and Business Systems.",
};

export default function PortfolioPage() {
  return <PortfolioHub />;
}
