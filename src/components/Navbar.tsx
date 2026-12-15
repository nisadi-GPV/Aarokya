"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CalendarCheck, Menu, Phone, X } from "lucide-react";
import { AarokyaLogo } from "./AarokyaLogo";
import { CLINIC_INFO, NAV_LINKS } from "@/data/clinic-data";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeHref, setActiveHref] = useState<string>("#home");

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 28);

      const scrollOffset = window.scrollY + 140;
      let current = "#home";
      for (const link of NAV_LINKS) {
        const id = link.href.replace("#", "");
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollOffset) {
          current = link.href;
        }
      }
      setActiveHref(current);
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

  const handleNavClick = (href?: string) => {
    if (href) {
      setActiveHref(href);
    }
    setMobileMenuOpen(false);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        isScrolled || mobileMenuOpen
          ? "border-b border-brand-border bg-brand-warm/96 shadow-[0_8px_30px_rgba(82,0,35,0.08)] backdrop-blur-md"
          : "border-b border-transparent bg-brand-warm/80 backdrop-blur-xs"
      }`}
    >
      {/* Signature top burgundy accent line on scroll */}
      <div
        className={`h-[2px] w-full bg-gradient-to-r from-brand-deep via-brand-primary to-brand-medium transition-opacity duration-300 ${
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
          onClick={() => handleNavClick("#home")}
          className="rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary"
          aria-label="Aarokya Dental Care Home"
        >
          <AarokyaLogo variant="dark" />
        </a>

        {/* Right: Desktop Navigation Links + CTA */}
        <div className="hidden items-center gap-7 lg:flex">
          <ul className="flex items-center gap-7">
            {NAV_LINKS.map((link) => {
              const isActive = activeHref === link.href;
              return (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => handleNavClick(link.href)}
                    aria-current={isActive ? "page" : undefined}
                    className={`group relative py-2 text-sm font-medium tracking-wide transition-colors focus:outline-none focus-visible:text-brand-primary ${
                      isActive
                        ? "font-semibold text-brand-primary"
                        : "text-brand-foreground/85 hover:text-brand-primary"
                    }`}
                  >
                    {link.label}
                    <span
                      className={`absolute inset-x-0 bottom-0 h-[2px] origin-left rounded-full bg-brand-primary transition-transform duration-300 ${
                        isActive
                          ? "scale-x-100"
                          : "scale-x-0 group-hover:scale-x-100"
                      }`}
                    />
                  </a>
                </li>
              );
            })}
          </ul>

          <a
            href="#contact"
            className="btn-brand-primary inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-dark focus-visible:ring-offset-2"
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
            className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-brand-soft text-brand-primary transition-colors hover:bg-brand-primary hover:text-white"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation-menu"
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-brand-border bg-white text-brand-foreground shadow-sm transition-colors hover:border-brand-primary/50 hover:text-brand-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary"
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
            className="border-t border-brand-border bg-brand-warm shadow-2xl lg:hidden"
          >
            <div className="mx-auto max-w-[1680px] px-3 py-6 sm:px-5">
              <ul className="flex flex-col space-y-1">
                {NAV_LINKS.map((link) => {
                  const isActive = activeHref === link.href;
                  return (
                    <li key={link.href}>
                      <a
                        href={link.href}
                        onClick={() => handleNavClick(link.href)}
                        aria-current={isActive ? "page" : undefined}
                        className={`flex items-center justify-between rounded-xl px-4 py-3.5 text-base font-medium transition-colors ${
                          isActive
                            ? "bg-brand-soft font-semibold text-brand-primary"
                            : "text-brand-foreground hover:bg-brand-soft/75 hover:text-brand-primary"
                        }`}
                      >
                        <span>{link.label}</span>
                        <span
                          className={`h-2 w-2 rounded-full transition-colors ${
                            isActive
                              ? "bg-brand-primary"
                              : "bg-brand-primary/35"
                          }`}
                        />
                      </a>
                    </li>
                  );
                })}
              </ul>

              <div className="mt-6 space-y-3 border-t border-brand-border pt-6">
                <a
                  href="#contact"
                  onClick={() => handleNavClick("#contact")}
                  className="btn-brand-primary flex w-full items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold"
                >
                  <CalendarCheck className="h-4 w-4" aria-hidden="true" />
                  <span>Book an Appointment</span>
                </a>

                <div className="grid grid-cols-2 gap-2.5">
                  {CLINIC_INFO.phones.map((phone) => (
                    <a
                      key={phone.display}
                      href={phone.href}
                      className="btn-brand-secondary flex items-center justify-center gap-1.5 rounded-full px-3 py-2.5 text-xs font-semibold"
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
