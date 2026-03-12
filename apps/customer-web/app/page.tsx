import { Hero } from "@/components/Hero";
import { FeaturedProducts } from "@/components/FeaturedProducts";
import { OffersPreview } from "@/components/OffersPreview";
import { CategorySection } from "@/components/CategorySection";
import { WhyChooseUs } from "@/components/WhyChooseUs";

export default function HomePage() {
  return (
    <>
      <Hero />
      <CategorySection />
      <FeaturedProducts />
      <OffersPreview />
      <WhyChooseUs />
    </>
  );
}
