"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { LayoutGrid, Sparkles, UserCheck, Users } from "lucide-react";
import { WHY_CHOOSE_FEATURES, type WhyChooseFeature } from "@/data/clinic-data";
import { FadeUp, ParallaxFrame } from "./MotionPrimitives";

const FEATURE_ICONS: Record<
  WhyChooseFeature["icon"],
  React.ComponentType<{ className?: string; "aria-hidden"?: boolean }>
> = {
  grid: LayoutGrid,
  "user-check": UserCheck,
  sparkles: Sparkles,
  users: Users,
};

export function WhyChooseSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="why-choose-us"
      className="relative overflow-hidden bg-gradient-to-b from-brand-warm via-white to-brand-soft/45 pt-20 pb-10 sm:pt-28 sm:pb-12 lg:pt-32 lg:pb-14"
    >
      <div className="mx-auto max-w-[1680px] px-3 sm:px-5 lg:px-10 xl:px-12">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Heading + Four Feature Cards */}
          <div className="lg:col-span-7">
            <FadeUp>
              <div className="inline-flex items-center gap-3">
                <span className="h-[2px] w-10 rounded-full bg-brand-primary" />
                <span className="text-xs font-semibold uppercase tracking-[0.24em] text-brand-primary">
                  Why Choose Aarokya Dental Care?
                </span>
              </div>
            </FadeUp>

            <FadeUp delay={0.08}>
              <h2 className="mt-5 font-serif text-3xl font-semibold leading-[1.15] tracking-tight text-brand-foreground sm:text-4xl lg:text-[2.9rem]">
                Your Dental Health{" "}
                <span className="italic text-brand-primary">Matters to Us.</span>
              </h2>
            </FadeUp>

            <FadeUp delay={0.14}>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-brand-foreground/75">
                We focus on clear communication, gentle care, and practical
                treatment options tailored to every stage of life.
              </p>
            </FadeUp>

            {/* 4 Refined Feature Cards */}
            <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2">
              {WHY_CHOOSE_FEATURES.map((feature, index) => {
                const Icon = FEATURE_ICONS[feature.icon];

                return (
                  <motion.div
                    key={feature.id}
                    initial={
                      prefersReducedMotion ? false : { opacity: 0, y: 22 }
                    }
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{
                      duration: 0.55,
                      delay: prefersReducedMotion ? 0 : index * 0.08,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="group relative rounded-2xl border border-brand-border bg-brand-soft/80 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-brand-primary hover:bg-white hover:shadow-[0_20px_40px_-18px_rgba(160,5,65,0.22)]"
                  >
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white text-brand-primary shadow-sm ring-1 ring-brand-primary/20 transition-all duration-300 group-hover:bg-brand-primary group-hover:text-white group-hover:ring-brand-primary">
                      <Icon className="h-5 w-5" aria-hidden={true} />
                    </div>

                    <h3 className="mt-5 font-serif text-xl font-semibold text-brand-foreground transition-colors group-hover:text-brand-primary">
                      {feature.title}
                    </h3>

                    <p className="mt-2.5 text-sm leading-relaxed text-brand-muted">
                      {feature.description}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Right Column: Modern Dental Clinic Interior with Parallax */}
          <FadeUp delay={0.12} className="relative lg:col-span-5">
            {/* Burgundy accent shape behind clinic photo */}
            <div
              aria-hidden="true"
              className="absolute -right-4 -top-4 hidden h-full w-full rounded-[2.5rem] border border-brand-primary/20 bg-gradient-to-br from-brand-primary/18 via-brand-soft to-transparent sm:block"
            />
            <div
              aria-hidden="true"
              className="animate-float-slow absolute -bottom-6 -left-6 hidden h-28 w-28 rounded-full bg-brand-primary/18 blur-2xl sm:block"
            />

            <ParallaxFrame
              src="/images/why-choose-clinic.jpg"
              alt="Clean modern dental treatment suite at Aarokya Dental Care"
              sizes="(max-width: 1024px) 100vw, 42vw"
              offset={34}
              className="relative aspect-[4/5] w-full rounded-[2rem] bg-brand-soft shadow-[0_28px_65px_-20px_rgba(82,0,35,0.24)] ring-1 ring-brand-primary/15 lg:rounded-[2.5rem]"
            />

            {/* Tasteful floating caption card */}
            <div className="relative z-10 -mt-10 ml-5 mr-5 rounded-2xl border border-brand-primary/25 bg-brand-warm/95 p-5 shadow-xl shadow-brand-deep/10 backdrop-blur-md sm:ml-6 sm:mr-10">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-brand-primary">
                Patient-First Approach
              </p>
              <p className="mt-1.5 font-serif text-base font-medium text-brand-foreground">
                Calm, attentive dental care tailored for adults and children in
                Nelliyaddy.
              </p>
            </div>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}
