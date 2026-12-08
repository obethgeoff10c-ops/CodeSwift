"use client";

import * as React from "react";
import dynamic from "next/dynamic";
import { useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";
import { useMediaQuery } from "@/hooks/use-media-query";
import type { DivisionVisualVariant } from "@/lib/services-catalog";
import { DivisionVisualFallback } from "./division-visual-fallback";

const DivisionVisualWebGL = dynamic(() => import("./division-visual-webgl"), {
  ssr: false,
});

export interface DivisionVisualStageProps {
  variant: DivisionVisualVariant;
  className?: string;
}

export function DivisionVisualStage({
  variant,
  className,
}: DivisionVisualStageProps) {
  const prefersReducedMotion = useReducedMotion();
  const isDesktop = useMediaQuery("(min-width: 768px)");
  const [failed, setFailed] = React.useState(false);

  const shouldRenderWebGL = isDesktop && !prefersReducedMotion && !failed;

  return (
    <div className={cn("relative h-full w-full", className)}>
      {shouldRenderWebGL ? (
        <DivisionVisualWebGL
          variant={variant}
          className="h-full w-full"
          onError={() => setFailed(true)}
        />
      ) : (
        <DivisionVisualFallback variant={variant} />
      )}
    </div>
  );
}
