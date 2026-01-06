import { HeroCarousel } from "@/components/landing/hero-carousel";
import { ProductCarousel } from "@/components/landing/product-carousel";
import { FeaturesSection } from "@/components/landing/features-section";
import { Moodboard } from "@/components/landing/moodboard";

import { BestSellers } from "@/components/landing/best-sellers";

export default function LandingPage() {
    return (
        <div className="flex flex-col font-sans">
            <ProductCarousel />
            <Moodboard />
            <BestSellers />
            <FeaturesSection />
        </div>
    );
}
