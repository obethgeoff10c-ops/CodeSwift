import type { Metadata } from "next";
import { AboutPageView } from "@/components/about/about-page-view";

export const metadata: Metadata = {
  title: "About CodeSwift — Independent Technology Consultancy",
  description:
    "Independent thinking. Intelligent engineering. Learn about CodeSwift's philosophy, direct consultant model, technical expertise, and development approach.",
};

export default function AboutPage() {
  return <AboutPageView />;
}
