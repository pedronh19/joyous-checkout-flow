import { useState } from "react";
import Header from "@/components/Header";
import ProductHero from "@/components/ProductHero";
import ProductStats from "@/components/ProductStats";
import BenefitsSection from "@/components/BenefitsSection";
import VideoSection from "@/components/VideoSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import ProductGallery from "@/components/ProductGallery";
import CTASection from "@/components/CTASection";
import FAQSection from "@/components/FAQSection";
import Footer from "@/components/Footer";
import CartDrawer from "@/components/CartDrawer";

const Index = () => {
  const [cartOpen, setCartOpen] = useState(false);
  const openCart = () => setCartOpen(true);

  return (
    <div className="min-h-screen bg-background">
      <Header onCartOpen={openCart} />
      <ProductHero onBuyClick={openCart} />
      <BenefitsSection />
      <CTASection onBuyClick={openCart} />
      <TestimonialsSection />
      <VideoSection onBuyClick={openCart} />
      <ProductGallery onBuyClick={openCart} />
      <ProductStats />
      <FAQSection />
      <Footer />
      <CartDrawer isOpen={cartOpen} onClose={() => setCartOpen(false)} />
    </div>
  );
};

export default Index;
