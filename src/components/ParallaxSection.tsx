import React from "react";
import { ArrowRight } from "lucide-react";

export interface ParallaxSectionProps {
  /** Small uppercase eyebrow badge above the heading */
  eyebrow?: string;
  /** Primary heading text */
  heading?: string;
  /** Optional italic accented portion appended to the heading */
  headingAccent?: string;
  /** Supporting paragraph text */
  description?: string;
  /** Optional call-to-action button label */
  ctaLabel?: string;
  /** Optional call-to-action link target */
  ctaHref?: string;
  /** Local image path under /public used as the fixed parallax background */
  backgroundImage?: string;
  /** Start color for deep burgundy gradient overlay */
  overlayStart?: string;
  /** End color for primary burgundy gradient overlay */
  overlayEnd?: string;
  /** Accessible landmark label */
  ariaLabel?: string;
  /** Optional HTML id for anchor navigation */
  id?: string;
}

export function ParallaxSection({
  eyebrow = "Aarokya Dental Care",
  heading = "Your Smile. Your Confidence.",
  headingAccent = "Our Care.",
  description = "Every smile tells a story. Let us help you keep yours healthy and beautiful.",
  ctaLabel = "Get in Touch",
  ctaHref = "#contact",
  backgroundImage = "/images/parallax-banner-smile.jpg",
  overlayStart = "rgba(82, 0, 35, 0.88)",
  overlayEnd = "rgba(160, 5, 65, 0.78)",
  ariaLabel = "Aarokya Dental Care Smile Philosophy",
  id,
}: ParallaxSectionProps) {
  const sectionStyle = {
    "--parallax-bg-image": `url("${backgroundImage}")`,
    "--parallax-overlay-start": overlayStart,
    "--parallax-overlay-end": overlayEnd,
  } as React.CSSProperties;

  return (
    <section
      id={id}
      aria-label={ariaLabel}
      style={sectionStyle}
      className="parallax-section isolate px-4 py-20 sm:px-6 sm:py-24 lg:px-8 lg:py-28"
    >
      {/* Subtle burgundy gradient edge transitions */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-brand-deep/45 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-brand-deep/45 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-brand-light/70 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] bg-gradient-to-r from-transparent via-brand-light/70 to-transparent"
      />

      {/* Subtle decorative architectural corner accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-4 sm:inset-7 lg:inset-10"
      >
        <span className="absolute left-0 top-0 h-7 w-7 border-l-2 border-t-2 border-brand-light/55 sm:h-10 sm:w-10" />
        <span className="absolute right-0 top-0 h-7 w-7 border-r-2 border-t-2 border-brand-light/55 sm:h-10 sm:w-10" />
        <span className="absolute bottom-0 left-0 h-7 w-7 border-b-2 border-l-2 border-brand-light/55 sm:h-10 sm:w-10" />
        <span className="absolute bottom-0 right-0 h-7 w-7 border-b-2 border-r-2 border-brand-light/55 sm:h-10 sm:w-10" />
      </div>

      {/* Centered Content */}
      <div className="relative z-10 mx-auto max-w-3xl px-4 sm:px-6">
        {eyebrow && (
          <span className="inline-flex items-center gap-2 rounded-full border border-brand-light/40 bg-brand-deep/40 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.24em] text-white backdrop-blur-sm">
            {eyebrow}
          </span>
        )}

        <h2 className="mt-6 font-serif text-3xl font-semibold leading-[1.15] tracking-tight text-white sm:text-5xl lg:text-[3.35rem]">
          {heading}
          {headingAccent && (
            <>
              {" "}
              <span className="italic text-brand-light">{headingAccent}</span>
            </>
          )}
        </h2>

        {description && (
          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-white/92 sm:text-lg sm:leading-8">
            {description}
          </p>
        )}

        {ctaLabel && ctaHref && (
          <div className="mt-9 flex justify-center">
            <a
              href={ctaHref}
              className="group inline-flex items-center gap-2.5 rounded-full bg-white px-8 py-3.5 text-sm font-semibold text-brand-primary shadow-xl shadow-black/25 transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-soft hover:text-brand-dark hover:shadow-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-brand-deep sm:px-9 sm:py-4 sm:text-[15px]"
            >
              <span>{ctaLabel}</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </a>
          </div>
        )}
      </div>
    </section>
  );
}
