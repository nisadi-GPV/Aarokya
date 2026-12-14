"use client";

import { ArrowRight, HeartHandshake, Sparkles } from "lucide-react";
import { FadeUp, ParallaxFrame } from "@/components/MotionPrimitives";

const WELCOME_PILLARS = [
  {
    title: "Thoughtful Consultation",
    description:
      "Clear explanations, unhurried discussions, and treatment options tailored around your oral health needs.",
    icon: HeartHandshake,
  },
  {
    title: "Calm Clinical Setting",
    description:
      "A clean, reassuring space crafted to help every visitor feel relaxed and cared for from arrival to follow-up.",
    icon: Sparkles,
  },
] as const;

export function WelcomeSection() {
  return (
    <section
      id="about"
      aria-labelledby="welcome-heading"
      className="relative overflow-hidden bg-white py-20 sm:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Asymmetrical Sculpted Parallax Image */}
          <FadeUp className="relative lg:col-span-6">
            <div className="relative mx-auto max-w-xl lg:max-w-none">
              {/* Offset Decorative Border */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-4 -left-4 hidden h-full w-full rounded-[2rem] rounded-br-[5rem] border border-[#8D0035]/20 sm:block"
              />

              {/* Floating Burgundy-Pink Accent Square */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-4 -bottom-5 z-10 h-16 w-16 rounded-2xl bg-gradient-to-br from-[#E60050] to-[#8D0035] shadow-[0_14px_30px_-8px_rgba(141,0,53,0.45)] animate-float-slow sm:h-20 sm:w-20"
              />

              <ParallaxFrame
                src="/images/welcome-clinic.jpg"
                alt="Modern, welcoming dental clinic interior at Aarokya Dental Care"
                className="aspect-[4/3.6] w-full rounded-[2rem] rounded-br-[5rem] bg-[#F4F4F6] shadow-[0_24px_60px_-24px_rgba(17,17,17,0.22)] sm:aspect-[4/3.4]"
                sizes="(max-width: 1024px) 100vw, 48vw"
                offset={30}
              />
            </div>
          </FadeUp>

          {/* Right Column: Editorial Copy & Pillars */}
          <FadeUp delay={0.1} className="lg:col-span-6">
            <p className="inline-flex items-center gap-2.5 text-xs font-semibold tracking-[0.22em] text-[#E60050] uppercase">
              <span
                aria-hidden="true"
                className="h-[2px] w-7 rounded-full bg-[#E60050]"
              />
              WELCOME TO AAROKYA
            </p>

            <h2
              id="welcome-heading"
              className="mt-4 font-serif text-3xl leading-[1.15] font-semibold tracking-tight text-[#111111] sm:text-4xl lg:text-[2.75rem]"
            >
              Creating Healthy Smiles with{" "}
              <span className="italic text-[#8D0035]">Care and Precision.</span>
            </h2>

            <p className="mt-6 text-base leading-relaxed text-[#111111]/72 sm:text-[1.05rem]">
              At Aarokya Dental Care in Nelliyaddy, we believe great dentistry
              combines clinical thoroughness with genuine warmth. Whether you
              are visiting for routine preventive maintenance, restorative work,
              dental implants, or orthodontic alignment, our focus is on gentle
              care and lasting oral wellbeing.
            </p>

            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {WELCOME_PILLARS.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <div
                    key={pillar.title}
                    className="rounded-2xl border border-[#8D0035]/10 bg-[#F8F3F5]/75 p-5 transition-colors duration-200 hover:border-[#E60050]/30 hover:bg-[#F8F3F5]"
                  >
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white text-[#8D0035] shadow-xs ring-1 ring-[#8D0035]/10">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <h3 className="mt-4 font-serif text-lg font-semibold text-[#111111]">
                      {pillar.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#111111]/68">
                      {pillar.description}
                    </p>
                  </div>
                );
              })}
            </div>

            <div className="mt-9">
              <a
                href="#services"
                className="btn-luxury-pink inline-flex items-center gap-2.5 rounded-full px-7 py-3.5 text-sm font-semibold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8D0035]"
              >
                Discover Our Services
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}
