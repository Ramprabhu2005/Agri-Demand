import Navbar from "@/components/Navbar";
import HeroSection from "@/components/landing/HeroSection";
import FeaturesSection from "@/components/landing/FeaturesSection";
import HowItWorksSection from "@/components/landing/HowItWorksSection";
import ProductsSection from "@/components/landing/ProductsSection";
import FestivalsSection from "@/components/landing/FestivalsSection";
import StatsSection from "@/components/landing/StatsSection";
import TestimonialsSection from "@/components/landing/TestimonialsSection";
import CTAFooter from "@/components/landing/CTAFooter";

const LandingPage = () => (
  <div className="min-h-screen bg-background">
    <Navbar />
    <HeroSection />
    <FeaturesSection />
    <HowItWorksSection />
    <ProductsSection />
    <FestivalsSection />
    <StatsSection />
    <TestimonialsSection />
    <CTAFooter />
  </div>
);

export default LandingPage;
