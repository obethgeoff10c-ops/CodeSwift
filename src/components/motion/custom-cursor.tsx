"use client";

import * as React from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { motionTokens } from "@/lib/tokens";
import { useMediaQuery } from "@/hooks/use-media-query";

export interface CustomCursorProps {
  enabled?: boolean;
}

export function CustomCursor({ enabled = true }: CustomCursorProps) {
  const prefersReducedMotion = useReducedMotion();
  const isDesktopPointer = useMediaQuery("(hover: hover) and (pointer: fine)");
  const [isVisible, setIsVisible] = React.useState(false);
  const [isInteractive, setIsInteractive] = React.useState(false);
  const [isPressed, setIsPressed] = React.useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);
  const ringX = useSpring(mouseX, motionTokens.spring.cursor);
  const ringY = useSpring(mouseY, motionTokens.spring.cursor);

  const active = enabled && isDesktopPointer && !prefersReducedMotion;

  React.useEffect(() => {
    if (!active) return;

    const handleMove = (event: MouseEvent) => {
      mouseX.set(event.clientX);
      mouseY.set(event.clientY);
      setIsVisible(true);

      const target = event.target as HTMLElement | null;
      const interactiveEl = target?.closest(
        'a, button, [role="button"], input, select, textarea, [data-cursor="interactive"]'
      );
      setIsInteractive(Boolean(interactiveEl));
    };

    const handleLeave = () => setIsVisible(false);
    const handleDown = () => setIsPressed(true);
    const handleUp = () => setIsPressed(false);

    window.addEventListener("mousemove", handleMove, { passive: true });
    document.addEventListener("mouseleave", handleLeave);
    window.addEventListener("mousedown", handleDown);
    window.addEventListener("mouseup", handleUp);

    return () => {
      window.removeEventListener("mousemove", handleMove);
      document.removeEventListener("mouseleave", handleLeave);
      window.removeEventListener("mousedown", handleDown);
      window.removeEventListener("mouseup", handleUp);
    };
  }, [active, mouseX, mouseY]);

  if (!active) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[100] hidden lg:block"
    >
      {/* Translucent liquid-glass outer ring */}
      <motion.div
        style={{ x: ringX, y: ringY }}
        animate={{
          opacity: isVisible ? 1 : 0,
          scale: isPressed ? 0.82 : isInteractive ? 1.55 : 1,
          borderColor: isInteractive
            ? "rgba(96, 165, 250, 0.72)"
            : "rgba(255, 255, 255, 0.28)",
          backgroundColor: isInteractive
            ? "rgba(59, 130, 246, 0.1)"
            : "rgba(255, 255, 255, 0.02)",
        }}
        transition={{ duration: 0.18, ease: "easeOut" }}
        className="fixed -left-4 -top-4 h-8 w-8 rounded-full border backdrop-blur-[2px]"
      />

      {/* Precision electric-blue micro dot */}
      <motion.div
        style={{ x: mouseX, y: mouseY }}
        animate={{
          opacity: isVisible ? 1 : 0,
          scale: isInteractive ? 0.55 : 1,
        }}
        transition={{ duration: 0.12 }}
        className="fixed -left-1 -top-1 h-2 w-2 rounded-full bg-blue-400 shadow-[0_0_12px_rgba(96,165,250,0.95)]"
      />
    </div>
  );
}
