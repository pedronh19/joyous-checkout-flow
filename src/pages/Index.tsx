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
import WhatsAppButton from "@/components/WhatsAppButton";

const Index = () => {
  const [cartOpen, setCartOpen] = useState(false);
  const [addSignal, setAddSignal] = useState(false);
  
  const buyAndOpenCart = () => {
    setAddSignal(true);
    setCartOpen(true);
  };

  const justOpenCart = () => {
    setCartOpen(true);
  };

  const handleClose = () => {
    setCartOpen(false);
    setAddSignal(false);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header onCartOpen={justOpenCart} onBuyClick={buyAndOpenCart} />
      <ProductHero onBuyClick={buyAndOpenCart} />
      <BenefitsSection />
      <CTASection onBuyClick={buyAndOpenCart} />
      <TestimonialsSection />
      <VideoSection onBuyClick={buyAndOpenCart} />
      <ProductGallery />
      
      <FAQSection />
      <Footer onBuyClick={buyAndOpenCart} />
      <CartDrawer isOpen={cartOpen} onClose={handleClose} addToCart={addSignal} />
      <WhatsAppButton />
    </div>
  );
};

export default Index;
