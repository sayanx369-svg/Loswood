import { HeroSection } from "@/components/HeroSection";
import { BrandStorySection } from "@/components/BrandStorySection";
import { MenuSection } from "@/components/MenuSection";
import { BuildYourBurgerSection } from "@/components/BuildYourBurgerSection";
import { OffersSection } from "@/components/OffersSection";
import { OrderTrackerSection } from "@/components/OrderTrackerSection";
import { GallerySection } from "@/components/GallerySection";
import { LocationSection } from "@/components/LocationAndFooter";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <BrandStorySection />
      <MenuSection />
      <BuildYourBurgerSection />
      <OffersSection />
      <OrderTrackerSection />
      <GallerySection />
      <LocationSection />
    </>
  );
}
