import Image from "next/image";
import { CLINIC_INFO } from "@/data/clinic-data";

interface AarokyaLogoProps {
  variant?: "dark" | "light";
  compact?: boolean;
  className?: string;
}

export function AarokyaLogo({
  variant = "dark",
  compact = false,
  className = "",
}: AarokyaLogoProps) {
  const isLight = variant === "light";

  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <span
        className={`relative shrink-0 transition-all duration-300 ${
          isLight
            ? "flex h-12 w-12 items-center justify-center rounded-xl bg-white p-1.5 shadow-md ring-1 ring-white/25"
            : compact
              ? "h-10 w-10"
              : "h-11 w-11 sm:h-12 sm:w-12"
        }`}
      >
        <Image
          src="/images/logo.png"
          alt={`${CLINIC_INFO.name} emblem`}
          width={48}
          height={48}
          priority
          className="h-full w-full object-contain"
        />
      </span>

      <span className="flex flex-col leading-none">
        <span
          className={`font-serif font-semibold tracking-tight transition-all duration-300 ${
            compact ? "text-base sm:text-lg" : "text-lg sm:text-[1.2rem]"
          } ${isLight ? "text-white" : "text-[#111111]"}`}
        >
          {CLINIC_INFO.name}
        </span>
        <span
          className={`mt-1 font-sans text-[0.62rem] font-semibold tracking-[0.16em] uppercase sm:text-[0.66rem] ${
            isLight ? "text-white/80" : "text-[#8D0035]"
          }`}
        >
          {CLINIC_INFO.tagline}
        </span>
      </span>
    </span>
  );
}
