import {
  Facebook,
  Instagram,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import { AarokyaLogo } from "@/components/AarokyaLogo";
import { CLINIC_INFO, FOOTER_QUICK_LINKS } from "@/data/clinic-data";

const SOCIAL_PLACEHOLDERS = [
  { label: "Facebook", icon: Facebook, href: "#contact" },
  { label: "Instagram", icon: Instagram, href: "#contact" },
  { label: "Messaging", icon: MessageCircle, href: CLINIC_INFO.phones[0].href },
] as const;

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden bg-[#8D0035] text-white">
      {/* Top Pink Gradient Accent Strip */}
      <div
        aria-hidden="true"
        className="h-1 w-full bg-gradient-to-r from-[#6D0029] via-[#E60050] to-[#6D0029]"
      />

      {/* Ambient Radial Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 h-80 w-80 rounded-full bg-[#E60050]/25 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-28 -left-20 h-80 w-80 rounded-full bg-[#6D0029]/80 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-5 pt-16 pb-10 sm:px-6 lg:px-8 lg:pt-20">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-12 lg:gap-10">
          {/* Column 1: Brand Identity */}
          <div className="lg:col-span-5">
            <a
              href="#home"
              aria-label={`${CLINIC_INFO.name} — Back to top`}
              className="inline-block rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              <AarokyaLogo variant="light" />
            </a>

            <p className="mt-5 max-w-md text-sm leading-relaxed text-white/80">
              Thoughtful, comprehensive dental care in Nelliyaddy—bringing
              together preventive dentistry, dental implants, orthodontics, and
              gentle restorative treatments for every smile.
            </p>

            {/* Social & Messaging Icon Placeholders */}
            <div
              aria-label="Clinic channels"
              className="mt-6 flex items-center gap-3"
            >
              {SOCIAL_PLACEHOLDERS.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    aria-label={`${CLINIC_INFO.name} ${social.label}`}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white/90 transition-all duration-200 hover:border-[#E60050] hover:bg-[#E60050] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="lg:col-span-3">
            <h3 className="font-serif text-lg font-semibold text-white">
              Quick Links
            </h3>
            <ul className="mt-5 space-y-3">
              {FOOTER_QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="inline-flex items-center gap-2 text-sm text-white/80 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                  >
                    <span
                      aria-hidden="true"
                      className="h-1 w-1 rounded-full bg-[#E60050]"
                    />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Contact Details */}
          <div className="lg:col-span-4">
            <h3 className="font-serif text-lg font-semibold text-white">
              Contact Details
            </h3>

            <ul className="mt-5 space-y-4 text-sm text-white/85">
              <li className="flex items-start gap-3">
                <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/10 text-[#F8F3F5]">
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                </span>
                <span className="leading-relaxed">{CLINIC_INFO.address}</span>
              </li>

              <li className="flex items-start gap-3">
                <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/10 text-[#F8F3F5]">
                  <Phone className="h-4 w-4" aria-hidden="true" />
                </span>
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1 leading-relaxed">
                  {CLINIC_INFO.phones.map((phone, idx) => (
                    <span
                      key={phone.href}
                      className="inline-flex items-center gap-2"
                    >
                      <a
                        href={phone.href}
                        className="font-medium text-white/90 transition-colors hover:text-white hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                      >
                        {phone.display}
                      </a>
                      {idx < CLINIC_INFO.phones.length - 1 && (
                        <span aria-hidden="true" className="text-white/40">
                          /
                        </span>
                      )}
                    </span>
                  ))}
                </div>
              </li>

              <li className="flex items-start gap-3">
                <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/10 text-[#F8F3F5]">
                  <Mail className="h-4 w-4" aria-hidden="true" />
                </span>
                <a
                  href={CLINIC_INFO.emailHref}
                  className="break-all font-medium text-white/90 transition-colors hover:text-white hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  {CLINIC_INFO.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-14 flex flex-col items-center justify-between gap-3 border-t border-white/15 pt-7 text-center text-xs text-white/75 sm:flex-row sm:text-left">
          <p>
            &copy; {currentYear} {CLINIC_INFO.name}. All rights reserved.
          </p>
          <p>
            {CLINIC_INFO.tagline} &bull; {CLINIC_INFO.address}
          </p>
        </div>
      </div>
    </footer>
  );
}
