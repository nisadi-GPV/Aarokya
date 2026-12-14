import React from "react";
import { Navbar } from "./Navbar";
import { HeroSection } from "./HeroSection";
import { WelcomeSection } from "./WelcomeSection";
import { ServicesSection } from "./ServicesSection";
import { ParallaxSection } from "./ParallaxSection";
import { WhyChooseSection } from "./WhyChooseSection";
import { FeaturedTreatmentsSection } from "./FeaturedTreatmentsSection";
import { ContactSection } from "./ContactSection";
import { Footer } from "./Footer";

export function HomePageClient() {
  return (
    <>
      <Navbar />
      <main id="main-content">
        <HeroSection />
        <WelcomeSection />
        <ServicesSection />
        <ParallaxSection />
        <WhyChooseSection />
        <FeaturedTreatmentsSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
