import { Hero } from "@/components/Hero";
import { FeaturedProducts } from "@/components/FeaturedProducts";
import { OffersPreview } from "@/components/OffersPreview";
import { CategorySection } from "@/components/CategorySection";
import { WhyChooseUs } from "@/components/WhyChooseUs";
import { GoldRateSection } from "@/components/GoldRateSection";

export default function HomePage() {
  return (
    <>
      <Hero />
      <GoldRateSection />
      <CategorySection />
      <FeaturedProducts />
      <OffersPreview />
      <WhyChooseUs />
    </>
  );
}
