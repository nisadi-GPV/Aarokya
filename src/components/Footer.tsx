import React from "react";
import {
  Facebook,
  Instagram,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import { CLINIC_INFO, FOOTER_LINKS } from "@/data/clinic-data";
import { AarokyaLogo } from "./AarokyaLogo";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden bg-[#8D0035] text-white">
      {/* Signature Top Pink Accent Line */}
      <div
        aria-hidden="true"
        className="h-1 w-full bg-gradient-to-r from-[#E60050] via-[#FF669B] to-[#E60050]"
      />

      {/* Subtle architectural background glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[#E60050]/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-28 -left-20 h-72 w-72 rounded-full bg-black/20 blur-3xl"
      />

      <div className="relative mx-auto max-w-[1680px] px-3 pb-10 pt-16 sm:px-5 lg:px-10 lg:pt-20 xl:px-12">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-12 lg:gap-10">
          {/* Brand Identity Column */}
          <div className="lg:col-span-5">
            <a
              href="#home"
              aria-label="Aarokya Dental Care Home"
              className="inline-block rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <AarokyaLogo variant="light" />
            </a>

            <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/80">
              {CLINIC_INFO.name} — {CLINIC_INFO.tagline}. Dedicated to
              comfortable, attentive dental care for healthy, confident smiles
              in Nelliyaddy.
            </p>

            {/* Social Media Visual Placeholders */}
            <div className="mt-7 flex items-center gap-3">
              <span
                title="Facebook (Coming Soon)"
                aria-label="Facebook"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/8 text-white/85 transition-all hover:border-[#E60050] hover:bg-[#E60050] hover:text-white"
              >
                <Facebook className="h-4 w-4" aria-hidden="true" />
              </span>
              <span
                title="Instagram (Coming Soon)"
                aria-label="Instagram"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/8 text-white/85 transition-all hover:border-[#E60050] hover:bg-[#E60050] hover:text-white"
              >
                <Instagram className="h-4 w-4" aria-hidden="true" />
              </span>
              <a
                href={CLINIC_INFO.phones[0].href}
                title="Call or Message"
                aria-label="Phone and Messaging"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/8 text-white/85 transition-all hover:border-[#E60050] hover:bg-[#E60050] hover:text-white"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Navigation Links Column */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.22em] text-[#FFD1E1]">
              Quick Links
            </h3>
            <ul className="mt-5 space-y-3">
              {FOOTER_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="inline-flex items-center gap-2 text-sm text-white/82 transition-colors hover:text-white"
                  >
                    <span className="h-1 w-1 rounded-full bg-[#E60050]" />
                    <span>{link.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Information Column */}
          <div className="lg:col-span-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.22em] text-[#FFD1E1]">
              Contact Details
            </h3>

            <ul className="mt-5 space-y-4 text-sm text-white/85">
              <li className="flex items-start gap-3">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#FF8AB3]"
                  aria-hidden="true"
                />
                <span>{CLINIC_INFO.address}</span>
              </li>

              <li className="flex items-start gap-3">
                <Phone
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#FF8AB3]"
                  aria-hidden="true"
                />
                <div className="flex flex-col space-y-1">
                  {CLINIC_INFO.phones.map((phone) => (
                    <a
                      key={phone.display}
                      href={phone.href}
                      className="transition-colors hover:text-white hover:underline"
                    >
                      {phone.display}
                    </a>
                  ))}
                </div>
              </li>

              <li className="flex items-start gap-3">
                <Mail
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#FF8AB3]"
                  aria-hidden="true"
                />
                <a
                  href={`mailto:${CLINIC_INFO.email}`}
                  className="break-all transition-colors hover:text-white hover:underline"
                >
                  {CLINIC_INFO.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/15 pt-7 text-xs text-white/70 sm:flex-row">
          <p>
            &copy; {currentYear} {CLINIC_INFO.name}. All rights reserved.
          </p>
          <p className="text-white/60">
            Powered by{" "}
            <a
              href="https://globalpearlventures.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-white/85 underline decoration-white/35 underline-offset-4 transition-colors hover:text-white hover:decoration-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Global Pearl Ventures
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
