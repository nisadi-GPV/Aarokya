"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { FadeUp, useParallaxEnabled } from "./MotionPrimitives";

export function ParallaxBanner() {
  const bannerRef = useRef<HTMLElement | null>(null);
  const parallaxEnabled = useParallaxEnabled();

  const { scrollYProgress } = useScroll({
    target: bannerRef,
    offset: ["start end", "end start"],
  });

  // Dramatic yet silky smooth background parallax on desktop
  const bgY = useTransform(scrollYProgress, [0, 1], ["-14%", "14%"]);

  return (
    <section
      ref={bannerRef}
      aria-label="Aarokya Dental Care Smile Philosophy"
      className="relative isolate flex min-h-[460px] w-full items-center justify-center overflow-hidden bg-[#8D0035] py-24 sm:min-h-[540px] sm:py-32 lg:min-h-[600px]"
    >
      {/* Parallax Background Photograph */}
      <motion.div
        style={parallaxEnabled ? { y: bgY } : { y: 0 }}
        className="pointer-events-none absolute -inset-y-24 inset-x-0 -z-20 will-change-transform"
      >
        <Image
          src="/images/parallax-banner-smile.jpg"
          alt="Close-up of a natural, healthy, confident smile"
          fill
          sizes="100vw"
          className="object-cover object-center"
        />
      </motion.div>

      {/* Deep Burgundy & Charcoal Translucent Overlay for Luxury Contrast */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-r from-[#6D0029]/86 via-[#8D0035]/76 to-[#111111]/72"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_center,rgba(230,0,80,0.18)_0%,rgba(17,17,17,0.45)_100%)]"
      />

      {/* Subtle architectural top & bottom accent lines */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-white/30 to-transparent"
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-[1px] bg-gradient-to-r from-transparent via-white/30 to-transparent"
      />

      {/* Centered Editorial Content */}
      <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <FadeUp>
          <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.24em] text-white/95 backdrop-blur-sm">
            Aarokya Dental Care
          </span>
        </FadeUp>

        <FadeUp delay={0.1}>
          <h2 className="mt-6 font-serif text-3xl font-semibold leading-[1.15] tracking-tight text-white sm:text-5xl lg:text-[3.5rem]">
            Your Smile. Your Confidence.{" "}
            <span className="italic text-[#FFD1E1]">Our Care.</span>
          </h2>
        </FadeUp>

        <FadeUp delay={0.18}>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-white/88 sm:text-lg sm:leading-8">
            Every smile tells a story. Let us help you keep yours healthy and
            beautiful.
          </p>
        </FadeUp>

        <FadeUp delay={0.26}>
          <div className="mt-10 flex justify-center">
            <a
              href="#contact"
              className="btn-luxury-pink group inline-flex items-center gap-2.5 rounded-full bg-white px-8 py-4 text-sm font-semibold text-[#8D0035] shadow-xl shadow-black/25 transition-colors hover:bg-[#E60050] hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#8D0035] sm:text-[15px]"
            >
              <span>Get in Touch</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </a>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
