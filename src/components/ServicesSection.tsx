"use client";

import { useMemo, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  Activity,
  ArrowRight,
  Baby,
  Crown,
  Gem,
  HeartPulse,
  Layers,
  RotateCcw,
  ShieldCheck,
  ShieldMinus,
  ShieldPlus,
  Smile,
  Sparkles,
  Stethoscope,
  Sun,
  ThermometerSnowflake,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { FadeUp } from "@/components/MotionPrimitives";
import {
  SERVICE_CATEGORIES,
  SERVICES,
  type ServiceCategory,
  type ServiceIconName,
} from "@/data/clinic-data";

const SERVICE_ICON_MAP: Record<ServiceIconName, LucideIcon> = {
  ShieldMinus,
  Layers,
  Sparkles,
  Activity,
  Crown,
  Smile,
  Sun,
  ShieldPlus,
  ThermometerSnowflake,
  HeartPulse,
  ShieldCheck,
  Baby,
  Gem,
  Zap,
  Stethoscope,
};

const EDITORIAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function ServicesSection() {
  const [activeCategory, setActiveCategory] = useState<ServiceCategory>("All");
  const prefersReducedMotion = useReducedMotion();

  const categoryCounts = useMemo(() => {
    const counts: Record<ServiceCategory, number> = {
      All: SERVICES.length,
      "Preventive & General": 0,
      "Restorative & Implants": 0,
      "Cosmetic & Orthodontic": 0,
      "Specialised Care": 0,
    };

    for (const service of SERVICES) {
      counts[service.category] += 1;
    }
    return counts;
  }, []);

  const filteredServices = useMemo(() => {
    if (activeCategory === "All") {
      return SERVICES;
    }
    return SERVICES.filter((service) => service.category === activeCategory);
  }, [activeCategory]);

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="relative overflow-hidden bg-[#F8F3F5] py-20 sm:py-24 lg:py-32"
    >
      {/* Subtle decorative glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 right-0 h-72 w-72 rounded-full bg-[#E60050]/6 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 -left-16 h-72 w-72 rounded-full bg-[#8D0035]/6 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <FadeUp className="mx-auto max-w-3xl text-center">
          <p className="inline-flex items-center gap-2 rounded-full border border-[#8D0035]/15 bg-white px-4 py-1.5 text-xs font-semibold tracking-[0.2em] text-[#8D0035] uppercase">
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full bg-[#E60050]"
            />
            Our Dental Services
          </p>

          <h2
            id="services-heading"
            className="mt-5 font-serif text-3xl leading-[1.15] font-semibold tracking-tight text-[#111111] sm:text-4xl lg:text-[2.85rem]"
          >
            Complete Dental Care{" "}
            <span className="italic text-[#8D0035]">Under One Roof</span>
          </h2>

          <p className="mt-4 text-base leading-relaxed text-[#111111]/70 sm:text-lg">
            Explore our comprehensive range of preventive, restorative,
            cosmetic, orthodontic, and specialised dental treatments tailored
            for every stage of life.
          </p>
        </FadeUp>

        {/* Interactive Category Filter Tabs */}
        <FadeUp delay={0.08} className="mt-10">
          <div
            role="group"
            aria-label="Filter dental services by category"
            className="flex flex-wrap items-center justify-center gap-2.5"
          >
            {SERVICE_CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  aria-pressed={isActive}
                  className={`inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-xs font-semibold transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E60050] sm:px-5 sm:text-sm ${
                    isActive
                      ? "bg-[#8D0035] text-white shadow-[0_10px_24px_-8px_rgba(141,0,53,0.45)]"
                      : "border border-[#8D0035]/14 bg-white text-[#111111]/80 hover:border-[#E60050]/45 hover:text-[#8D0035]"
                  }`}
                >
                  <span>{category}</span>
                  <span
                    className={`rounded-full px-2 py-0.5 text-[0.7rem] font-bold ${
                      isActive
                        ? "bg-white/20 text-white"
                        : "bg-[#F8F3F5] text-[#8D0035]"
                    }`}
                  >
                    {categoryCounts[category]}
                  </span>
                </button>
              );
            })}

            {activeCategory !== "All" && (
              <button
                type="button"
                onClick={() => setActiveCategory("All")}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#E60050]/35 bg-white px-4 py-2.5 text-xs font-semibold text-[#E60050] transition-colors hover:bg-[#E60050] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8D0035] sm:text-sm"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                View All Services
              </button>
            )}
          </div>
        </FadeUp>

        {/* Services Grid */}
        <div
          key={activeCategory}
          className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6"
        >
          {filteredServices.map((service, index) => {
            const Icon = SERVICE_ICON_MAP[service.icon];

            return (
              <motion.article
                key={service.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{
                  duration: 0.45,
                  delay: prefersReducedMotion ? 0 : Math.min(index * 0.04, 0.32),
                  ease: EDITORIAL_EASE,
                }}
                className="group flex h-full flex-col justify-between rounded-3xl border border-[#8D0035]/10 bg-white p-6 shadow-[0_12px_32px_-22px_rgba(17,17,17,0.16)] transition-all duration-300 hover:-translate-y-1 hover:border-[#E60050]/45 hover:shadow-[0_22px_44px_-22px_rgba(230,0,80,0.22)] sm:p-7"
              >
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#F8F3F5] text-[#8D0035] ring-1 ring-[#8D0035]/10 transition-colors duration-300 group-hover:bg-[#E60050] group-hover:text-white group-hover:ring-[#E60050]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>

                    <span className="rounded-full bg-[#F4F4F6] px-3 py-1 font-serif text-xs font-semibold tracking-wider text-[#8D0035]">
                      {service.number}
                    </span>
                  </div>

                  <h3 className="mt-5 font-serif text-xl font-semibold text-[#111111] transition-colors group-hover:text-[#8D0035]">
                    {service.title}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-[#111111]/68">
                    {service.description}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between gap-3 border-t border-[#F4F4F6] pt-4">
                  <span className="text-[0.7rem] font-semibold tracking-[0.12em] text-[#8D0035]/80 uppercase">
                    {service.category}
                  </span>

                  <a
                    href="#contact"
                    aria-label={`Enquire about ${service.title}`}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#E60050] transition-colors hover:text-[#8D0035] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E60050]"
                  >
                    Enquire
                    <ArrowRight
                      className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </a>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
