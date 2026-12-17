"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { FeaturedTreatmentImage } from "@/data/clinic-data";
import { useParallaxEnabled } from "./MotionPrimitives";

interface TreatmentImageScrollerProps {
  images: FeaturedTreatmentImage[];
  title: string;
  sizes: string;
  offset?: number;
  scale?: number;
  className?: string;
}

const SWIPE_THRESHOLD_PX = 40;
const AUTO_SCROLL_INTERVAL_MS = 6000;

// Outgoing and incoming slides move together as one continuous strip
const slideVariants = {
  enter: (dir: 1 | -1) => ({ x: `${dir * 100}%` }),
  center: { x: "0%" },
  exit: (dir: 1 | -1) => ({ x: `${dir * -100}%` }),
};

const fadeVariants = {
  enter: { opacity: 0 },
  center: { opacity: 1 },
  exit: { opacity: 0 },
};

export function TreatmentImageScroller({
  images,
  title,
  sizes,
  offset = 28,
  scale = 1.1,
  className = "",
}: TreatmentImageScrollerProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [isPaused, setIsPaused] = useState(false);

  const containerRef = useRef<HTMLDivElement | null>(null);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);
  const touchEndRef = useRef<{ x: number; y: number } | null>(null);

  const prefersReducedMotion = useReducedMotion();
  const parallaxEnabled = useParallaxEnabled();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [-offset, offset]);

  const total = images.length;

  const goToPrevious = useCallback(() => {
    setDirection(-1);
    setActiveIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  const goToNext = useCallback(() => {
    setDirection(1);
    setActiveIndex((prev) => (prev + 1) % total);
  }, [total]);

  // Auto-advance; the timer restarts whenever the slide changes (including manual navigation)
  useEffect(() => {
    if (isPaused || total < 2) return;
    const timer = window.setTimeout(goToNext, AUTO_SCROLL_INTERVAL_MS);
    return () => window.clearTimeout(timer);
  }, [activeIndex, isPaused, total, goToNext]);

  const handleTouchStart = (event: React.TouchEvent<HTMLDivElement>) => {
    const touch = event.targetTouches[0];
    touchStartRef.current = { x: touch.clientX, y: touch.clientY };
    touchEndRef.current = null;
  };

  const handleTouchMove = (event: React.TouchEvent<HTMLDivElement>) => {
    const touch = event.targetTouches[0];
    touchEndRef.current = { x: touch.clientX, y: touch.clientY };
  };

  const handleTouchEnd = () => {
    if (!touchStartRef.current || !touchEndRef.current) return;

    const deltaX = touchStartRef.current.x - touchEndRef.current.x;
    const deltaY = touchStartRef.current.y - touchEndRef.current.y;

    // Only trigger slide change when horizontal swipe clearly exceeds vertical scroll
    if (
      Math.abs(deltaX) > SWIPE_THRESHOLD_PX &&
      Math.abs(deltaX) > Math.abs(deltaY)
    ) {
      if (deltaX > 0) {
        goToNext();
      } else {
        goToPrevious();
      }
    }

    touchStartRef.current = null;
    touchEndRef.current = null;
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      goToPrevious();
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      goToNext();
    }
  };

  const currentImage = images[activeIndex] ?? images[0];

  return (
    <div
      ref={containerRef}
      role="region"
      aria-roledescription="carousel"
      aria-label={`${title} image gallery`}
      tabIndex={0}
      onKeyDown={handleKeyDown}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
          setIsPaused(false);
        }
      }}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      className={`group/scroller relative overflow-hidden touch-pan-y select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary focus-visible:ring-offset-2 ${className}`}
    >
      {/* Parallax-wrapped sliding image viewport */}
      <motion.div
        style={parallaxEnabled ? { y, scale } : { y: 0, scale: 1 }}
        className="relative h-full w-full will-change-transform"
      >
        {/* Preload every slide so incoming images never pop in mid-slide */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-0">
          {images.map((image) => (
            <Image
              key={image.src}
              src={image.src}
              alt=""
              fill
              sizes={sizes}
              loading="eager"
              className="object-cover object-center"
            />
          ))}
        </div>

        <AnimatePresence initial={false} custom={direction}>
          <motion.div
            key={currentImage.src}
            custom={direction}
            variants={prefersReducedMotion ? fadeVariants : slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={
              prefersReducedMotion
                ? { duration: 0.4, ease: "easeInOut" }
                : { duration: 0.9, ease: [0.65, 0, 0.35, 1] }
            }
            className="absolute inset-0 will-change-transform"
          >
            <Image
              src={currentImage.src}
              alt={currentImage.alt}
              fill
              sizes={sizes}
              className="object-cover object-center"
            />
          </motion.div>
        </AnimatePresence>
      </motion.div>

      {/* Subtle bottom gradient for pagination contrast */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-brand-deep/45 via-brand-deep/15 to-transparent"
      />

      {/* Previous Button */}
      <button
        type="button"
        onClick={goToPrevious}
        aria-label={`Previous ${title} image`}
        className="absolute left-3 top-1/2 z-10 flex h-9 w-9 -translate-y-1/2 items-center justify-center text-white opacity-80 transition-opacity duration-200 hover:opacity-100 focus:outline-none focus-visible:opacity-100 focus-visible:ring-2 focus-visible:ring-white sm:left-4 sm:h-10 sm:w-10"
      >
        <ChevronLeft
          className="h-8 w-8 drop-shadow-[0_1px_3px_rgba(0,0,0,0.6)]"
          strokeWidth={2.25}
          aria-hidden="true"
        />
      </button>

      {/* Next Button */}
      <button
        type="button"
        onClick={goToNext}
        aria-label={`Next ${title} image`}
        className="absolute right-3 top-1/2 z-10 flex h-9 w-9 -translate-y-1/2 items-center justify-center text-white opacity-80 transition-opacity duration-200 hover:opacity-100 focus:outline-none focus-visible:opacity-100 focus-visible:ring-2 focus-visible:ring-white sm:right-4 sm:h-10 sm:w-10"
      >
        <ChevronRight
          className="h-8 w-8 drop-shadow-[0_1px_3px_rgba(0,0,0,0.6)]"
          strokeWidth={2.25}
          aria-hidden="true"
        />
      </button>
    </div>
  );
}
