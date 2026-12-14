"use client";

import {
  HeartHandshake,
  Smile,
  Sparkles,
  Stethoscope,
  type LucideIcon,
} from "lucide-react";
import { FadeUp, ParallaxFrame } from "@/components/MotionPrimitives";
import { WHY_CHOOSE_ITEMS, type WhyChooseIconName } from "@/data/clinic-data";

const WHY_CHOOSE_ICON_MAP: Record<WhyChooseIconName, LucideIcon> = {
  Stethoscope,
  HeartHandshake,
  Sparkles,
  Smile,
};

export function WhyChooseSection() {
  return (
    <section
      id="why-choose-us"
      aria-labelledby="why-choose-heading"
      className="relative overflow-hidden bg-white py-20 sm:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Column: Heading + 2x2 Feature Cards */}
          <div className="lg:col-span-7">
            <FadeUp>
              <p className="inline-flex items-center gap-2.5 text-xs font-semibold tracking-[0.22em] text-[#E60050] uppercase">
                <span
                  aria-hidden="true"
                  className="h-[2px] w-7 rounded-full bg-[#E60050]"
                />
                Why Choose Us
              </p>

              <h2
                id="why-choose-heading"
                className="mt-4 font-serif text-3xl leading-[1.15] font-semibold tracking-tight text-[#111111] sm:text-4xl lg:text-[2.75rem]"
              >
                Your Dental Health{" "}
                <span className="italic text-[#8D0035]">Matters to Us.</span>
              </h2>

              <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#111111]/70 sm:text-[1.05rem]">
                Every detail of your visit is shaped around comfort, clear
                communication, and attentive dental care you can feel at ease
                with.
              </p>
            </FadeUp>

            <div className="mt-9 grid grid-cols-1 gap-5 sm:grid-cols-2">
              {WHY_CHOOSE_ITEMS.map((item, index) => {
                const Icon = WHY_CHOOSE_ICON_MAP[item.icon];

                return (
                  <FadeUp key={item.title} delay={0.06 * (index + 1)}>
                    <article className="group flex h-full flex-col rounded-3xl border border-[#8D0035]/10 bg-[#F8F3F5]/55 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#E60050]/40 hover:bg-white hover:shadow-[0_20px_44px_-22px_rgba(141,0,53,0.22)]">
                      <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-[#8D0035] shadow-xs ring-1 ring-[#8D0035]/12 transition-colors duration-300 group-hover:bg-[#E60050] group-hover:text-white group-hover:ring-[#E60050]">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>

                      <h3 className="mt-5 font-serif text-xl font-semibold text-[#111111] transition-colors group-hover:text-[#8D0035]">
                        {item.title}
                      </h3>

                      <p className="mt-2.5 text-sm leading-relaxed text-[#111111]/68">
                        {item.description}
                      </p>
                    </article>
                  </FadeUp>
                );
              })}
            </div>
          </div>

          {/* Right Column: Parallax Clinic Image + Overlapping Caption Card */}
          <FadeUp delay={0.14} className="relative lg:col-span-5">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-3 -right-3 hidden h-full w-full rounded-[2rem] rounded-tl-[4.5rem] border border-[#8D0035]/18 sm:block"
              />

              <ParallaxFrame
                src="/images/why-choose-clinic.jpg"
                alt="Clean and modern clinical care space at Aarokya Dental Care"
                className="aspect-[4/4.8] w-full rounded-[2rem] rounded-tl-[4.5rem] bg-[#F4F4F6] shadow-[0_26px_64px_-24px_rgba(17,17,17,0.24)] sm:aspect-[4/4.6]"
                sizes="(max-width: 1024px) 100vw, 40vw"
                offset={28}
              />

              {/* Overlapping Frosted Caption Card */}
              <div className="relative z-10 mx-4 -mt-14 rounded-2xl border border-white/70 bg-white/92 p-5 shadow-[0_18px_42px_-16px_rgba(17,17,17,0.2)] backdrop-blur-md sm:mx-6 sm:-mt-16 sm:p-6">
                <div className="flex items-center gap-2.5">
                  <span
                    aria-hidden="true"
                    className="h-2 w-2 rounded-full bg-[#E60050]"
                  />
                  <p className="text-[0.68rem] font-semibold tracking-[0.2em] text-[#8D0035] uppercase">
                    Patient-First Approach
                  </p>
                </div>
                <p className="mt-2 font-serif text-lg leading-snug font-semibold text-[#111111]">
                  Calm, transparent consultations focused on your comfort at
                  every visit.
                </p>
              </div>
            </div>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}
