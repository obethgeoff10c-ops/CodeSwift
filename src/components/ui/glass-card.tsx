"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import type { AccentTone } from "@/lib/tokens";

export interface GlassCardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "elevated" | "interactive" | "prism";
  glow?: AccentTone;
  spotlight?: boolean;
  padding?: "none" | "sm" | "md" | "lg";
}

const variantStyles: Record<NonNullable<GlassCardProps["variant"]>, string> = {
  default: "liquid-glass",
  elevated: "liquid-glass-elevated",
  interactive:
    "liquid-glass transition-all duration-300 hover:border-white/20 hover:bg-white/[0.06] hover:-translate-y-0.5 hover:shadow-[0_28px_70px_-24px_rgba(0,0,0,0.92),0_0_32px_-14px_rgba(59,130,246,0.28),inset_0_1px_0_rgba(255,255,255,0.22)]",
  prism: "liquid-glass-prism",
};

const paddingStyles: Record<NonNullable<GlassCardProps["padding"]>, string> = {
  none: "",
  sm: "p-4 sm:p-5",
  md: "p-6 sm:p-7",
  lg: "p-7 sm:p-9",
};

const glowColorMap: Record<AccentTone, string> = {
  orange: "rgba(255, 106, 26, 0.14)",
  champagne: "rgba(255, 179, 128, 0.18)",
  neutral: "rgba(17, 19, 24, 0.06)",
  blue: "rgba(255, 106, 26, 0.14)",
  violet: "rgba(255, 179, 128, 0.18)",
};

export const GlassCard = React.forwardRef<HTMLDivElement, GlassCardProps>(
  (
    {
      className,
      children,
      variant = "default",
      glow = "blue",
      spotlight = true,
      padding = "md",
      onMouseMove,
      onMouseLeave,
      ...props
    },
    ref
  ) => {
    const [coords, setCoords] = React.useState<{ x: number; y: number } | null>(null);

    const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
      if (spotlight) {
        const rect = event.currentTarget.getBoundingClientRect();
        setCoords({
          x: event.clientX - rect.left,
          y: event.clientY - rect.top,
        });
      }
      onMouseMove?.(event);
    };

    const handleMouseLeave = (event: React.MouseEvent<HTMLDivElement>) => {
      if (spotlight) setCoords(null);
      onMouseLeave?.(event);
    };

    return (
      <div
        ref={ref}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        data-cursor={variant === "interactive" ? "interactive" : undefined}
        className={cn(
          "relative overflow-hidden rounded-2xl",
          variantStyles[variant],
          paddingStyles[padding],
          className
        )}
        {...props}
      >
        {/* Realistic top specular glass rim */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-white/35 to-transparent"
        />

        {/* Dynamic mouse-tracked optical refraction */}
        {spotlight && coords && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -inset-px transition-opacity duration-300"
            style={{
              background: `radial-gradient(360px circle at ${coords.x}px ${coords.y}px, ${glowColorMap[glow]}, transparent 65%)`,
            }}
          />
        )}

        <div className="relative z-10">{children}</div>
      </div>
    );
  }
);

GlassCard.displayName = "GlassCard";
