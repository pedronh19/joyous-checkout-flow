import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, ShoppingCart } from "lucide-react";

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
  const cardRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0, scale: 1 });

  const go = (dir: number) => {
    setDirection(dir);
    setCurrent((prev) => (prev + dir + images.length) % images.length);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!cardRef.current) return;
    const { left, top, width, height } = cardRef.current.getBoundingClientRect();
    const x = e.clientX - left;
    const y = e.clientY - top;
    setTilt({
      rotateX: ((y - height / 2) / (height / 2)) * -6,
      rotateY: ((x - width / 2) / (width / 2)) * 6,
      scale: 1.03,
    });
  };

  const handleMouseLeave = () => {
    setTilt({ rotateX: 0, rotateY: 0, scale: 1 });
  };

  const variants = {
    enter: (d: number) => ({ x: d > 0 ? 300 : -300, opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (d: number) => ({ x: d > 0 ? -300 : 300, opacity: 0 }),
  };

  return (
    <section className="py-20 md:py-28" style={{ background: "var(--gradient-hero)" }}>
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-serif text-primary-foreground mb-3">
            Conheça o <span className="text-gradient-gold">Produto</span>
          </h2>
          <p className="text-primary-foreground/50 max-w-md mx-auto">
            Veja de perto os detalhes do Shampoo Piocepse
          </p>
        </motion.div>

        <div className="flex flex-col lg:flex-row items-center gap-10 max-w-5xl mx-auto">
          {/* Gallery card */}
          <div
            ref={cardRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            className="relative w-full max-w-lg aspect-square rounded-3xl overflow-hidden cursor-grab select-none"
            style={{
              transform: `perspective(1000px) rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg) scale3d(${tilt.scale},${tilt.scale},${tilt.scale})`,
              transition: tilt.scale === 1 ? "transform 0.4s ease" : "transform 0.1s ease-out",
            }}
          >
            <AnimatePresence custom={direction} mode="wait">
              <motion.img
                key={current}
                src={images[current].src}
                alt={images[current].alt}
                loading="lazy"
                width={800}
                height={800}
                custom={direction}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.35, ease: "easeInOut" }}
                className="absolute inset-0 w-full h-full object-cover"
              />
            </AnimatePresence>

            {/* Gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />

            {/* Nav buttons */}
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

            {/* Dots */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 z-10">
              {images.map((_, i) => (
                <button
                  key={i}
                  onClick={() => { setDirection(i > current ? 1 : -1); setCurrent(i); }}
                  className={`w-2.5 h-2.5 rounded-full transition-all ${
                    i === current ? "bg-accent w-6" : "bg-primary-foreground/40"
                  }`}
                  aria-label={`Ver foto ${i + 1}`}
                />
              ))}
            </div>
          </div>

          {/* Info + CTA */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex flex-col items-center lg:items-start gap-6 text-center lg:text-left"
          >
            <h3 className="text-2xl md:text-3xl font-serif text-primary-foreground">
              Shampoo Piocepse
            </h3>
            <p className="text-primary-foreground/50 max-w-sm leading-relaxed">
              Fórmula premium com Extrato de Neem. Limpeza profunda, proteção natural e fios visivelmente mais saudáveis desde a primeira aplicação.
            </p>

            <div className="flex items-end gap-3">
              <span className="text-primary-foreground/30 line-through text-lg">R$ 59,90</span>
              <span className="text-4xl font-black text-primary-foreground">
                R$ 39<span className="text-2xl">,90</span>
              </span>
            </div>

            <motion.button
              onClick={onBuyClick}
              whileHover={{ scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center gap-3 px-8 py-4 rounded-2xl font-black text-foreground shadow-xl shadow-accent/30 uppercase tracking-wide"
              style={{ background: "var(--gradient-gold)" }}
            >
              <ShoppingCart className="w-5 h-5" />
              Comprar Agora
            </motion.button>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ProductGallery;
