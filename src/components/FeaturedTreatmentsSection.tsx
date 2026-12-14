"use client";

import { ArrowRight, CheckCircle2 } from "lucide-react";
import { FadeUp, ParallaxFrame } from "@/components/MotionPrimitives";
import { FEATURED_TREATMENTS } from "@/data/clinic-data";

export function FeaturedTreatmentsSection() {
  return (
    <section
      id="featured-treatments"
      aria-labelledby="featured-treatments-heading"
      className="relative overflow-hidden bg-gradient-to-b from-white via-[#F8F3F5]/45 to-white py-20 sm:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <FadeUp className="mx-auto max-w-3xl text-center">
          <p className="inline-flex items-center gap-2 rounded-full border border-[#8D0035]/15 bg-[#F8F3F5] px-4 py-1.5 text-xs font-semibold tracking-[0.2em] text-[#8D0035] uppercase">
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full bg-[#E60050]"
            />
            Signature Treatments
          </p>

          <h2
            id="featured-treatments-heading"
            className="mt-5 font-serif text-3xl leading-[1.15] font-semibold tracking-tight text-[#111111] sm:text-4xl lg:text-[2.85rem]"
          >
            Focused Care for{" "}
            <span className="italic text-[#8D0035]">Lasting Smiles</span>
          </h2>

          <p className="mt-4 text-base leading-relaxed text-[#111111]/70 sm:text-lg">
            A closer look at our cornerstone restorative, orthodontic, and
            aesthetic dental treatments designed with precision and comfort.
          </p>
        </FadeUp>

        <div className="mt-16 space-y-20 sm:mt-20 sm:space-y-24 lg:space-y-28">
          {FEATURED_TREATMENTS.map((treatment, index) => {
            const isImageRight = index % 2 === 1;

            return (
              <article
                key={treatment.id}
                className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14 xl:gap-16"
              >
                {/* Image Column */}
                <FadeUp
                  className={`relative lg:col-span-6 ${
                    isImageRight ? "lg:order-2" : "lg:order-1"
                  }`}
                >
                  <div className="relative mx-auto max-w-xl lg:max-w-none">
                    {/* Offset Decorative Border */}
                    <div
                      aria-hidden="true"
                      className={`pointer-events-none absolute hidden h-full w-full rounded-[2rem] border border-[#8D0035]/18 sm:block ${
                        isImageRight
                          ? "-right-4 -bottom-4 rounded-tl-[4.5rem]"
                          : "-bottom-4 -left-4 rounded-tr-[4.5rem]"
                      }`}
                    />

                    {/* Floating Treatment Number Badge */}
                    <div
                      aria-hidden="true"
                      className={`absolute top-5 z-10 flex h-13 w-13 items-center justify-center rounded-2xl bg-[#8D0035] font-serif text-lg font-semibold text-white shadow-[0_12px_28px_-8px_rgba(141,0,53,0.55)] ring-4 ring-white ${
                        isImageRight ? "right-5" : "left-5"
                      }`}
                    >
                      {treatment.number}
                    </div>

                    <ParallaxFrame
                      src={treatment.image}
                      alt={treatment.imageAlt}
                      className={`aspect-[16/11] w-full bg-[#F4F4F6] shadow-[0_24px_60px_-24px_rgba(17,17,17,0.22)] sm:aspect-[16/11.5] ${
                        isImageRight
                          ? "rounded-[2rem] rounded-tl-[4.5rem]"
                          : "rounded-[2rem] rounded-tr-[4.5rem]"
                      }`}
                      sizes="(max-width: 1024px) 100vw, 48vw"
                      offset={26}
                    />
                  </div>
                </FadeUp>

                {/* Content Column */}
                <FadeUp
                  delay={0.1}
                  className={`lg:col-span-6 ${
                    isImageRight ? "lg:order-1" : "lg:order-2"
                  }`}
                >
                  <p className="inline-flex items-center gap-2.5 text-xs font-semibold tracking-[0.22em] text-[#E60050] uppercase">
                    <span
                      aria-hidden="true"
                      className="h-[2px] w-7 rounded-full bg-[#E60050]"
                    />
                    {treatment.number} &mdash; {treatment.subtitle}
                  </p>

                  <h3 className="mt-3.5 font-serif text-3xl leading-[1.15] font-semibold tracking-tight text-[#111111] sm:text-4xl">
                    {treatment.title}
                  </h3>

                  <p className="mt-5 text-base leading-relaxed text-[#111111]/72 sm:text-[1.03rem]">
                    {treatment.description}
                  </p>

                  <ul className="mt-6 space-y-3">
                    {treatment.highlights.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-3 text-sm leading-relaxed text-[#111111]/82 sm:text-[0.95rem]"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-5 w-5 shrink-0 text-[#E60050]"
                          aria-hidden="true"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-8">
                    <a
                      href="#contact"
                      className="btn-luxury-pink inline-flex w-full items-center justify-center gap-2.5 rounded-full px-7 py-3.5 text-sm font-semibold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8D0035] sm:w-auto"
                    >
                      Enquire Now
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  </div>
                </FadeUp>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
