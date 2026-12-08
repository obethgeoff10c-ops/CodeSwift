"use client";

import * as React from "react";
import dynamic from "next/dynamic";
import { useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";
import { useMediaQuery } from "@/hooks/use-media-query";
import { HeroIntelligenceFallback } from "./hero-intelligence-fallback";

const HeroIntelligenceWebGL = dynamic(() => import("./hero-intelligence-webgl"), {
  ssr: false,
  loading: () => <HeroIntelligenceFallback />,
});

export interface HeroIntelligenceStageProps {
  className?: string;
}

export function HeroIntelligenceStage({ className }: HeroIntelligenceStageProps) {
  const prefersReducedMotion = useReducedMotion();
  const isDesktop = useMediaQuery("(min-width: 768px)");
  const [webglFailed, setWebglFailed] = React.useState(false);

  const shouldRenderWebGL = isDesktop && !prefersReducedMotion && !webglFailed;

  return (
    <div className={cn("relative h-full w-full", className)}>
      {shouldRenderWebGL ? (
        <HeroIntelligenceWebGL
          className="h-full w-full"
          onError={() => setWebglFailed(true)}
        />
      ) : (
        <HeroIntelligenceFallback />
      )}
    </div>
  );
}
