import { motion } from "framer-motion";
import { useMemo } from "react";
import productImage from "@/assets/product-hero.png";
import { ShieldCheck, Truck, CreditCard, Sparkles, ArrowDown } from "lucide-react";

interface ProductHeroProps {
  onBuyClick?: () => void;
}

const ProductHero = ({ onBuyClick }: ProductHeroProps) => {
  const particles = useMemo(() => 
    Array.from({ length: 18 }, (_, i) => ({
      id: i,
      top: `${Math.random() * 100}%`,
      left: `${Math.random() * 100}%`,
      size: Math.random() * 3 + 1.5,
      delay: Math.random() * 5,
      duration: Math.random() * 3 + 3,
    })), []
  );

  return (
    <section id="inicio" className="relative overflow-hidden min-h-screen flex items-center" style={{ background: "var(--gradient-hero)" }}>
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          animate={{ scale: [1, 1.2, 1], opacity: [0.15, 0.25, 0.15] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-10 -left-32 w-[500px] h-[500px] rounded-full bg-primary/20 blur-3xl"
        />
        <motion.div
          animate={{ scale: [1, 1.3, 1], opacity: [0.1, 0.2, 0.1] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 2 }}
          className="absolute bottom-0 -right-32 w-[400px] h-[400px] rounded-full bg-accent/15 blur-3xl"
        />
      </div>

      <div className="container mx-auto px-4 pt-28 pb-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Product Info — left side */}
          <motion.div
            initial={{ opacity: 0, x: -80 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, ease: "easeOut" }}
            className="space-y-5 text-center lg:text-left order-2 lg:order-1"
          >

            <div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif leading-[1.1] text-primary-foreground">
                Shampoo
                <br />
                <span className="text-gradient-gold">Piocepse</span>
              </h1>
              <p className="text-lg md:text-xl text-primary-foreground/60 mt-4 font-light leading-relaxed">
                Limpeza profunda auxiliando a eliminação de piolhos e lêndeas, combate a caspa, controla a oleosidade e ajuda ao combate contra a seborreia, contribuindo para um couro cabeludo limpo, saudável e equilibrado.
              </p>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="flex items-end gap-4 justify-center lg:justify-start"
            >
              <div>
                <span className="text-primary-foreground/30 line-through text-lg block">R$ 45,00</span>
                <span className="text-5xl md:text-6xl font-black text-primary-foreground">
                  R$ 26<span className="text-3xl">,90</span>
                </span>
              </div>
              <span className="bg-accent text-accent-foreground text-sm font-black px-4 py-2 rounded-full animate-pulse-soft mb-2">
                -33% OFF
              </span>
            </motion.div>

            <p className="text-primary-foreground/40 text-sm">
              ou 3x de <strong className="text-primary-foreground/70">R$ 8,97</strong> sem juros no cartão
            </p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <motion.button
                onClick={onBuyClick}
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center justify-center gap-3 px-10 py-5 rounded-2xl text-lg font-black shadow-2xl shadow-accent/40 transition-all"
                style={{ background: "var(--gradient-gold)" }}
              >
                <ShoppingCartIcon />
                <span className="text-foreground uppercase tracking-wide">Comprar Agora</span>
              </motion.button>
            </motion.div>

            {/* Trust badges */}
            <div className="flex flex-wrap gap-6 pt-4 text-sm text-primary-foreground/40 justify-center lg:justify-start">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-success" />
                Compra Segura
              </div>
              <div className="flex items-center gap-2">
                <Truck className="w-5 h-5 text-accent" />
                Entrega Nacional
              </div>
              <div className="flex items-center gap-2">
                <CreditCard className="w-5 h-5 text-primary-foreground/50" />
                Até 3x sem juros
              </div>
            </div>
          </motion.div>

          {/* Product Image — right side */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
            className="relative flex justify-center order-1 lg:order-2"
          >
            <div className="relative">
              {/* Sparkle particles */}
              {particles.map((p) => (
                <motion.div
                  key={p.id}
                  className="absolute rounded-full bg-accent/60"
                  style={{
                    top: p.top,
                    left: p.left,
                    width: p.size,
                    height: p.size,
                  }}
                  animate={{
                    opacity: [0, 0.8, 0],
                    scale: [0.5, 1.2, 0.5],
                  }}
                  transition={{
                    duration: p.duration,
                    repeat: Infinity,
                    delay: p.delay,
                    ease: "easeInOut",
                  }}
                />
              ))}
              {/* Circular glow */}
              <motion.div
                animate={{ scale: [1, 1.1, 1], opacity: [0.3, 0.5, 0.3] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute inset-0 bg-gradient-to-b from-primary/40 to-accent/20 blur-3xl rounded-full scale-110"
              />
              <motion.img
                src={productImage}
                alt="Shampoo Piocepse - Limpeza Profunda com Extrato de Neem"
                className="relative z-10 w-[28rem] md:w-[36rem] lg:w-[800px] h-auto drop-shadow-[0_20px_60px_rgba(0,0,0,0.5)]"
                animate={{ y: [0, -15, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              />
            </div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="flex justify-center mt-12"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="flex flex-col items-center gap-2 text-primary-foreground/30 cursor-pointer"
            onClick={() => document.querySelector("#beneficios")?.scrollIntoView({ behavior: "smooth" })}
          >
            <span className="text-xs uppercase tracking-widest font-bold">Saiba mais</span>
            <ArrowDown className="w-5 h-5" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

const ShoppingCartIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/>
    <path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/>
  </svg>
);

export default ProductHero;
