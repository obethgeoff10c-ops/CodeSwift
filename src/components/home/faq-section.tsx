"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Plus } from "lucide-react";
import { FAQ_ITEMS } from "@/lib/homepage-data";
import { motionTokens } from "@/lib/tokens";
import { cn } from "@/lib/utils";
import {
  AnimatedHeading,
  GlassButton,
  GlassSection,
  SectionReveal,
} from "@/components";

export function FaqSection() {
  const [openId, setOpenId] = React.useState<string | null>(FAQ_ITEMS[0].id);
  const prefersReducedMotion = useReducedMotion();

  return (
    <GlassSection id="faq" index="08" eyebrow="Frequently Asked Questions">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <AnimatedHeading as="h2" highlight="before we build.">
            Clear answers before we build.
          </AnimatedHeading>
          <p className="mt-4 text-sm leading-relaxed text-slate-400 sm:text-base">
            Straightforward details on timelines, AI integrations, intellectual
            property, and how we partner with teams of every size.
          </p>
          <div className="mt-7">
            <GlassButton asChild variant="outline" size="md">
              <a href="#contact">
                Ask a Specific Question
                <ArrowUpRight className="h-4 w-4 text-blue-300" />
              </a>
            </GlassButton>
          </div>
        </div>

        <div className="lg:col-span-7 flex flex-col gap-3">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openId === item.id;
            const panelId = `${item.id}-panel`;
            return (
              <SectionReveal key={item.id} delay={idx * 0.05}>
                <div
                  className={cn(
                    "overflow-hidden rounded-2xl border transition-all duration-300",
                    isOpen
                      ? "border-blue-400/35 bg-white/[0.055] backdrop-blur-xl shadow-[0_18px_45px_-20px_rgba(59,130,246,0.35),inset_0_1px_0_rgba(255,255,255,0.18)]"
                      : "border-white/[0.08] bg-white/[0.025] hover:border-white/15 hover:bg-white/[0.04]"
                  )}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenId(isOpen ? null : item.id)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left cursor-pointer sm:px-6"
                  >
                    <span className="font-display text-base font-medium text-white sm:text-[1.0625rem]">
                      {item.question}
                    </span>
                    <span
                      className={cn(
                        "inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/12 bg-white/[0.04] text-slate-300 transition-transform duration-300",
                        isOpen && "rotate-45 border-blue-400/40 bg-blue-500/15 text-blue-300"
                      )}
                    >
                      <Plus className="h-4 w-4" />
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={panelId}
                        initial={
                          prefersReducedMotion
                            ? { opacity: 1 }
                            : { height: 0, opacity: 0 }
                        }
                        animate={
                          prefersReducedMotion
                            ? { opacity: 1 }
                            : { height: "auto", opacity: 1 }
                        }
                        exit={
                          prefersReducedMotion
                            ? { opacity: 0 }
                            : { height: 0, opacity: 0 }
                        }
                        transition={{
                          duration: motionTokens.duration.fast,
                          ease: motionTokens.easing.fluid,
                        }}
                      >
                        <div className="border-t border-white/[0.06] px-5 pb-5 pt-4 text-sm leading-relaxed text-slate-300 sm:px-6">
                          {item.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </SectionReveal>
            );
          })}
        </div>
      </div>
    </GlassSection>
  );
}
