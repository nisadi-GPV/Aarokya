"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CalendarCheck, Menu, Phone, X } from "lucide-react";
import { AarokyaLogo } from "./AarokyaLogo";
import { CLINIC_INFO, NAV_LINKS } from "@/data/clinic-data";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 28);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  const handleNavClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        isScrolled || mobileMenuOpen
          ? "bg-white/96 shadow-[0_8px_30px_rgba(17,17,17,0.06)] backdrop-blur-md border-b border-[#E60050]/15"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      {/* Subtle signature top pink accent line on scroll */}
      <div
        className={`h-[2px] w-full bg-gradient-to-r from-[#8D0035] via-[#E60050] to-[#8D0035] transition-opacity duration-300 ${
          isScrolled ? "opacity-100" : "opacity-0"
        }`}
      />

      <nav
        aria-label="Primary Navigation"
        className="mx-auto flex h-20 max-w-[1680px] items-center justify-between px-3 sm:px-5 lg:px-10 xl:px-12"
      >
        {/* Left: Aarokya Dental Care Logo */}
        <a
          href="#home"
          onClick={handleNavClick}
          className="focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E60050] rounded-lg"
          aria-label="Aarokya Dental Care Home"
        >
          <AarokyaLogo variant="dark" />
        </a>

        {/* Right: Desktop Navigation Links + CTA */}
        <div className="hidden items-center gap-7 lg:flex">
          <ul className="flex items-center gap-7">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="group relative py-2 text-sm font-medium tracking-wide text-[#111111]/85 transition-colors hover:text-[#E60050] focus:outline-none focus-visible:text-[#E60050]"
                >
                  {link.label}
                  <span className="absolute inset-x-0 bottom-0 h-[2px] origin-left scale-x-0 rounded-full bg-[#E60050] transition-transform duration-300 group-hover:scale-x-100" />
                </a>
              </li>
            ))}
          </ul>

          <a
            href="#contact"
            className="btn-luxury-pink inline-flex items-center gap-2 rounded-full bg-[#E60050] px-6 py-3 text-sm font-semibold text-white shadow-md shadow-[#E60050]/25 hover:bg-[#CC0046] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8D0035] focus-visible:ring-offset-2"
          >
            <CalendarCheck className="h-4 w-4" aria-hidden="true" />
            <span>Book an Appointment</span>
          </a>
        </div>

        {/* Mobile Actions */}
        <div className="flex items-center gap-2.5 lg:hidden">
          <a
            href={CLINIC_INFO.phones[0].href}
            aria-label={`Call Aarokya Dental Care at ${CLINIC_INFO.phones[0].display}`}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#F8F3F5] text-[#E60050] transition-colors hover:bg-[#E60050] hover:text-white"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation-menu"
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#111111]/10 bg-white/90 text-[#111111] shadow-sm transition-colors hover:border-[#E60050]/40 hover:text-[#E60050] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E60050]"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Slide-Down Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            id="mobile-navigation-menu"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="border-t border-[#E60050]/10 bg-white shadow-2xl lg:hidden"
          >
            <div className="mx-auto max-w-[1680px] px-3 py-6 sm:px-5">
              <ul className="flex flex-col space-y-1">
                {NAV_LINKS.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      onClick={handleNavClick}
                      className="flex items-center justify-between rounded-xl px-4 py-3.5 text-base font-medium text-[#111111] transition-colors hover:bg-[#F8F3F5] hover:text-[#E60050]"
                    >
                      <span>{link.label}</span>
                      <span className="h-1.5 w-1.5 rounded-full bg-[#E60050]/40" />
                    </a>
                  </li>
                ))}
              </ul>

              <div className="mt-6 space-y-3 border-t border-[#F4F4F6] pt-6">
                <a
                  href="#contact"
                  onClick={handleNavClick}
                  className="btn-luxury-pink flex w-full items-center justify-center gap-2 rounded-full bg-[#E60050] px-6 py-3.5 text-sm font-semibold text-white shadow-md shadow-[#E60050]/20 hover:bg-[#CC0046]"
                >
                  <CalendarCheck className="h-4 w-4" aria-hidden="true" />
                  <span>Book an Appointment</span>
                </a>

                <div className="grid grid-cols-2 gap-2.5">
                  {CLINIC_INFO.phones.map((phone) => (
                    <a
                      key={phone.display}
                      href={phone.href}
                      className="flex items-center justify-center gap-1.5 rounded-full border border-[#8D0035]/20 bg-[#F8F3F5] px-3 py-2.5 text-xs font-semibold text-[#8D0035] transition-colors hover:bg-[#8D0035] hover:text-white"
                    >
                      <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{phone.display}</span>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
