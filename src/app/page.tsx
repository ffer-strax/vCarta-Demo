import React from "react";
import { businessData } from "@/data/businessData";
import HeroSection from "@/components/HeroSection";
import GallerySection from "@/components/GallerySection";
import MenuSection from "@/components/MenuSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-black select-none">
      {/* Hero Section */}
      <HeroSection data={businessData} />

      {/* Gallery / "Sobre nosotros" Section */}
      <GallerySection 
        aboutText={businessData.aboutText} 
        gallery={businessData.gallery} 
      />

      {/* Menu Categories & Items Section */}
      <MenuSection categories={businessData.menu} />

      {/* Location / Detailed Hours / Contact & Map Section */}
      <ContactSection data={businessData} />

      {/* Brand Footer */}
      <Footer data={businessData} />
    </main>
  );
}
