"use client";

import React from "react";
import { ExternalLink, Mail, MapPin, Phone } from "lucide-react";
import { CLINIC_INFO } from "@/data/clinic-data";
import { FadeUp } from "./MotionPrimitives";

const GOOGLE_MAPS_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  `${CLINIC_INFO.name}, ${CLINIC_INFO.address}`
)}`;

export function ContactSection() {
  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-brand-soft py-20 sm:py-28 lg:py-32"
    >
      {/* Decorative Burgundy Editorial Shapes */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="animate-float-slow absolute -left-24 -top-24 h-80 w-80 rounded-full bg-gradient-to-br from-brand-primary/18 via-brand-medium/10 to-transparent blur-3xl" />
        <div className="animate-float-reverse absolute -bottom-28 -right-24 h-96 w-96 rounded-full bg-gradient-to-tl from-brand-dark/18 via-brand-primary/12 to-transparent blur-3xl" />
        <div className="hidden lg:block absolute right-12 top-14 h-20 w-20 rounded-full border border-brand-primary/20" />
        <div className="hidden lg:block absolute left-10 bottom-20 h-14 w-14 rounded-2xl rotate-12 border border-brand-dark/20" />
      </div>

      <div className="relative mx-auto max-w-[1680px] px-3 sm:px-5 lg:px-10 xl:px-12">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Column: Editorial Intro & Direct Actions */}
          <div className="lg:col-span-5">
            <FadeUp>
              <span className="inline-flex items-center gap-2 rounded-full border border-brand-primary/25 bg-white px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.22em] text-brand-primary">
                Contact &amp; Location
              </span>
            </FadeUp>

            <FadeUp delay={0.08}>
              <h2 className="mt-5 font-serif text-3xl font-semibold leading-[1.15] tracking-tight text-brand-foreground sm:text-4xl lg:text-[2.85rem]">
                Ready to Give Your Smile the{" "}
                <span className="italic text-brand-primary">
                  Care It Deserves?
                </span>
              </h2>
            </FadeUp>

            <FadeUp delay={0.14}>
              <p className="mt-5 text-base leading-relaxed text-brand-foreground/78 sm:text-lg">
                Reach out to {CLINIC_INFO.name} directly by phone or email, or
                visit our clinic in Nelliyaddy to speak with our dental team.
              </p>
            </FadeUp>

            {/* Primary Direct Contact Actions */}
            <FadeUp delay={0.2}>
              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <a
                  href={CLINIC_INFO.phones[0].href}
                  className="btn-brand-primary inline-flex items-center gap-2.5 rounded-full px-7 py-3.5 text-sm font-semibold focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-dark focus-visible:ring-offset-2"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  <span>Call Us Now</span>
                </a>

                <a
                  href={`mailto:${CLINIC_INFO.email}`}
                  className="btn-brand-secondary inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary focus-visible:ring-offset-2"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>Email Clinic</span>
                </a>
              </div>
            </FadeUp>
          </div>

          {/* Right Column: Clinic Contact Information & Location Map */}
          <FadeUp delay={0.14} className="lg:col-span-7">
            <div className="relative overflow-hidden rounded-[2rem] border border-brand-border bg-white p-6 shadow-[0_28px_65px_-22px_rgba(82,0,35,0.2)] sm:p-9 lg:p-10">
              {/* Top Deep-to-Primary Burgundy Signature Strip */}
              <div
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-brand-deep via-brand-primary to-brand-medium"
              />

              {/* Clinic Header */}
              <div className="border-b border-brand-border pb-6">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-primary">
                  {CLINIC_INFO.tagline}
                </p>
                <h3 className="mt-1.5 font-serif text-2xl font-semibold text-brand-foreground sm:text-[1.85rem]">
                  {CLINIC_INFO.name}
                </h3>
              </div>

              {/* Separate Contact Detail Cards */}
              <div className="mt-6 space-y-4">
                {/* Location Card */}
                <div className="group flex items-start gap-4 rounded-2xl border border-brand-border bg-brand-soft/65 p-5 transition-all duration-300 hover:border-brand-primary hover:bg-brand-warm hover:shadow-[0_14px_30px_-16px_rgba(160,5,65,0.22)]">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-soft text-brand-primary shadow-xs ring-1 ring-brand-primary/20 transition-colors duration-300 group-hover:bg-brand-primary group-hover:text-white">
                    <MapPin className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-primary">
                      Location
                    </p>
                    <p className="mt-1 text-base font-semibold text-brand-foreground">
                      {CLINIC_INFO.address}
                    </p>
                  </div>
                </div>

                {/* Phone Card */}
                <div className="group flex items-start gap-4 rounded-2xl border border-brand-border bg-brand-soft/65 p-5 transition-all duration-300 hover:border-brand-primary hover:bg-brand-warm hover:shadow-[0_14px_30px_-16px_rgba(160,5,65,0.22)]">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-soft text-brand-primary shadow-xs ring-1 ring-brand-primary/20 transition-colors duration-300 group-hover:bg-brand-primary group-hover:text-white">
                    <Phone className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-primary">
                      Phone
                    </p>
                    <div className="mt-1.5 flex flex-wrap items-center gap-x-2.5 gap-y-2">
                      {CLINIC_INFO.phones.map((phone, index) => (
                        <React.Fragment key={phone.display}>
                          <a
                            href={phone.href}
                            className="inline-flex items-center rounded-full border border-brand-primary/25 bg-white px-3.5 py-1.5 text-sm font-semibold text-brand-foreground transition-colors hover:border-brand-primary hover:bg-brand-primary hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary"
                          >
                            {phone.display}
                          </a>
                          {index < CLINIC_INFO.phones.length - 1 && (
                            <span
                              aria-hidden="true"
                              className="text-sm font-medium text-brand-muted"
                            >
                              /
                            </span>
                          )}
                        </React.Fragment>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Email Card */}
                <div className="group flex items-start gap-4 rounded-2xl border border-brand-border bg-brand-soft/65 p-5 transition-all duration-300 hover:border-brand-primary hover:bg-brand-warm hover:shadow-[0_14px_30px_-16px_rgba(160,5,65,0.22)]">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-soft text-brand-primary shadow-xs ring-1 ring-brand-primary/20 transition-colors duration-300 group-hover:bg-brand-primary group-hover:text-white">
                    <Mail className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-primary">
                      Email
                    </p>
                    <a
                      href={`mailto:${CLINIC_INFO.email}`}
                      className="mt-1 inline-block break-all text-base font-semibold text-brand-foreground transition-colors hover:text-brand-primary focus:outline-none focus-visible:underline"
                    >
                      {CLINIC_INFO.email}
                    </a>
                  </div>
                </div>
              </div>

              {/* Stylized Map Placeholder & Google Maps Link */}
              <div className="relative mt-6 overflow-hidden rounded-2xl border border-brand-primary/20 bg-gradient-to-br from-brand-soft via-brand-warm to-brand-soft p-5 sm:p-6">
                {/* Subtle architectural burgundy map grid background */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 opacity-50"
                  style={{
                    backgroundImage:
                      "linear-gradient(to right, rgba(160,5,65,0.09) 1px, transparent 1px), linear-gradient(to bottom, rgba(160,5,65,0.09) 1px, transparent 1px)",
                    backgroundSize: "28px 28px",
                  }}
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full bg-brand-primary/14 blur-2xl"
                />

                <div className="relative flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
                  <div className="flex items-center gap-3.5">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand-primary text-white shadow-md shadow-brand-primary/30 ring-4 ring-brand-light/40">
                      <MapPin className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-primary">
                        Find Us on the Map
                      </p>
                      <p className="mt-0.5 text-sm font-semibold text-brand-foreground">
                        {CLINIC_INFO.name} &bull; {CLINIC_INFO.address}
                      </p>
                    </div>
                  </div>

                  <a
                    href={GOOGLE_MAPS_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-brand-secondary inline-flex w-full shrink-0 items-center justify-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary focus-visible:ring-offset-2 sm:w-auto"
                  >
                    <span>Open in Google Maps</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}
