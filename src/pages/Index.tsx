import { useState } from "react";
import Header from "@/components/Header";
import ProductHero from "@/components/ProductHero";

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
  const [addSignal, setAddSignal] = useState(false);
  
  const openCart = () => {
    setAddSignal(true);
    setCartOpen(true);
  };

  const handleClose = () => {
    setCartOpen(false);
    setAddSignal(false);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header onCartOpen={openCart} />
      <ProductHero onBuyClick={openCart} />
      <BenefitsSection />
      <CTASection onBuyClick={openCart} />
      <TestimonialsSection />
      <VideoSection onBuyClick={openCart} />
      <ProductGallery />
      
      <FAQSection />
      <Footer />
      <CartDrawer isOpen={cartOpen} onClose={handleClose} addToCart={addSignal} />
    </div>
  );
};

export default Index;
