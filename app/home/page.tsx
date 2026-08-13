import type { Metadata } from "next";

import { Hero } from "@/components/home/hero";
import { BenefitGrid } from "@/components/home/benefit-grid";
import { Manifesto } from "@/components/home/manifesto";
import { PressLogoBar } from "@/components/home/press-logo-bar";
import { ProductCarouselSection } from "@/components/home/product-carousel";
import { TrustStatBar } from "@/components/trust-stat-bar";
import { FormatGrid } from "@/components/home/format-grid";
import { RetailLine } from "@/components/home/retail-line";
import { AdvisorsSection } from "@/components/home/advisors-section";
import { IngredientTransparency } from "@/components/home/ingredient-transparency";
import { ReviewsCarouselSection } from "@/components/home/reviews-carousel";

export const metadata: Metadata = {
  title: "Shop BALORA - Nootropics, Creatine & Electrolytes",
};

export default function StorefrontPage() {
  return (
    <>
      <Hero />
      <BenefitGrid />
      <Manifesto />
      <PressLogoBar />
      <ProductCarouselSection />
      <TrustStatBar />
      <FormatGrid />
      <RetailLine />
      <AdvisorsSection />
      <IngredientTransparency />
      <ReviewsCarouselSection />
    </>
  );
}
