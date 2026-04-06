import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";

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
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(0);

  const go = (dir: number) => {
    setDirection(dir);
    setCurrent((prev) => (prev + dir + images.length) % images.length);
  };

  const variants = {
    enter: (d: number) => ({ x: d > 0 ? 300 : -300, opacity: 0, scale: 0.9 }),
    center: { x: 0, opacity: 1, scale: 1 },
    exit: (d: number) => ({ x: d > 0 ? -300 : 300, opacity: 0, scale: 0.9 }),
  };

  return (
    <section className="relative pt-20 md:pt-28 pb-20 md:pb-28 bg-background overflow-visible">
      {/* Wave top - overlaps previous section */}
      <div className="absolute -top-12 md:-top-20 left-0 w-full overflow-hidden leading-none rotate-180 z-10">
        <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="w-full h-12 md:h-20">
          <path
            d="M0,0V46.29c47.79,22.2,103.59,32.17,158,28,70.36-5.37,136.33-33.31,206.8-37.5C438.64,32.43,512.34,53.67,583,72.05c69.27,18,138.3,24.88,209.4,13.08,36.15-6,69.85-17.84,104.45-29.34C989.49,25,1113-14.29,1200,52.47V0Z"
            fill="hsl(var(--background))"
          />
        </svg>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="flex flex-col items-center max-w-3xl mx-auto">
          {/* Main image */}
          <div className="relative w-full aspect-[4/3] rounded-3xl overflow-hidden bg-muted">
            <AnimatePresence custom={direction} mode="wait">
              <motion.img
                key={current}
                src={images[current].src}
                alt={images[current].alt}
                loading="lazy"
                width={800}
                height={600}
                custom={direction}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.35, ease: "easeInOut" }}
                className="absolute inset-0 w-full h-full object-cover"
              />
            </AnimatePresence>

            <button
              onClick={() => go(-1)}
              className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-background/80 backdrop-blur flex items-center justify-center text-foreground hover:bg-background transition-colors z-10"
              aria-label="Foto anterior"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={() => go(1)}
              className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-background/80 backdrop-blur flex items-center justify-center text-foreground hover:bg-background transition-colors z-10"
              aria-label="Próxima foto"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          {/* Buy button */}
          <motion.button
            onClick={onBuyClick}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            className="mt-6 px-10 py-3 rounded-full text-lg font-bold shadow-lg shadow-accent/30 text-foreground"
            style={{ background: "var(--gradient-gold)" }}
          >
            Comprar
          </motion.button>
        </div>
      </div>

      {/* Wave bottom - overlaps next section */}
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
