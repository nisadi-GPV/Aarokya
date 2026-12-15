"use client";

import React, { useRef } from "react";
import Image from "next/image";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { ArrowRight, Phone } from "lucide-react";
import { CLINIC_INFO } from "@/data/clinic-data";
import { useParallaxEnabled } from "./MotionPrimitives";

export function HeroSection() {
  const heroRef = useRef<HTMLElement | null>(null);
  const prefersReducedMotion = useReducedMotion();
  const parallaxEnabled = useParallaxEnabled();

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  // Smooth scroll-linked parallax for hero editorial portrait & floating accents
  const imageY = useTransform(scrollYProgress, [0, 1], [0, 95]);
  const imageScale = useTransform(scrollYProgress, [0, 1], [1.03, 1.12]);
  const accentY = useTransform(scrollYProgress, [0, 1], [0, -55]);

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative flex min-h-screen items-center overflow-hidden bg-white pt-20"
    >
      {/* Soft architectural pink & burgundy decorative ambient gradients */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        {/* Subtle blush glow behind typography */}
        <div className="animate-float-slow absolute -left-28 top-24 h-80 w-80 rounded-full bg-gradient-to-br from-[#E60050]/10 via-[#F8F3F5] to-transparent blur-3xl sm:h-[420px] sm:w-[420px]" />
        {/* Deep burgundy editorial glow bottom-center */}
        <motion.div
          style={parallaxEnabled ? { y: accentY } : undefined}
          className="animate-float-reverse absolute bottom-10 left-[38%] h-64 w-64 rounded-full bg-gradient-to-tr from-[#8D0035]/12 via-[#E60050]/8 to-transparent blur-3xl"
        />
        {/* Delicate floating architectural geometric line rings */}
        <div className="animate-float-slow hidden lg:block absolute left-10 bottom-16 h-24 w-24 rounded-full border border-[#E60050]/18" />
        <div className="animate-float-reverse hidden lg:block absolute left-[41%] top-32 h-14 w-14 rounded-full border border-[#8D0035]/20" />
      </div>

      <div className="relative mx-auto grid w-full max-w-[1680px] grid-cols-1 items-center gap-10 px-3 py-10 sm:px-5 md:py-14 lg:min-h-[calc(100vh-5rem)] lg:grid-cols-12 lg:gap-10 lg:px-10 lg:py-12 xl:px-12">
        {/* Left Column: Editorial Typography (~42% / 5 of 12 cols) */}
        <div className="relative z-10 flex flex-col justify-center lg:col-span-5">
          {/* Small Brand Label */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="mb-6 inline-flex w-fit items-center gap-2.5 rounded-full border border-[#E60050]/20 bg-[#F8F3F5] px-4 py-2"
          >
            <span className="h-2 w-2 rounded-full bg-[#E60050]" />
            <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#8D0035] sm:text-[11px]">
              AAROKYA DENTAL CARE | YOUR SMILE, OUR PRIORITY
            </span>
          </motion.div>

          {/* Main Display Heading */}
          <motion.h1
            initial={prefersReducedMotion ? false : { opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.75,
              delay: 0.1,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="font-serif text-[2.65rem] font-semibold leading-[1.08] tracking-tight text-[#111111] sm:text-5xl md:text-6xl xl:text-[4.1rem]"
          >
            Your Smile Deserves{" "}
            <span className="relative inline-block italic text-[#8D0035]">
              Exceptional Care.
              <span
                aria-hidden="true"
                className="absolute -bottom-1.5 left-0 h-[3px] w-full rounded-full bg-gradient-to-r from-[#E60050] via-[#8D0035]/70 to-transparent"
              />
            </span>
          </motion.h1>

          {/* Supporting Text */}
          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.7,
              delay: 0.22,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="mt-7 max-w-xl text-base leading-relaxed text-[#111111]/75 sm:text-lg"
          >
            Discover comfortable, comprehensive dental care designed to protect
            your oral health and bring out your confident smile.
          </motion.p>

          {/* CTA Buttons with slight staggered delay */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.7,
              delay: 0.36,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <a
              href="#services"
              className="btn-luxury-pink group inline-flex items-center gap-2.5 rounded-full bg-[#E60050] px-7 py-4 text-sm font-semibold text-white shadow-lg shadow-[#E60050]/25 hover:bg-[#CC0046] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8D0035] focus-visible:ring-offset-2 sm:text-[15px]"
            >
              <span>Explore Our Services</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full border border-[#8D0035]/30 bg-white px-7 py-4 text-sm font-semibold text-[#8D0035] transition-all duration-300 hover:border-[#8D0035] hover:bg-[#8D0035] hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E60050] focus-visible:ring-offset-2 sm:text-[15px]"
            >
              <span>Contact Us</span>
            </a>
          </motion.div>

          {/* Subtle direct clinic phone access bar */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.5 }}
            className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-[#F4F4F6] pt-6 text-sm text-[#111111]/70"
          >
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8D0035]">
              Speak With Us
            </span>
            <div className="flex flex-wrap items-center gap-4">
              {CLINIC_INFO.phones.map((phone) => (
                <a
                  key={phone.display}
                  href={phone.href}
                  className="inline-flex items-center gap-1.5 font-medium text-[#111111] transition-colors hover:text-[#E60050]"
                >
                  <Phone
                    className="h-3.5 w-3.5 text-[#E60050]"
                    aria-hidden="true"
                  />
                  <span>{phone.display}</span>
                </a>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Right Column: Editorial Natural Smile Photography (~58% / 7 of 12 cols) */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.85, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="relative lg:col-span-7"
        >
          {/* Decorative burgundy & pink gradient backdrop card behind image */}
          <div
            aria-hidden="true"
            className="animate-float-slow absolute -right-3 -top-3 h-36 w-36 rounded-[2rem] bg-gradient-to-br from-[#E60050]/25 to-[#8D0035]/15 blur-xl sm:-right-6 sm:-top-6 sm:h-48 sm:w-48"
          />
          <div
            aria-hidden="true"
            className="absolute -bottom-4 -left-4 hidden h-full w-full rounded-[2.5rem] border border-[#8D0035]/15 bg-gradient-to-tr from-[#F8F3F5] via-transparent to-transparent sm:block"
          />

          {/* Main Sculpted Editorial Image Container with Parallax */}
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[2rem] bg-[#F8F3F5] shadow-[0_30px_70px_-20px_rgba(141,0,53,0.22)] sm:aspect-[16/15] lg:aspect-auto lg:h-[78vh] lg:max-h-[760px] lg:rounded-[2.5rem]">
            <motion.div
              style={
                parallaxEnabled
                  ? { y: imageY, scale: imageScale }
                  : { y: 0, scale: 1 }
              }
              className="relative h-full w-full will-change-transform"
            >
              <Image
                src="/images/hero.jpg"
                alt="Close-up of a healthy, bright smile during a precision dental examination at Aarokya Dental Care"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover object-center"
              />
            </motion.div>

            {/* Subtle editorial rose-burgundy vignette at bottom edge */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#8D0035]/30 via-[#8D0035]/5 to-transparent"
            />

            {/* Floating Editorial Brand Tag inside image corner */}
            <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between rounded-2xl border border-white/40 bg-white/88 px-5 py-3.5 shadow-lg backdrop-blur-md sm:bottom-6 sm:left-6 sm:right-auto sm:max-w-xs">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#E60050]">
                  Nelliyaddy
                </p>
                <p className="mt-0.5 font-serif text-sm font-semibold text-[#111111]">
                  Dental Implant &amp; Orthodontic Center
                </p>
              </div>
              <span className="ml-4 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#F8F3F5] text-[#8D0035]">
                <span className="h-2.5 w-2.5 rounded-full bg-[#E60050]" />
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
