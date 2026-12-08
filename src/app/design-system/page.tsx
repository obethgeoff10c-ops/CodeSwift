import type { Metadata } from "next";
import { BrandFoundationShowcase } from "@/components/showcase/brand-foundation-showcase";

export const metadata: Metadata = {
  title: "Design System — CodeSwift",
  description:
    "Interactive liquid-glass design tokens, Swiss typography, reusable UI primitives, and procedural 3D spatial architecture for CodeSwift.",
};

export default function DesignSystemPage() {
  return <BrandFoundationShowcase />;
}
