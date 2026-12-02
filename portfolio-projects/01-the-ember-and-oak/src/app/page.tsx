import { HeroSection } from "@/components/HeroSection";
import { BrandStorySection } from "@/components/BrandStorySection";
import { ExperiencesSection } from "@/components/ExperiencesSection";
import { InteractiveMenuSection } from "@/components/InteractiveMenuSection";
import { SignatureShowcaseSection } from "@/components/SignatureShowcaseSection";
import { GallerySection } from "@/components/GallerySection";
import { ReservationSection } from "@/components/ReservationSection";
import { LocationContactSection } from "@/components/LocationContactSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <BrandStorySection />
      <ExperiencesSection />
      <InteractiveMenuSection />
      <SignatureShowcaseSection />
      <GallerySection />
      <ReservationSection />
      <LocationContactSection />
    </>
  );
}
