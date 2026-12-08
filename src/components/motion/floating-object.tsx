"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";
import { motionTokens } from "@/lib/tokens";

export interface FloatingObjectProps {
  children: React.ReactNode;
  className?: string;
  amplitude?: number;
  duration?: number;
  delay?: number;
  rotate?: number;
}

export function FloatingObject({
  children,
  className,
  amplitude = 10,
  duration = 6,
  delay = 0,
  rotate = 1.5,
}: FloatingObjectProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={cn("relative", className)}>{children}</div>;
  }

  return (
    <motion.div
      className={cn("relative will-change-transform", className)}
      animate={{
        y: [0, -amplitude, 0],
        rotate: [-rotate * 0.5, rotate * 0.5, -rotate * 0.5],
      }}
      transition={{
        duration,
        delay,
        repeat: Infinity,
        repeatType: "mirror",
        ease: motionTokens.easing.ambient,
      }}
    >
      {children}
    </motion.div>
  );
}
