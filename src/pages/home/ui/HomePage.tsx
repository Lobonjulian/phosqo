import { products } from "@/entities/product/data/products";
import { Marquee } from "@/shared/ui/Marquee";
import { AboutShowcase } from "@/widgets/about/ui/AboutShowcase";
import { FeaturesShowcase } from "@/widgets/features-showcase/ui/FeaturesShowcase";
import { FinalCta } from "@/widgets/final-cta/ui/FinalCta";
import { HeroShowcase } from "@/widgets/hero-showcase/ui/HeroShowcase";
import { ProductGallery } from "@/widgets/product-gallery/ui/ProductGallery";
import { TestimonialWall } from "@/widgets/testimonial-wall/ui/TestimonialWall";

const textMarquee = ["100% VEGANO", "REACTIVO UV", "ENVÍO GRATIS", "HECHO EN COLOMBIA"];

export function HomePage() {
  return (
    <>
      <HeroShowcase />
      <AboutShowcase />
      <ProductGallery products={products} />
      <Marquee items={textMarquee} />
      <FeaturesShowcase />
      <TestimonialWall />
      <FinalCta />
      <Marquee items={textMarquee} />
    </>
  );
}
