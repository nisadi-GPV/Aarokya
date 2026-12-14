"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { FadeUp, useParallaxEnabled } from "@/components/MotionPrimitives";

export function ParallaxBanner() {
  const bannerRef = useRef<HTMLElement>(null);
  const parallaxEnabled = useParallaxEnabled();

  const { scrollYProgress } = useScroll({
    target: bannerRef,
    offset: ["start end", "end start"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ["-12%", "12%"]);

  return (
    <section
      ref={bannerRef}
      aria-labelledby="editorial-banner-heading"
      className="relative isolate flex min-h-[26rem] items-center overflow-hidden bg-[#8D0035] py-20 sm:min-h-[30rem] sm:py-24 lg:min-h-[34rem] lg:py-28"
    >
      {/* Scroll-linked Parallax Background Image */}
      <motion.div
        style={parallaxEnabled ? { y: bgY } : undefined}
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-0 -inset-y-16 -z-20 ${
          parallaxEnabled ? "will-change-transform" : ""
        }`}
      >
        <Image
          src="/images/parallax-banner-smile.jpg"
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-center"
        />
      </motion.div>

      {/* Deep Burgundy & Editorial Charcoal Gradient Overlays */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-r from-[#6D0029]/92 via-[#8D0035]/82 to-[#111111]/78"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-t from-[#6D0029]/70 via-transparent to-[#6D0029]/45"
      />

      {/* Subtle Ambient Accent Line */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-[#E60050] to-transparent opacity-80"
      />

      <div className="relative mx-auto max-w-4xl px-5 text-center sm:px-6 lg:px-8">
        <FadeUp>
          <p className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-xs font-semibold tracking-[0.22em] text-white/90 uppercase backdrop-blur-xs">
            Aarokya Dental Care
          </p>

          <h2
            id="editorial-banner-heading"
            className="mt-6 font-serif text-3xl leading-[1.15] font-semibold tracking-tight text-white sm:text-5xl lg:text-[3.35rem]"
          >
            Your Smile. Your Confidence.{" "}
            <span className="italic text-[#F8F3F5]">Our Care.</span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-white/85 sm:text-lg">
            Gentle, thorough dentistry thoughtfully delivered in a welcoming
            clinical setting—helping you feel confident in every smile.
          </p>

          <div className="mt-9">
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2.5 rounded-full bg-white px-8 py-3.5 text-sm font-semibold text-[#8D0035] shadow-[0_14px_34px_-10px_rgba(17,17,17,0.45)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#F8F3F5] hover:text-[#E60050] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              Get in Touch
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
