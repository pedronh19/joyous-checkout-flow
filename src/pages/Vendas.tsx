import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "@/hooks/useCart";
import Header from "@/components/Header";
import ProductHero from "@/components/ProductHero";

import BenefitsSection from "@/components/BenefitsSection";
import VideoSection from "@/components/VideoSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import ProductGallery from "@/components/ProductGallery";
import CTASection from "@/components/CTASection";
import FAQSection from "@/components/FAQSection";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

const PRODUCT_SHAMPOO = {
  id: "shampoo-piocepse",
  name: "Shampoo Piocepse 200ml",
  price: 29.90,
  originalPrice: 45.00,
  image: "",
  quantity: 1,
};

const Index = () => {
  const navigate = useNavigate();
  const { addItem } = useCart();
  
  const buyAndOpenCart = () => {
    addItem(PRODUCT_SHAMPOO);
    navigate("/carrinho");
  };

  const justOpenCart = () => {
    navigate("/carrinho");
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
      <WhatsAppButton />
    </div>
  );
};

export default Index;
