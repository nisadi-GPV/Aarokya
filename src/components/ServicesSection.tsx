"use client";

import React, { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import {
  DENTAL_SERVICES,
  SERVICE_CATEGORIES,
  type ServiceCategory,
} from "@/data/clinic-data";
import { FadeUp } from "./MotionPrimitives";

const SERVICE_CARD_BACKGROUNDS: Record<number, string> = {
  0: "/images/service%201.jpg",
  1: "/images/service%202.jpg",
  2: "/images/service%203.jpg",
  3: "/images/service%204.jpg",
  4: "/images/service%205.jpg",
  5: "/images/service%206.jpg",
  6: "/images/service%207.jpg",
  7: "/images/service%208.jpg",
  8: "/images/service%209.jpg",
  9: "/images/service%2010.jpg",
  10: "/images/service%2011.jpg",
  11: "/images/service%2012.jpg",
  12: "/images/service%2013.jpg",
  13: "/images/service%2014.jpg",
  14: "/images/service%2015.jpg",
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
      className="relative overflow-hidden bg-brand-soft py-20 sm:py-28 lg:py-32"
    >
      {/* Subtle burgundy ambient blobs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-16 h-80 w-80 rounded-full bg-brand-primary/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 bottom-16 h-80 w-80 rounded-full bg-brand-dark/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mx-auto max-w-2xl text-center">
          <FadeUp>
            <span className="inline-flex items-center gap-2 rounded-full border border-brand-primary/25 bg-white px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.22em] text-brand-primary">
              Our Treatments
            </span>
          </FadeUp>

          <FadeUp delay={0.08}>
            <h2 className="mt-5 font-serif text-3xl font-semibold tracking-tight text-brand-foreground sm:text-4xl lg:text-[2.9rem] lg:leading-[1.15]">
              Complete Dental Care{" "}
              <span className="italic text-brand-primary">Under One Roof</span>
            </h2>
          </FadeUp>

          <FadeUp delay={0.14}>
            <p className="mt-4 text-base leading-relaxed text-brand-foreground/75 sm:text-lg">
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
                  className={`rounded-full px-4 py-2 text-xs font-semibold tracking-wide transition-all duration-250 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary focus-visible:ring-offset-2 sm:px-5 sm:py-2.5 sm:text-sm ${
                    isActive
                      ? "bg-brand-primary text-white shadow-md shadow-brand-primary/25"
                      : "border border-brand-border bg-white text-brand-foreground/80 hover:border-brand-primary hover:bg-brand-warm hover:text-brand-primary"
                  }`}
                >
                  {category}{" "}
                  <span
                    className={`ml-1 text-[11px] ${
                      isActive ? "text-white/85" : "text-brand-muted"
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
            const serviceIndex = DENTAL_SERVICES.findIndex(
              (s) => s.id === service.id
            );
            const serviceNumber = String(serviceIndex + 1).padStart(2, "0");
            const backgroundImageUrl = SERVICE_CARD_BACKGROUNDS[serviceIndex];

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
                  delay: prefersReducedMotion
                    ? 0
                    : Math.min((index % 3) * 0.07, 0.21),
                  ease: [0.22, 1, 0.36, 1],
                }}
                style={{
                  backgroundImage: `url("${backgroundImageUrl}")`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                  backgroundRepeat: "no-repeat",
                }}
                className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-brand-primary/30 p-6 shadow-[0_10px_30px_-12px_rgba(82,0,35,0.22)] transition-all duration-300 hover:-translate-y-1.5 hover:border-brand-primary hover:shadow-[0_24px_44px_-16px_rgba(160,5,65,0.32)] sm:p-7"
              >
                {/* Subtle dark burgundy-charcoal gradient overlay for text readability */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-brand-deep/92 via-[#171217]/70 to-brand-deep/50 transition-opacity duration-300 group-hover:from-brand-deep/95 group-hover:via-[#171217]/65"
                />

                <div className="relative z-10">
                  {/* Top Header without Icon (Background-Image Service Cards) */}
                  <div className="flex items-center justify-between gap-3">
                    <span
                      aria-hidden="true"
                      className="h-[2px] w-8 rounded-full bg-brand-light/85 transition-all duration-300 group-hover:w-12 group-hover:bg-white"
                    />
                    <span className="rounded-full border border-white/30 bg-brand-deep/55 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-white backdrop-blur-xs">
                      {serviceNumber}
                    </span>
                  </div>

                  <h3 className="mt-5 font-serif text-xl font-semibold text-white drop-shadow-xs">
                    {service.name}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-white/90">
                    {service.shortDescription}
                  </p>
                </div>

                {/* Interactive Enquire Action */}
                <div className="relative z-10 mt-6 flex items-center justify-between gap-3 border-t border-white/20 pt-4">
                  <span className="text-[11px] font-medium text-white/85">
                    {service.category}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleEnquireClick(service.name)}
                    className="inline-flex items-center gap-1 rounded-full bg-brand-primary px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-white shadow-sm ring-1 ring-white/25 transition-colors duration-200 hover:bg-brand-dark focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-brand-deep"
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
              className="btn-brand-secondary inline-flex items-center gap-2 rounded-full px-7 py-3 text-sm font-semibold shadow-sm"
            >
              View All Services ({DENTAL_SERVICES.length})
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
