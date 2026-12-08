import type { Metadata } from "next";
import { ServicesHub } from "@/components/services/services-hub";

export const metadata: Metadata = {
  title: "Services & Capabilities — CodeSwift",
  description:
    "Explore CodeSwift's five custom technology divisions: AI & Automation, Website & Application Development, Machine Learning & Data Science, Finance & Billing Systems, and Clinic & Business Management Systems.",
};

export default function ServicesPage() {
  return <ServicesHub />;
}
