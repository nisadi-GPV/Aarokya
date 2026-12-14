"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";

/**
 * Returns true when desktop-level scroll parallax should run:
 * disabled for prefers-reduced-motion and simplified on viewports < 768px.
 */
export function useParallaxEnabled(): boolean {
  const prefersReducedMotion = useReducedMotion();
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  return Boolean(isDesktop && !prefersReducedMotion);
}

interface FadeUpProps {
  children: React.ReactNode;
  delay?: number;
  duration?: number;
  y?: number;
  className?: string;
}

export function FadeUp({
  children,
  delay = 0,
  duration = 0.65,
  y = 26,
  className = "",
}: FadeUpProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{
        duration,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface ParallaxFrameProps {
  src: string;
  alt: string;
  sizes: string;
  priority?: boolean;
  offset?: number;
  scale?: number;
  className?: string;
  imageClassName?: string;
}

/**
 * Smooth scroll-linked image parallax inside a clipped architectural frame.
 * Gracefully disables intensive translation on mobile or reduced-motion.
 */
export function ParallaxFrame({
  src,
  alt,
  sizes,
  priority = false,
  offset = 36,
  scale = 1.1,
  className = "",
  imageClassName = "",
}: ParallaxFrameProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const parallaxEnabled = useParallaxEnabled();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [-offset, offset]);

  return (
    <div ref={containerRef} className={`relative overflow-hidden ${className}`}>
      <motion.div
        style={
          parallaxEnabled
            ? { y, scale }
            : { y: 0, scale: 1 }
        }
        className="relative h-full w-full will-change-transform"
      >
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          sizes={sizes}
          className={`object-cover ${imageClassName}`}
        />
      </motion.div>
    </div>
  );
}
