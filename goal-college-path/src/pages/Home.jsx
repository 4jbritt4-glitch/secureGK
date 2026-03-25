import React from "react";
import Navbar from "@/components/landing/Navbar";
import HeroSection from "@/components/landing/HeroSection";
import MissionSection from "@/components/landing/MissionSection";
import ServicesPreview from "@/components/landing/ServicesPreview";
import WhySGAR from "@/components/landing/WhySGAR";
import CTASection from "@/components/landing/CTASection";
import BookCallBanner from "@/components/landing/BookCallBanner";
import Footer from "@/components/landing/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <HeroSection />
      <MissionSection />
      <ServicesPreview />
      <BookCallBanner />
      <WhySGAR />
      <CTASection />
      <Footer />
    </div>
  );
}