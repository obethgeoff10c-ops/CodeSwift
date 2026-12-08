"use client";

import * as React from "react";
import dynamic from "next/dynamic";
import { useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";
import { useMediaQuery } from "@/hooks/use-media-query";
import { IntersectionFallback } from "./intersection-fallback";

const IntersectionWebGL = dynamic(() => import("./intersection-webgl"), {
  ssr: false,
  loading: () => <IntersectionFallback />,
});

export interface IntersectionStageProps {
  className?: string;
}

export function IntersectionStage({ className }: IntersectionStageProps) {
  const prefersReducedMotion = useReducedMotion();
  const isDesktop = useMediaQuery("(min-width: 768px)");
  const [failed, setFailed] = React.useState(false);

  const shouldRenderWebGL = isDesktop && !prefersReducedMotion && !failed;

  return (
    <div className={cn("relative h-full w-full", className)}>
      {shouldRenderWebGL ? (
        <>
          <IntersectionWebGL
            className="h-full w-full"
            onError={() => setFailed(true)}
          />
          <div className="pointer-events-none absolute bottom-4 left-1/2 flex -translate-x-1/2 items-center gap-2 rounded-full border border-black/[0.08] bg-white/85 px-3.5 py-1.5 text-[0.6875rem] font-semibold text-[#111318] shadow-sm backdrop-blur-md">
            <span>Business</span>
            <span className="text-[#FF6A1A]">×</span>
            <span>Software</span>
            <span className="text-[#FF6A1A]">×</span>
            <span className="text-[#FF6A1A]">Intelligence</span>
          </div>
        </>
      ) : (
        <IntersectionFallback />
      )}
    </div>
  );
}
