"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";
import { motionTokens } from "@/lib/tokens";

export interface AnimatedHeadingProps {
  as?: "h1" | "h2" | "h3";
  children: React.ReactNode;
  highlight?: string;
  className?: string;
  delay?: number;
}

const sizeStyles: Record<NonNullable<AnimatedHeadingProps["as"]>, string> = {
  h1: "font-display text-[clamp(2.5rem,5.6vw,5rem)] font-semibold leading-[0.98] tracking-[-0.04em] text-white",
  h2: "font-display text-[clamp(1.9rem,3.8vw,3.25rem)] font-semibold leading-[1.06] tracking-[-0.035em] text-white",
  h3: "font-display text-[clamp(1.3rem,2.1vw,1.75rem)] font-medium leading-[1.2] tracking-[-0.02em] text-white",
};

export function AnimatedHeading({
  as = "h2",
  children,
  highlight,
  className,
  delay = 0,
}: AnimatedHeadingProps) {
  const prefersReducedMotion = useReducedMotion();
  const Tag = as;

  const renderContent = () => {
    if (typeof children !== "string" || !highlight) {
      return children;
    }

    const index = children.indexOf(highlight);
    if (index === -1) return children;

    const before = children.slice(0, index);
    const after = children.slice(index + highlight.length);

    return (
      <>
        {before}
        <span className="text-gradient-prism">{highlight}</span>
        {after}
      </>
    );
  };

  if (prefersReducedMotion) {
    return <Tag className={cn(sizeStyles[as], className)}>{renderContent()}</Tag>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{
        duration: motionTokens.duration.base,
        delay,
        ease: motionTokens.easing.fluid,
      }}
    >
      <Tag className={cn(sizeStyles[as], className)}>{renderContent()}</Tag>
    </motion.div>
  );
}
