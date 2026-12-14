"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Calendar, Menu, Phone, X } from "lucide-react";
import { AarokyaLogo } from "@/components/AarokyaLogo";
import { CLINIC_INFO, NAV_LINKS } from "@/data/clinic-data";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 28);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) {
      document.body.style.overflow = "";
      return;
    }

    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
      }
    };

    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setMobileOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("resize", handleResize);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("resize", handleResize);
    };
  }, [mobileOpen]);

  const primaryPhone = CLINIC_INFO.phones[0];

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        isScrolled || mobileOpen
          ? "bg-white/96 shadow-[0_10px_32px_-14px_rgba(17,17,17,0.14)] backdrop-blur-md"
          : "bg-transparent"
      }`}
    >
      <div
        aria-hidden="true"
        className={`h-[2px] w-full bg-gradient-to-r from-[#8D0035] via-[#E60050] to-[#8D0035] transition-opacity duration-300 ${
          isScrolled || mobileOpen ? "opacity-100" : "opacity-0"
        }`}
      />

      <nav
        aria-label="Primary Navigation"
        className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3.5 sm:px-6 lg:px-8"
      >
        <a
          href="#home"
          onClick={() => setMobileOpen(false)}
          aria-label={`${CLINIC_INFO.name} — Back to top`}
          className="rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E60050]"
        >
          <AarokyaLogo variant="dark" compact={isScrolled} />
        </a>

        <div className="hidden items-center gap-8 lg:flex">
          <ul className="flex items-center gap-7">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="group relative py-1.5 text-sm font-medium text-[#111111]/85 transition-colors duration-200 hover:text-[#8D0035] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E60050]"
                >
                  {link.label}
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-[2px] origin-left scale-x-0 rounded-full bg-[#E60050] transition-transform duration-300 ease-out group-hover:scale-x-100 group-focus-visible:scale-x-100"
                  />
                </a>
              </li>
            ))}
          </ul>

          <a
            href="#contact"
            className="btn-luxury-pink inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8D0035]"
          >
            <Calendar className="h-4 w-4" aria-hidden="true" />
            Book an Appointment
          </a>
        </div>

        <div className="flex items-center gap-2.5 lg:hidden">
          <a
            href={primaryPhone.href}
            aria-label={`Call ${CLINIC_INFO.name} on ${primaryPhone.display}`}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#8D0035]/15 bg-[#F8F3F5] text-[#8D0035] transition-colors hover:border-[#E60050] hover:bg-[#E60050] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E60050]"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#111111]/12 bg-white text-[#111111] transition-colors hover:border-[#E60050]/40 hover:text-[#8D0035] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E60050]"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav-drawer"
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, height: 0 }}
            animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, height: "auto" }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-[#8D0035]/10 bg-white lg:hidden"
          >
            <div className="mx-auto max-w-7xl space-y-5 px-5 py-6 sm:px-6">
              <ul className="space-y-1">
                {NAV_LINKS.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      onClick={() => setMobileOpen(false)}
                      className="block rounded-xl px-3.5 py-2.5 text-base font-medium text-[#111111] transition-colors hover:bg-[#F8F3F5] hover:text-[#8D0035]"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>

              <div className="border-t border-[#8D0035]/10 pt-5">
                <a
                  href="#contact"
                  onClick={() => setMobileOpen(false)}
                  className="btn-luxury-pink flex w-full items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold"
                >
                  <Calendar className="h-4 w-4" aria-hidden="true" />
                  Book an Appointment
                </a>

                <div className="mt-4">
                  <p className="mb-2.5 text-xs font-semibold tracking-[0.16em] text-[#8D0035] uppercase">
                    Direct Telephone
                  </p>
                  <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    {CLINIC_INFO.phones.map((phone) => (
                      <a
                        key={phone.href}
                        href={phone.href}
                        className="flex items-center justify-center gap-2 rounded-full border border-[#8D0035]/18 bg-[#F8F3F5] px-4 py-2.5 text-sm font-semibold text-[#8D0035] transition-colors hover:border-[#E60050] hover:bg-[#E60050] hover:text-white"
                      >
                        <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                        {phone.display}
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
