import React from "react";
import Image from "next/image";

interface AarokyaLogoProps {
  variant?: "dark" | "light";
  compact?: boolean;
  className?: string;
}

/**
 * Aarokya Dental Care brand mark using /images/logo.png.
 */
export function AarokyaLogo({
  variant = "dark",
  compact = false,
  className = "",
}: AarokyaLogoProps) {
  const isLight = variant === "light";

  return (
    <div className={`inline-flex items-center gap-3 select-none ${className}`}>
      {/* Emblem */}
      <div
        className={`relative flex shrink-0 items-center justify-center transition-transform duration-300 ${
          compact ? "h-11 w-11" : "h-12 w-12 sm:h-14 sm:w-14"
        } ${
          isLight
            ? "rounded-xl bg-white p-1.5 shadow-md shadow-black/15 ring-1 ring-white/25"
            : ""
        }`}
      >
        <Image
          src="/images/logo.png"
          alt="Aarokya Dental Care logo"
          width={56}
          height={56}
          priority
          className="h-full w-full object-contain"
        />
      </div>

      {/* Wordmark */}
      <div className="flex flex-col leading-none">
        <span
          className={`font-serif font-semibold tracking-tight ${
            compact ? "text-lg" : "text-lg sm:text-[1.35rem]"
          } ${isLight ? "text-white" : "text-brand-foreground"}`}
        >
          Aarokya{" "}
          <span className={isLight ? "text-brand-light" : "text-brand-primary"}>
            Dental Care
          </span>
        </span>
        <span
          className={`mt-1 text-[9px] font-medium uppercase tracking-[0.2em] sm:text-[10px] ${
            isLight ? "text-white/80" : "text-brand-dark/85"
          }`}
        >
          Dental Implant &amp; Orthodontic Center
        </span>
      </div>
    </div>
  );
}
