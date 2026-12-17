"use client";

import React from "react";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { FEATURED_TREATMENTS } from "@/data/clinic-data";
import { FadeUp, ParallaxFrame } from "./MotionPrimitives";
import { TreatmentImageScroller } from "./TreatmentImageScroller";

export function FeaturedTreatmentsSection() {
  return (
    <section
      id="featured-treatments"
      className="relative overflow-hidden bg-gradient-to-b from-brand-soft/45 via-brand-warm to-white pt-10 pb-20 sm:pt-12 sm:pb-28 lg:pt-14 lg:pb-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="mx-auto max-w-2xl text-center">
          <FadeUp>
            <span className="inline-flex items-center gap-2 rounded-full border border-brand-primary/25 bg-brand-soft px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.22em] text-brand-primary">
              Featured Treatments
            </span>
          </FadeUp>

          <FadeUp delay={0.08}>
            <h2 className="mt-5 font-serif text-3xl font-semibold tracking-tight text-brand-foreground sm:text-4xl lg:text-[2.9rem] lg:leading-[1.15]">
              Focused Care for{" "}
              <span className="italic text-brand-primary">
                Lasting Confidence
              </span>
            </h2>
          </FadeUp>

          <FadeUp delay={0.14}>
            <p className="mt-4 text-base leading-relaxed text-brand-foreground/75 sm:text-lg">
              A closer look at key treatments offered at Aarokya Dental Care to
              restore function, alignment, and brightness.
            </p>
          </FadeUp>
        </div>

        {/* Alternating Left/Right Editorial Showcases */}
        <div className="mt-16 space-y-20 lg:mt-24 lg:space-y-28">
          {FEATURED_TREATMENTS.map((treatment, index) => {
            const isImageRight = index % 2 === 1;

            return (
              <div
                key={treatment.id}
                className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-16"
              >
                {/* Image Column */}
                <FadeUp
                  className={`relative lg:col-span-6 ${
                    isImageRight ? "lg:order-2" : "lg:order-1"
                  }`}
                >
                  {/* Soft burgundy decorative border frame */}
                  <div
                    aria-hidden="true"
                    className={`absolute -bottom-4 hidden h-[85%] w-[85%] rounded-[2rem] border-2 border-brand-primary/20 bg-brand-soft sm:block ${
                      isImageRight ? "-right-4" : "-left-4"
                    }`}
                  />

                  {treatment.gallery && treatment.gallery.length > 1 ? (
                    <TreatmentImageScroller
                      images={treatment.gallery}
                      title={treatment.title}
                      sizes="(max-width: 1024px) 100vw, 48vw"
                      offset={28}
                      className="relative aspect-[4/3] w-full rounded-[2rem] bg-brand-soft shadow-[0_24px_56px_-20px_rgba(82,0,35,0.22)] ring-1 ring-brand-primary/15"
                    />
                  ) : (
                    <ParallaxFrame
                      src={treatment.image}
                      alt={treatment.imageAlt}
                      sizes="(max-width: 1024px) 100vw, 48vw"
                      offset={28}
                      className="relative aspect-[4/3] w-full rounded-[2rem] bg-brand-soft shadow-[0_24px_56px_-20px_rgba(82,0,35,0.22)] ring-1 ring-brand-primary/15"
                    />
                  )}

                  {/* Burgundy floating editorial number badge */}
                  <div
                    className={`pointer-events-none absolute top-5 z-20 flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-primary font-serif text-base font-semibold text-white shadow-lg shadow-brand-deep/25 ring-4 ring-white/90 ${
                      isImageRight ? "left-5" : "right-5"
                    }`}
                  >
                    {treatment.number}
                  </div>
                </FadeUp>

                {/* Content Column */}
                <div
                  className={`lg:col-span-6 ${
                    isImageRight ? "lg:order-1 lg:pr-4" : "lg:order-2 lg:pl-4"
                  }`}
                >
                  <FadeUp delay={0.05}>
                    <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-brand-primary">
                      <span
                        aria-hidden="true"
                        className="h-[2px] w-6 rounded-full bg-brand-primary"
                      />
                      {treatment.subtitle}
                    </span>
                  </FadeUp>

                  <FadeUp delay={0.12}>
                    <h3 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-brand-deep sm:text-4xl">
                      {treatment.title}
                    </h3>
                  </FadeUp>

                  <FadeUp delay={0.18}>
                    <p className="mt-5 text-base leading-relaxed text-brand-foreground/78 sm:text-[17px] sm:leading-8">
                      {treatment.description}
                    </p>
                  </FadeUp>

                  <FadeUp delay={0.24}>
                    <ul className="mt-6 space-y-2.5">
                      {treatment.details.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm text-brand-foreground/82"
                        >
                          <CheckCircle2
                            className="mt-0.5 h-4 w-4 shrink-0 text-brand-primary"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </FadeUp>

                  <FadeUp delay={0.3}>
                    <div className="mt-8">
                      <a
                        href="#contact"
                        className="btn-brand-primary group inline-flex w-full items-center justify-center gap-2.5 rounded-full px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-dark focus-visible:ring-offset-2 sm:w-auto"
                      >
                        <span>Enquire Now</span>
                        <ArrowRight
                          className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                          aria-hidden="true"
                        />
                      </a>
                    </div>
                  </FadeUp>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
