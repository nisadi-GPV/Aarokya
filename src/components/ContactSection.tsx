"use client";

import { ExternalLink, Mail, MapPin, Phone } from "lucide-react";
import { FadeUp } from "@/components/MotionPrimitives";
import { CLINIC_INFO } from "@/data/clinic-data";

export function ContactSection() {
  const primaryPhone = CLINIC_INFO.phones[0];

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative overflow-hidden bg-[#F8F3F5] py-20 sm:py-24 lg:py-32"
    >
      {/* Subtle Floating Ambient Gradients */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 -left-20 h-80 w-80 rounded-full bg-[#E60050]/8 blur-3xl animate-float-slow"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 bottom-0 h-96 w-96 rounded-full bg-[#8D0035]/8 blur-3xl animate-float-reverse"
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Column: Editorial Invitation & Direct Action CTAs */}
          <FadeUp className="lg:col-span-5">
            <p className="inline-flex items-center gap-2 rounded-full border border-[#8D0035]/18 bg-white px-4 py-1.5 text-xs font-semibold tracking-[0.2em] text-[#8D0035] uppercase">
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-[#E60050]"
              />
              Contact &amp; Location
            </p>

            <h2
              id="contact-heading"
              className="mt-5 font-serif text-3xl leading-[1.15] font-semibold tracking-tight text-[#111111] sm:text-4xl lg:text-[2.75rem]"
            >
              Ready to Give Your Smile the{" "}
              <span className="italic text-[#8D0035]">Care It Deserves?</span>
            </h2>

            <p className="mt-5 text-base leading-relaxed text-[#111111]/72 sm:text-[1.05rem]">
              Reach out to our team by phone or email to arrange your visit,
              discuss a treatment option, or ask any questions before coming in.
              We welcome patients across Nelliyaddy and surrounding areas.
            </p>

            <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:flex-wrap">
              <a
                href={primaryPhone.href}
                className="btn-luxury-pink inline-flex items-center justify-center gap-2.5 rounded-full px-7 py-3.5 text-sm font-semibold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8D0035]"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                Call Us Now
              </a>

              <a
                href={CLINIC_INFO.emailHref}
                className="inline-flex items-center justify-center gap-2.5 rounded-full border border-[#8D0035]/35 bg-white px-7 py-3.5 text-sm font-semibold text-[#8D0035] transition-all duration-200 hover:border-[#8D0035] hover:bg-[#8D0035] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E60050]"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                Email Clinic
              </a>
            </div>
          </FadeUp>

          {/* Right Column: Signature White Contact Card */}
          <FadeUp delay={0.1} className="lg:col-span-7">
            <div className="overflow-hidden rounded-[2rem] border border-[#8D0035]/12 bg-white shadow-[0_26px_70px_-28px_rgba(141,0,53,0.22)]">
              {/* Top Burgundy-to-Pink Accent Bar */}
              <div
                aria-hidden="true"
                className="h-1.5 w-full bg-gradient-to-r from-[#8D0035] via-[#E60050] to-[#8D0035]"
              />

              <div className="p-6 sm:p-8 lg:p-9">
                {/* Clinic Card Header */}
                <div className="border-b border-[#F4F4F6] pb-6">
                  <p className="text-[0.68rem] font-semibold tracking-[0.22em] text-[#E60050] uppercase">
                    {CLINIC_INFO.tagline}
                  </p>
                  <h3 className="mt-1.5 font-serif text-2xl font-semibold text-[#111111] sm:text-3xl">
                    {CLINIC_INFO.name}
                  </h3>
                </div>

                {/* Three Separate Contact Detail Cards */}
                <div className="mt-6 space-y-4">
                  {/* 1. Location Card */}
                  <div className="group flex items-start gap-4 rounded-2xl border border-[#8D0035]/10 bg-[#F8F3F5]/55 p-4 transition-all duration-200 hover:border-[#E60050]/40 hover:bg-[#F8F3F5] sm:p-5">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-[#8D0035] shadow-xs ring-1 ring-[#8D0035]/12 transition-colors group-hover:bg-[#E60050] group-hover:text-white group-hover:ring-[#E60050]">
                      <MapPin className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[0.68rem] font-semibold tracking-[0.18em] text-[#8D0035] uppercase">
                        Location
                      </p>
                      <p className="mt-1 text-base font-semibold text-[#111111]">
                        {CLINIC_INFO.address}
                      </p>
                    </div>
                  </div>

                  {/* 2. Phone Card */}
                  <div className="group flex items-start gap-4 rounded-2xl border border-[#8D0035]/10 bg-[#F8F3F5]/55 p-4 transition-all duration-200 hover:border-[#E60050]/40 hover:bg-[#F8F3F5] sm:p-5">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-[#8D0035] shadow-xs ring-1 ring-[#8D0035]/12 transition-colors group-hover:bg-[#E60050] group-hover:text-white group-hover:ring-[#E60050]">
                      <Phone className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="text-[0.68rem] font-semibold tracking-[0.18em] text-[#8D0035] uppercase">
                        Phone
                      </p>
                      <div className="mt-2 flex flex-wrap items-center gap-2">
                        {CLINIC_INFO.phones.map((phone, idx) => (
                          <span
                            key={phone.href}
                            className="inline-flex items-center gap-2"
                          >
                            <a
                              href={phone.href}
                              className="inline-flex items-center rounded-full border border-[#8D0035]/18 bg-white px-3.5 py-1.5 text-sm font-semibold text-[#111111] transition-colors hover:border-[#E60050] hover:bg-[#E60050] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E60050]"
                            >
                              {phone.display}
                            </a>
                            {idx < CLINIC_INFO.phones.length - 1 && (
                              <span
                                aria-hidden="true"
                                className="text-sm font-medium text-[#8D0035]/45"
                              >
                                /
                              </span>
                            )}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* 3. Email Card */}
                  <div className="group flex items-start gap-4 rounded-2xl border border-[#8D0035]/10 bg-[#F8F3F5]/55 p-4 transition-all duration-200 hover:border-[#E60050]/40 hover:bg-[#F8F3F5] sm:p-5">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-[#8D0035] shadow-xs ring-1 ring-[#8D0035]/12 transition-colors group-hover:bg-[#E60050] group-hover:text-white group-hover:ring-[#E60050]">
                      <Mail className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[0.68rem] font-semibold tracking-[0.18em] text-[#8D0035] uppercase">
                        Email
                      </p>
                      <a
                        href={CLINIC_INFO.emailHref}
                        className="mt-1 inline-block break-all text-base font-semibold text-[#111111] underline decoration-[#8D0035]/25 underline-offset-4 transition-colors hover:text-[#E60050] hover:decoration-[#E60050] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E60050]"
                      >
                        {CLINIC_INFO.email}
                      </a>
                    </div>
                  </div>
                </div>

                {/* Architectural Map Placeholder & Google Maps Link */}
                <div className="relative mt-6 overflow-hidden rounded-2xl border border-[#8D0035]/14 bg-[#F8F3F5] p-5 sm:p-6">
                  {/* Subtle Architectural Grid Pattern */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 opacity-65"
                    style={{
                      backgroundImage:
                        "linear-gradient(to right, rgba(141, 0, 53, 0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(141, 0, 53, 0.08) 1px, transparent 1px)",
                      backgroundSize: "28px 28px",
                    }}
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-10 -bottom-10 h-36 w-36 rounded-full bg-white/80 blur-2xl"
                  />

                  <div className="relative flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-center">
                    <div className="flex items-center gap-4">
                      <span className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#8D0035] text-white shadow-[0_12px_24px_-8px_rgba(141,0,53,0.55)] ring-4 ring-white">
                        <MapPin className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <div>
                        <p className="text-[0.68rem] font-semibold tracking-[0.18em] text-[#E60050] uppercase">
                          Find Us on the Map
                        </p>
                        <p className="mt-0.5 font-serif text-base font-semibold text-[#111111] sm:text-lg">
                          {CLINIC_INFO.name} &bull; {CLINIC_INFO.address}
                        </p>
                      </div>
                    </div>

                    <a
                      href={CLINIC_INFO.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex w-full shrink-0 items-center justify-center gap-2 rounded-full border border-[#8D0035]/25 bg-white px-5 py-2.5 text-xs font-semibold text-[#8D0035] shadow-xs transition-all duration-200 hover:border-[#E60050] hover:bg-[#E60050] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E60050] sm:w-auto sm:text-sm"
                    >
                      Open in Google Maps
                      <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}
