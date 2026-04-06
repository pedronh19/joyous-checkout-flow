import { useRef, useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { motion } from "framer-motion";

import gallery1 from "@/assets/product-gallery-1.jpg";
import gallery2 from "@/assets/product-gallery-2.jpg";
import gallery3 from "@/assets/product-gallery-3.jpg";
import gallery4 from "@/assets/product-gallery-4.jpg";

const images = [
  { src: gallery1, alt: "Shampoo Piocepse - Frasco premium com extrato de Neem" },
  { src: gallery2, alt: "Shampoo Piocepse em uso - Espuma rica e cremosa" },
  { src: gallery3, alt: "Shampoo Piocepse - Ingredientes naturais com Neem" },
  { src: gallery4, alt: "Shampoo Piocepse - Composição com toalha e pente" },
];

interface ProductGalleryProps {
  onBuyClick?: () => void;
}

const ProductGallery = ({ onBuyClick }: ProductGalleryProps) => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [showLeft, setShowLeft] = useState(false);
  const [showRight, setShowRight] = useState(true);

  const updateOverlays = () => {
    const el = scrollRef.current;
    if (!el) return;
    setShowLeft(el.scrollLeft > 0);
    setShowRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 2);
  };

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    updateOverlays();
    el.addEventListener("scroll", updateOverlays);
    return () => el.removeEventListener("scroll", updateOverlays);
  }, []);

  const scroll = (dir: "prev" | "next") => {
    const el = scrollRef.current;
    if (!el) return;
    const cardWidth = el.querySelector("div")?.offsetWidth ?? 300;
    el.scrollBy({ left: dir === "next" ? cardWidth + 16 : -(cardWidth + 16), behavior: "smooth" });
  };

  return (
    <section className="relative pt-20 md:pt-28 pb-20 md:pb-28 bg-background overflow-visible">
      {/* Wave top */}
      <div className="absolute -top-12 md:-top-20 left-0 w-full overflow-hidden leading-none rotate-180 z-10">
        <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="w-full h-12 md:h-20">
          <path
            d="M0,0V46.29c47.79,22.2,103.59,32.17,158,28,70.36-5.37,136.33-33.31,206.8-37.5C438.64,32.43,512.34,53.67,583,72.05c69.27,18,138.3,24.88,209.4,13.08,36.15-6,69.85-17.84,104.45-29.34C989.49,25,1113-14.29,1200,52.47V0Z"
            fill="hsl(var(--background))"
          />
        </svg>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="relative">
          {/* Fade overlays */}
          {showLeft && (
            <div className="absolute left-0 top-0 bottom-0 w-16 md:w-24 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none rounded-l-2xl" />
          )}
          {showRight && (
            <div className="absolute right-0 top-0 bottom-0 w-16 md:w-24 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none rounded-r-2xl" />
          )}

          {/* Scroll buttons */}
          {showLeft && (
            <button
              onClick={() => scroll("prev")}
              className="absolute left-2 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-background/80 backdrop-blur border border-border flex items-center justify-center text-foreground hover:bg-background transition-colors"
              aria-label="Foto anterior"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
          )}
          {showRight && (
            <button
              onClick={() => scroll("next")}
              className="absolute right-2 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-background/80 backdrop-blur border border-border flex items-center justify-center text-foreground hover:bg-background transition-colors"
              aria-label="Próxima foto"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          )}

          {/* Scrollable container */}
          <div
            ref={scrollRef}
            className="flex gap-4 overflow-x-auto scrollbar-hide snap-x snap-mandatory pb-2"
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          >
            {images.map((img, i) => (
              <div
                key={i}
                className="flex-shrink-0 w-[280px] md:w-[400px] aspect-[4/3] rounded-2xl overflow-hidden snap-start"
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  loading="lazy"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Buy button */}
        <div className="flex justify-center mt-8">
          <motion.button
            onClick={onBuyClick}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            className="px-10 py-3 rounded-full text-lg font-bold shadow-lg shadow-accent/30 text-foreground"
            style={{ background: "var(--gradient-gold)" }}
          >
            Comprar
          </motion.button>
        </div>
      </div>

      {/* Wave bottom */}
      <div className="absolute -bottom-12 md:-bottom-20 left-0 w-full overflow-hidden leading-none z-10">
        <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="w-full h-12 md:h-20">
          <path
            d="M0,0V46.29c47.79,22.2,103.59,32.17,158,28,70.36-5.37,136.33-33.31,206.8-37.5C438.64,32.43,512.34,53.67,583,72.05c69.27,18,138.3,24.88,209.4,13.08,36.15-6,69.85-17.84,104.45-29.34C989.49,25,1113-14.29,1200,52.47V0Z"
            fill="hsl(var(--background))"
          />
        </svg>
      </div>
    </section>
  );
};

export default ProductGallery;
