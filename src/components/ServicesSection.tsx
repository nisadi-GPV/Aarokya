"use client";

import React, { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  Activity,
  ArrowUpRight,
  Baby,
  Crown,
  Gem,
  HeartPulse,
  Layers,
  Scissors,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  Stethoscope,
  Sun,
  ThermometerSnowflake,
  Wrench,
  Zap,
} from "lucide-react";
import {
  DENTAL_SERVICES,
  SERVICE_CATEGORIES,
  type ServiceCategory,
  type ServiceIconKey,
} from "@/data/clinic-data";
import { FadeUp } from "./MotionPrimitives";

const SERVICE_ICONS: Record<
  ServiceIconKey,
  React.ComponentType<{ className?: string; "aria-hidden"?: boolean }>
> = {
  scissors: Scissors,
  "shield-check": ShieldCheck,
  sparkles: Sparkles,
  activity: Activity,
  crown: Crown,
  "sliders-horizontal": SlidersHorizontal,
  sun: Sun,
  layers: Layers,
  "thermometer-snowflake": ThermometerSnowflake,
  "heart-pulse": HeartPulse,
  wrench: Wrench,
  baby: Baby,
  gem: Gem,
  zap: Zap,
  stethoscope: Stethoscope,
};

interface ServicesSectionProps {
  onSelectTreatment?: (treatmentName: string) => void;
}

export function ServicesSection({ onSelectTreatment }: ServicesSectionProps) {
  const [activeCategory, setActiveCategory] = useState<ServiceCategory>("All");
  const prefersReducedMotion = useReducedMotion();

  const visibleServices =
    activeCategory === "All"
      ? DENTAL_SERVICES
      : DENTAL_SERVICES.filter((s) => s.category === activeCategory);

  const handleEnquireClick = (serviceName: string) => {
    onSelectTreatment?.(serviceName);
    const contactEl = document.getElementById("contact");
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="services"
      className="relative overflow-hidden bg-[#F8F3F5] py-20 sm:py-28 lg:py-32"
    >
      {/* Subtle soft decorative blobs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-16 h-80 w-80 rounded-full bg-[#E60050]/6 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 bottom-16 h-80 w-80 rounded-full bg-[#8D0035]/6 blur-3xl"
      />

      <div className="relative mx-auto max-w-[1680px] px-3 sm:px-5 lg:px-10 xl:px-12">
        {/* Section Header */}
        <div className="mx-auto max-w-2xl text-center">
          <FadeUp>
            <span className="inline-flex items-center gap-2 rounded-full border border-[#E60050]/20 bg-white px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.22em] text-[#E60050]">
              Our Treatments
            </span>
          </FadeUp>

          <FadeUp delay={0.08}>
            <h2 className="mt-5 font-serif text-3xl font-semibold tracking-tight text-[#111111] sm:text-4xl lg:text-[2.9rem] lg:leading-[1.15]">
              Complete Dental Care{" "}
              <span className="italic text-[#8D0035]">Under One Roof</span>
            </h2>
          </FadeUp>

          <FadeUp delay={0.14}>
            <p className="mt-4 text-base leading-relaxed text-[#111111]/72 sm:text-lg">
              Explore our range of dental treatments designed to care for your
              smile.
            </p>
          </FadeUp>
        </div>

        {/* Category Filter Tabs (shows all 15 by default) */}
        <FadeUp delay={0.18}>
          <div
            role="tablist"
            aria-label="Filter dental services by category"
            className="mt-10 flex flex-wrap items-center justify-center gap-2.5"
          >
            {SERVICE_CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              const count =
                category === "All"
                  ? DENTAL_SERVICES.length
                  : DENTAL_SERVICES.filter((s) => s.category === category)
                      .length;

              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`rounded-full px-4 py-2 text-xs font-semibold tracking-wide transition-all duration-250 sm:px-5 sm:py-2.5 sm:text-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E60050] focus-visible:ring-offset-2 ${
                    isActive
                      ? "bg-[#8D0035] text-white shadow-md shadow-[#8D0035]/20"
                      : "border border-[#111111]/8 bg-white text-[#111111]/75 hover:border-[#E60050]/40 hover:text-[#E60050]"
                  }`}
                >
                  {category}{" "}
                  <span
                    className={`ml-1 text-[11px] ${
                      isActive ? "text-white/80" : "text-[#111111]/45"
                    }`}
                  >
                    ({count})
                  </span>
                </button>
              );
            })}
          </div>
        </FadeUp>

        {/* Responsive 15-Service Grid: 3 columns on desktop, 2 on tablet, 1 on small mobile */}
        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {visibleServices.map((service, index) => {
            const IconComponent = SERVICE_ICONS[service.icon];

            return (
              <motion.article
                key={service.id}
                layout={!prefersReducedMotion}
                initial={
                  prefersReducedMotion ? false : { opacity: 0, y: 24 }
                }
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{
                  duration: 0.5,
                  delay: prefersReducedMotion ? 0 : Math.min((index % 3) * 0.07, 0.21),
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group relative flex flex-col justify-between rounded-2xl border border-[#111111]/6 bg-white p-6 shadow-[0_8px_28px_-12px_rgba(17,17,17,0.08)] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#E60050]/55 hover:shadow-[0_22px_40px_-16px_rgba(230,0,80,0.18)] sm:p-7"
              >
                <div>
                  <div className="flex items-start justify-between gap-4">
                    {/* Pink Icon Background */}
                    <div className="flex h-13 w-13 shrink-0 items-center justify-center rounded-2xl bg-[#E60050]/10 text-[#E60050] transition-all duration-300 group-hover:scale-105 group-hover:bg-[#E60050] group-hover:text-white group-hover:shadow-md group-hover:shadow-[#E60050]/25">
                      <IconComponent className="h-6 w-6" aria-hidden={true} />
                    </div>

                    <span className="rounded-full bg-[#F8F3F5] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#8D0035]/80">
                      {String(
                        DENTAL_SERVICES.findIndex((s) => s.id === service.id) +
                          1
                      ).padStart(2, "0")}
                    </span>
                  </div>

                  <h3 className="mt-5 font-serif text-xl font-semibold text-[#111111] transition-colors duration-200 group-hover:text-[#8D0035]">
                    {service.name}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-[#111111]/68">
                    {service.shortDescription}
                  </p>
                </div>

                {/* Interactive Enquire Action */}
                <div className="mt-6 flex items-center justify-between border-t border-[#F4F4F6] pt-4">
                  <span className="text-[11px] font-medium text-[#111111]/45">
                    {service.category}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleEnquireClick(service.name)}
                    className="inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-[0.14em] text-[#E60050] transition-colors hover:text-[#8D0035] focus:outline-none focus-visible:underline"
                  >
                    <span>Enquire</span>
                    <ArrowUpRight
                      className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Reset filter prompt if user filtered */}
        {activeCategory !== "All" && (
          <div className="mt-10 text-center">
            <button
              type="button"
              onClick={() => setActiveCategory("All")}
              className="inline-flex items-center gap-2 rounded-full border border-[#8D0035]/25 bg-white px-7 py-3 text-sm font-semibold text-[#8D0035] shadow-sm transition-all hover:border-[#E60050] hover:bg-[#E60050] hover:text-white"
            >
              View All Services ({DENTAL_SERVICES.length})
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
