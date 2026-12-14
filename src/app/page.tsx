import React from "react";
import { HomePageClient } from "@/components/HomePageClient";
import { Footer } from "@/components/Footer";

export default function HomePage() {
  return (
    <div className="relative min-h-screen bg-white text-[#111111]">
      <HomePageClient />
      <Footer />
    </div>
  );
}
