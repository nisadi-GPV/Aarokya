"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, MapPin, Phone } from "lucide-react";
import { useParallaxEnabled } from "@/components/MotionPrimitives";
import { CLINIC_INFO } from "@/data/clinic-data";

const EDITORIAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const parallaxEnabled = useParallaxEnabled();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], [0, 68]);
  const imageScale = useTransform(scrollYProgress, [0, 1], [1.04, 1.14]);
  const tagY = useTransform(scrollYProgress, [0, 1], [0, -24]);

  return (
    <section
      ref={sectionRef}
      id="home"
      aria-labelledby="hero-heading"
      className="relative flex min-h-screen items-center overflow-hidden bg-gradient-to-b from-[#F8F3F5]/70 via-white to-white pt-28 pb-16 sm:pt-32 sm:pb-20 lg:pt-28 lg:pb-16"
    >
      {/* Ambient pink & burgundy glows and geometric rings */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 h-80 w-80 rounded-full bg-[#E60050]/8 blur-3xl animate-float-slow"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 bottom-8 h-96 w-96 rounded-full bg-[#8D0035]/7 blur-3xl animate-float-reverse"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-32 right-[12%] hidden h-72 w-72 rounded-full border border-[#8D0035]/10 lg:block"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-20 left-[42%] hidden h-40 w-40 rounded-full border border-[#E60050]/12 lg:block"
      />

      <div className="relative mx-auto w-full max-w-7xl px-5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10 xl:gap-14">
          {/* Left Column: Editorial Typography & CTAs */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: EDITORIAL_EASE }}
            className="lg:col-span-5"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-[#8D0035]/18 bg-[#F8F3F5] px-4 py-1.5 text-[0.68rem] font-semibold tracking-[0.16em] text-[#8D0035] uppercase sm:text-xs">
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-[#E60050]"
              />
              AAROKYA DENTAL CARE | YOUR SMILE, OUR PRIORITY
            </div>

            <h1
              id="hero-heading"
              className="mt-6 font-serif text-4xl leading-[1.1] font-semibold tracking-tight text-[#111111] sm:text-5xl lg:text-[3.35rem] xl:text-[3.75rem]"
            >
              Your Smile Deserves{" "}
              <span className="relative inline-block font-serif italic text-[#8D0035]">
                Exceptional Care.
                <span
                  aria-hidden="true"
                  className="absolute right-0 -bottom-1.5 left-0 h-[3px] rounded-full bg-gradient-to-r from-[#E60050] via-[#CC0046] to-[#8D0035]"
                />
              </span>
            </h1>

            <p className="mt-7 max-w-xl text-base leading-relaxed text-[#111111]/72 sm:text-lg">
              Discover comfortable, comprehensive dental care designed to
              protect your oral health and bring out your confident smile.
            </p>

            <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:flex-wrap sm:items-center">
              <a
                href="#services"
                className="btn-luxury-pink inline-flex items-center justify-center gap-2.5 rounded-full px-7 py-3.5 text-sm font-semibold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8D0035]"
              >
                Explore Our Services
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[#8D0035]/35 bg-white px-7 py-3.5 text-sm font-semibold text-[#8D0035] transition-all duration-200 hover:border-[#8D0035] hover:bg-[#8D0035] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E60050]"
              >
                Contact Us
              </a>
            </div>

            {/* Direct Phone Bar */}
            <div className="mt-9 border-t border-[#8D0035]/12 pt-6">
              <p className="text-[0.7rem] font-semibold tracking-[0.2em] text-[#8D0035] uppercase">
                Speak With Us
              </p>
              <div className="mt-2.5 flex flex-wrap items-center gap-x-5 gap-y-2.5">
                {CLINIC_INFO.phones.map((phone) => (
                  <a
                    key={phone.href}
                    href={phone.href}
                    className="group inline-flex items-center gap-2 text-sm font-semibold text-[#111111] transition-colors hover:text-[#E60050] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E60050] sm:text-[0.95rem]"
                  >
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#F8F3F5] text-[#8D0035] transition-colors group-hover:bg-[#E60050] group-hover:text-white">
                      <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                    <span>{phone.display}</span>
                  </a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right Column: Sculpted Parallax Smile Portrait */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.12, ease: EDITORIAL_EASE }}
            className="relative lg:col-span-7"
          >
            {/* Subtle decorative framing border behind portrait */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-3 -bottom-3 hidden h-full w-full rounded-[2.5rem] rounded-tr-[5.5rem] border border-[#8D0035]/15 sm:block"
            />

            <div className="relative aspect-[4/4.3] w-full overflow-hidden rounded-[2rem] rounded-tr-[4.5rem] bg-[#F4F4F6] shadow-[0_28px_70px_-24px_rgba(141,0,53,0.28)] sm:aspect-[16/13] sm:rounded-[2.5rem] sm:rounded-tr-[5.5rem] lg:aspect-[15/13]">
              <motion.div
                style={
                  parallaxEnabled
                    ? { y: imageY, scale: imageScale }
                    : undefined
                }
                className="relative h-full w-full will-change-transform"
              >
                <Image
                  src="/images/hero-smile.jpg"
                  alt="Confident radiant smile representing patient care at Aarokya Dental Care"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover object-center"
                />
              </motion.div>

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#6D0029]/35 via-transparent to-transparent"
              />

              {/* Frosted Glass Floating Clinic Tag */}
              <motion.div
                style={parallaxEnabled ? { y: tagY } : undefined}
                className="absolute right-4 bottom-4 left-4 sm:right-auto sm:bottom-6 sm:left-6"
              >
                <div className="inline-flex items-center gap-3.5 rounded-2xl border border-white/55 bg-white/88 px-4 py-3 shadow-lg backdrop-blur-md sm:px-5 sm:py-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#8D0035] text-white shadow-sm">
                    <MapPin className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[0.68rem] font-semibold tracking-[0.18em] text-[#E60050] uppercase">
                      {CLINIC_INFO.locationShort}
                    </p>
                    <p className="font-serif text-sm font-semibold text-[#111111] sm:text-base">
                      {CLINIC_INFO.tagline}
                    </p>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
