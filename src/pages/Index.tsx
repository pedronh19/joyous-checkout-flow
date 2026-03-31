import Header from "@/components/Header";
import ProductHero from "@/components/ProductHero";
import BenefitsSection from "@/components/BenefitsSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import CheckoutSection from "@/components/CheckoutSection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <ProductHero />
      <BenefitsSection />
      <TestimonialsSection />
      <CheckoutSection />
      <Footer />
    </div>
  );
};

export default Index;
