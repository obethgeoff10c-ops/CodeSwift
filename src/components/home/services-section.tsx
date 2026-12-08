"use client";

import Link from "next/link";
import {
  ArrowUpRight,
  BarChart3,
  Bot,
  Boxes,
  Calculator,
  Globe,
  Stethoscope,
} from "lucide-react";
import { SERVICES, type ServiceItem } from "@/lib/homepage-data";
import { TOTAL_SERVICE_COUNT } from "@/lib/services-catalog";
import {
  AnimatedHeading,
  Badge,
  GlassButton,
  GlassCard,
  GlassSection,
  MagneticButton,
  SectionReveal,
} from "@/components";

const serviceDivisionSlugMap: Record<string, string> = {
  "ai-automation": "ai-automation",
  "web-development": "website-application-development",
  "data-science-ml": "machine-learning-data-science",
  "finance-billing": "finance-billing-systems",
  "clinic-systems": "clinic-business-management",
  "business-software": "clinic-business-management",
};

const iconMap: Record<ServiceItem["iconName"], React.ComponentType<{ className?: string }>> = {
  bot: Bot,
  globe: Globe,
  barChart: BarChart3,
  calculator: Calculator,
  stethoscope: Stethoscope,
  boxes: Boxes,
};

interface ServicesSectionProps {
  onSelectService?: (serviceTitle: string) => void;
}

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  return (
    <GlassSection id="services" index="02" eyebrow="Services Overview">
      <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <div className="max-w-2xl">
          <AnimatedHeading as="h2" highlight="every business.">
            Technology solutions engineered for every business.
          </AnimatedHeading>
          <p className="mt-4 text-sm leading-relaxed text-slate-400 sm:text-base">
            From intelligent AI automation to custom operational software, we
            architect end-to-end systems tailored to your growth stage.
          </p>
        </div>
        <MagneticButton strength={0.2}>
          <GlassButton asChild variant="primary" size="md">
            <Link href="/services">
              Explore All 5 Divisions ({TOTAL_SERVICE_COUNT})
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </GlassButton>
        </MagneticButton>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        {SERVICES.map((service, idx) => {
          const Icon = iconMap[service.iconName];
          return (
            <SectionReveal key={service.id} delay={idx * 0.06}>
              <GlassCard
                variant="interactive"
                glow={service.accent}
                className="flex h-full flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <span
                      className={
                        service.accent === "blue"
                          ? "inline-flex h-11 w-11 items-center justify-center rounded-xl border border-blue-400/25 bg-blue-500/12 text-blue-300 shadow-[inset_0_1px_0_rgba(255,255,255,0.2)]"
                          : "inline-flex h-11 w-11 items-center justify-center rounded-xl border border-violet-400/25 bg-violet-500/12 text-violet-300 shadow-[inset_0_1px_0_rgba(255,255,255,0.2)]"
                      }
                    >
                      <Icon className="h-5 w-5" />
                    </span>
                    <Badge variant={service.accent === "blue" ? "blue" : "violet"}>
                      {service.index}
                    </Badge>
                  </div>

                  <h3 className="mt-6 font-display text-xl font-medium text-white">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-400">
                    {service.shortDesc}
                  </p>

                  <ul className="mt-5 space-y-1.5 border-t border-white/[0.07] pt-4">
                    {service.deliverables.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-2 text-xs text-slate-300"
                      >
                        <span
                          className={
                            service.accent === "blue"
                              ? "h-1 w-1 rounded-full bg-blue-400"
                              : "h-1 w-1 rounded-full bg-violet-400"
                          }
                        />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 flex items-center justify-between gap-2 pt-2">
                  <Link
                    href={`/services#${serviceDivisionSlugMap[service.id] ?? ""}`}
                    className="group inline-flex items-center gap-1.5 text-xs font-medium text-white transition-colors hover:text-blue-300"
                  >
                    <span>Explore Division</span>
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </Link>
                  <a
                    href="#contact"
                    onClick={() => onSelectService?.(service.title)}
                    className="font-mono text-[0.6875rem] text-blue-300 transition-colors hover:text-white"
                  >
                    Inquire →
                  </a>
                </div>
              </GlassCard>
            </SectionReveal>
          );
        })}
      </div>
    </GlassSection>
  );
}
