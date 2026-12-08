import type { Metadata } from "next";
import { SolutionsHub } from "@/components/solutions/solutions-hub";

export const metadata: Metadata = {
  title: "Industry Solutions & Interactive Demos — CodeSwift",
  description:
    "Explore tailored technology solutions and interactive fictional-data demonstrations for Healthcare & Clinics, Retail & Commerce, Startups, Professional Services, SMBs, and Enterprises.",
};

export default function SolutionsPage() {
  return <SolutionsHub />;
}
