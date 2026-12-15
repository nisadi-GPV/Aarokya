"use client";

import React from "react";
import { ArrowRight, HeartHandshake, Sparkles } from "lucide-react";
import { FadeUp, ParallaxFrame } from "./MotionPrimitives";

export function WelcomeSection() {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-gradient-to-b from-white via-brand-warm to-white py-20 sm:py-28 lg:py-32"
    >
      {/* Subtle burgundy architectural accent wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-0 h-96 w-1/3 bg-gradient-to-bl from-brand-soft via-brand-soft/45 to-transparent opacity-90"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 bottom-0 h-72 w-72 rounded-full bg-brand-primary/8 blur-3xl"
      />

      <div className="relative mx-auto grid max-w-[1680px] grid-cols-1 items-center gap-12 px-3 sm:px-5 lg:grid-cols-12 lg:gap-16 lg:px-10 xl:px-12">
        {/* Left: Asymmetrical Architectural Clinic Image with Parallax */}
        <FadeUp className="relative lg:col-span-6">
          {/* Decorative offset burgundy border frame */}
          <div
            aria-hidden="true"
            className="absolute -bottom-5 -right-4 hidden h-[86%] w-[86%] rounded-tl-[4rem] rounded-br-[4rem] rounded-tr-2xl rounded-bl-2xl border-2 border-brand-primary/25 bg-brand-soft/80 sm:block"
          />

          {/* Deep burgundy signature corner accent */}
          <div
            aria-hidden="true"
            className="animate-float-reverse absolute -left-5 -top-5 hidden h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-deep via-brand-primary to-brand-medium opacity-95 shadow-lg shadow-brand-primary/30 sm:flex"
          >
            <div className="h-8 w-8 rounded-full border-2 border-brand-light/70" />
          </div>

          <ParallaxFrame
            src="/images/welcome-clinic.jpg"
            alt="Dentist welcoming and consulting with a smiling patient inside Aarokya Dental Care"
            sizes="(max-width: 1024px) 100vw, 48vw"
            offset={32}
            className="relative aspect-[4/5] w-full rounded-tl-[4rem] rounded-br-[4rem] rounded-tr-2xl rounded-bl-2xl bg-brand-soft shadow-[0_25px_60px_-20px_rgba(82,0,35,0.22)] ring-1 ring-brand-primary/15 sm:aspect-[5/6]"
          />
        </FadeUp>

        {/* Right: Welcome Story & CTA */}
        <div className="lg:col-span-6 lg:pl-4">
          <FadeUp>
            <div className="inline-flex items-center gap-3">
              <span className="h-[2px] w-10 rounded-full bg-brand-primary" />
              <span className="text-xs font-semibold uppercase tracking-[0.25em] text-brand-primary">
                WELCOME TO AAROKYA
              </span>
            </div>
          </FadeUp>

          <FadeUp delay={0.08}>
            <h2 className="mt-5 font-serif text-3xl font-semibold leading-[1.16] tracking-tight text-brand-foreground sm:text-4xl lg:text-[2.9rem]">
              Creating Healthy Smiles with{" "}
              <span className="italic text-brand-primary">
                Care and Precision.
              </span>
            </h2>
          </FadeUp>

          <FadeUp delay={0.16}>
            <p className="mt-6 text-base leading-relaxed text-brand-foreground/78 sm:text-lg sm:leading-8">
              At Aarokya Dental Care, we provide a range of dental treatments to
              support your oral health and smile. From routine dental care to
              specialised treatments, we aim to make every visit a comfortable
              experience.
            </p>
          </FadeUp>

          {/* Soft burgundy-tinted supporting information cards */}
          <FadeUp delay={0.22}>
            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="group flex items-start gap-3.5 rounded-2xl border border-brand-border bg-brand-soft/75 p-5 transition-all duration-300 hover:border-brand-primary/45 hover:bg-brand-soft">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-brand-primary shadow-xs ring-1 ring-brand-primary/15 transition-colors duration-300 group-hover:bg-brand-primary group-hover:text-white">
                  <HeartHandshake className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-serif text-base font-semibold text-brand-foreground">
                    Thoughtful Consultation
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-brand-muted">
                    Clear explanations and attentive guidance at every stage of
                    care.
                  </p>
                </div>
              </div>

              <div className="group flex items-start gap-3.5 rounded-2xl border border-brand-border bg-brand-soft/75 p-5 transition-all duration-300 hover:border-brand-primary/45 hover:bg-brand-soft">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-brand-primary shadow-xs ring-1 ring-brand-primary/15 transition-colors duration-300 group-hover:bg-brand-primary group-hover:text-white">
                  <Sparkles className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-serif text-base font-semibold text-brand-foreground">
                    Calm Clinical Setting
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-brand-muted">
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
                className="btn-brand-primary group inline-flex items-center gap-2.5 rounded-full px-8 py-4 text-sm font-semibold focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-dark focus-visible:ring-offset-2 sm:text-[15px]"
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
