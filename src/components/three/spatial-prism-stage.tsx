"use client";

import * as React from "react";
import dynamic from "next/dynamic";
import { useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";
import { useMediaQuery } from "@/hooks/use-media-query";
import { SpatialPrismFallback } from "./spatial-prism-fallback";

const SpatialPrismWebGL = dynamic(() => import("./spatial-prism-webgl"), {
  ssr: false,
  loading: () => <SpatialPrismFallback label="Initializing Spatial Engine" />,
});

export interface SpatialPrismStageProps {
  className?: string;
  interactive?: boolean;
  /** Optional override for design-system inspection */
  mode?: "auto" | "webgl" | "fallback";
}

export function SpatialPrismStage({
  className,
  interactive = true,
  mode = "auto",
}: SpatialPrismStageProps) {
  const prefersReducedMotion = useReducedMotion();
  const isDesktop = useMediaQuery("(min-width: 768px)");
  const [webglFailed, setWebglFailed] = React.useState(false);

  const shouldRenderWebGL =
    !webglFailed &&
    !prefersReducedMotion &&
    (mode === "webgl" || (mode === "auto" && isDesktop));

  const fallbackLabel = prefersReducedMotion
    ? "Reduced-Motion Fallback"
    : webglFailed
      ? "WebGL Unavailable Fallback"
      : mode === "fallback"
        ? "Mobile / Low-Power Fallback"
        : "Mobile-Optimized Fallback";

  return (
    <div className={cn("relative h-full w-full", className)}>
      {shouldRenderWebGL ? (
        <SpatialPrismWebGL
          className="h-full w-full"
          interactive={interactive}
          onError={() => setWebglFailed(true)}
        />
      ) : (
        <SpatialPrismFallback label={fallbackLabel} />
      )}
    </div>
  );
}
