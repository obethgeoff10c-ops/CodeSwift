"use client";

import * as React from "react";
import dynamic from "next/dynamic";
import { useReducedMotion } from "framer-motion";
import { useMediaQuery } from "@/hooks/use-media-query";

const HeroRibbonWebGL = dynamic(() => import("./hero-ribbon-webgl"), {
  ssr: false,
});

export function HeroRibbonStage({ className }: { className?: string }) {
  const prefersReducedMotion = useReducedMotion();
  const isDesktop = useMediaQuery("(min-width: 768px)");
  const [failed, setFailed] = React.useState(false);

  if (!isDesktop || prefersReducedMotion || failed) {
    return null;
  }

  return (
    <HeroRibbonWebGL
      className={className}
      onError={() => setFailed(true)}
    />
  );
}
