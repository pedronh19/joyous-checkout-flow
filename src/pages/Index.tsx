import Header from "@/components/Header";
import ProductHero from "@/components/ProductHero";
import ProductStats from "@/components/ProductStats";
import BenefitsSection from "@/components/BenefitsSection";
import VideoSection from "@/components/VideoSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import CTASection from "@/components/CTASection";
import CheckoutSection from "@/components/CheckoutSection";
import FAQSection from "@/components/FAQSection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <ProductHero />
      <ProductStats />
      <BenefitsSection />
      <VideoSection />
      <TestimonialsSection />
      <CTASection />
      <CheckoutSection />
      <FAQSection />
      <Footer />
    </div>
  );
};

export default Index;
