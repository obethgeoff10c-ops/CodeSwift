import * as React from "react";
import { cn } from "@/lib/utils";

export interface GlassSectionProps extends React.HTMLAttributes<HTMLElement> {
  id?: string;
  index?: string;
  eyebrow?: string;
  divider?: boolean;
  containerClassName?: string;
}

export function GlassSection({
  id,
  index,
  eyebrow,
  divider = true,
  className,
  containerClassName,
  children,
  ...props
}: GlassSectionProps) {
  return (
    <section
      id={id}
      className={cn(
        "relative py-20 sm:py-28 lg:py-32 scroll-mt-24",
        divider && "border-t border-white/[0.06]",
        className
      )}
      {...props}
    >
      <div
        className={cn(
          "mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10",
          containerClassName
        )}
      >
        {(index || eyebrow) && (
          <div className="mb-8 flex items-center gap-3">
            {index && (
              <span className="inline-flex h-6 items-center rounded-md border border-blue-400/25 bg-blue-500/10 px-2 font-mono text-[0.6875rem] font-medium text-blue-300">
                {index}
              </span>
            )}
            {eyebrow && (
              <span className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-slate-400">
                {eyebrow}
              </span>
            )}
            <span
              aria-hidden="true"
              className="ml-2 h-px flex-1 bg-gradient-to-r from-white/10 to-transparent"
            />
          </div>
        )}
        {children}
      </div>
    </section>
  );
}
