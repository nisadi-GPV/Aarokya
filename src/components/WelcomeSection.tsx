"use client";

import React from "react";
import { ArrowRight } from "lucide-react";
import { FadeUp, ParallaxFrame } from "./MotionPrimitives";

export function WelcomeSection() {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-white py-20 sm:py-28 lg:py-32"
    >
      {/* Subtle light pink architectural accent wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-0 h-96 w-1/3 bg-gradient-to-bl from-[#F8F3F5] to-transparent opacity-80"
      />

      <div className="relative mx-auto grid max-w-[1680px] grid-cols-1 items-center gap-12 px-3 sm:px-5 lg:grid-cols-12 lg:gap-16 lg:px-10 xl:px-12">
        {/* Left: Asymmetrical Architectural Clinic Image with Parallax */}
        <FadeUp className="relative lg:col-span-6">
          {/* Decorative offset border frame */}
          <div
            aria-hidden="true"
            className="absolute -bottom-5 -right-4 hidden h-[86%] w-[86%] rounded-tl-[4rem] rounded-br-[4rem] rounded-tr-2xl rounded-bl-2xl border-2 border-[#E60050]/18 bg-[#F8F3F5]/60 sm:block"
          />

          {/* Deep burgundy subtle corner accent */}
          <div
            aria-hidden="true"
            className="animate-float-reverse absolute -left-5 -top-5 hidden h-20 w-20 rounded-2xl bg-gradient-to-br from-[#8D0035] to-[#E60050] opacity-90 shadow-lg shadow-[#8D0035]/20 sm:flex items-center justify-center"
          >
            <div className="h-8 w-8 rounded-full border-2 border-white/60" />
          </div>

          <ParallaxFrame
            src="/images/welcome-clinic.jpg"
            alt="Dentist welcoming and consulting with a smiling patient inside Aarokya Dental Care"
            sizes="(max-width: 1024px) 100vw, 48vw"
            offset={32}
            className="relative aspect-[4/5] w-full rounded-tl-[4rem] rounded-br-[4rem] rounded-tr-2xl rounded-bl-2xl bg-[#F8F3F5] shadow-[0_25px_60px_-20px_rgba(17,17,17,0.16)] sm:aspect-[5/6]"
          />
        </FadeUp>

        {/* Right: Welcome Story & CTA */}
        <div className="lg:col-span-6 lg:pl-4">
          <FadeUp>
            <div className="inline-flex items-center gap-3">
              <span className="h-[2px] w-10 rounded-full bg-[#E60050]" />
              <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#E60050]">
                WELCOME TO AAROKYA
              </span>
            </div>
          </FadeUp>

          <FadeUp delay={0.08}>
            <h2 className="mt-5 font-serif text-3xl font-semibold leading-[1.16] tracking-tight text-[#111111] sm:text-4xl lg:text-[2.9rem]">
              Creating Healthy Smiles with{" "}
              <span className="italic text-[#8D0035]">Care and Precision.</span>
            </h2>
          </FadeUp>

          <FadeUp delay={0.16}>
            <p className="mt-6 text-base leading-relaxed text-[#111111]/75 sm:text-lg sm:leading-8">
              At Aarokya Dental Care, we provide a range of dental treatments to
              support your oral health and smile. From routine dental care to
              specialised treatments, we aim to make every visit a comfortable
              experience.
            </p>
          </FadeUp>

          {/* Subtle clean pillars without inventing stats/qualifications */}
          <FadeUp delay={0.22}>
            <div className="mt-8 grid grid-cols-1 gap-4 border-y border-[#F4F4F6] py-6 sm:grid-cols-2">
              <div className="flex items-start gap-3">
                <span className="mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full bg-[#E60050]" />
                <div>
                  <h3 className="text-sm font-semibold text-[#111111]">
                    Thoughtful Consultation
                  </h3>
                  <p className="mt-1 text-sm text-[#111111]/65">
                    Clear explanations and attentive guidance at every stage of
                    care.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full bg-[#8D0035]" />
                <div>
                  <h3 className="text-sm font-semibold text-[#111111]">
                    Calm Clinical Setting
                  </h3>
                  <p className="mt-1 text-sm text-[#111111]/65">
                    A welcoming environment designed around comfort and hygiene.
                  </p>
                </div>
              </div>
            </div>
          </FadeUp>

          <FadeUp delay={0.28}>
            <div className="mt-9">
              <a
                href="#services"
                className="btn-luxury-pink group inline-flex items-center gap-2.5 rounded-full bg-[#8D0035] px-8 py-4 text-sm font-semibold text-white shadow-lg shadow-[#8D0035]/20 hover:bg-[#E60050] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E60050] focus-visible:ring-offset-2 sm:text-[15px]"
              >
                <span>Discover Our Services</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </a>
            </div>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}
