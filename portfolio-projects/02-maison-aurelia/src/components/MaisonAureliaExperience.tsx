"use client";

import { useState } from "react";
import { Navbar } from "./Navbar";
import { HeroSection } from "./HeroSection";
import { PhilosophySection } from "./PhilosophySection";
import { SignatureMenuSection } from "./SignatureMenuSection";
import { ChefsTableSection } from "./ChefsTableSection";
import { PrivateDiningSection } from "./PrivateDiningSection";
import { ReservationSection } from "./ReservationSection";
import { GallerySection } from "./GallerySection";
import { LocationContactSection } from "./LocationContactSection";
import { FooterSection } from "./FooterSection";

export function MaisonAureliaExperience() {
  const [occasion, setOccasion] = useState<string>("Evening Fine Dining");

  return (
    <div className="min-h-screen bg-[#11100E] text-[#F1EBDD]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-[8px] focus:bg-[#C5A46D] focus:px-4 focus:py-2 focus:text-[13px] focus:font-medium focus:text-[#11100E]"
      >
        Skip to content
      </a>

      <Navbar />

      <main id="main-content">
        <HeroSection />
        <PhilosophySection />
        <SignatureMenuSection />
        <ChefsTableSection
          onSelectChefsTable={() => setOccasion("Chef's Table Concept")}
        />
        <PrivateDiningSection />
        <ReservationSection
          occasion={occasion}
          onOccasionChange={setOccasion}
        />
        <GallerySection />
        <LocationContactSection />
      </main>

      <FooterSection />
    </div>
  );
}
