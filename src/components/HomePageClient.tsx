"use client";

import { MotionConfig } from "framer-motion";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { WelcomeSection } from "@/components/WelcomeSection";
import { ServicesSection } from "@/components/ServicesSection";
import { ParallaxBanner } from "@/components/ParallaxBanner";
import { WhyChooseSection } from "@/components/WhyChooseSection";
import { FeaturedTreatmentsSection } from "@/components/FeaturedTreatmentsSection";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";

export function HomePageClient() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-white text-[#111111]">
        <Navbar />
        <main id="main-content">
          <HeroSection />
          <WelcomeSection />
          <ServicesSection />
          <ParallaxBanner />
          <WhyChooseSection />
          <FeaturedTreatmentsSection />
          <ContactSection />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
}
