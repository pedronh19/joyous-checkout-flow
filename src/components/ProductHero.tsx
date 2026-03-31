import { motion } from "framer-motion";
import productImage from "@/assets/product-hero.png";
import { ShieldCheck, Truck, CreditCard, Sparkles, Droplets, Leaf } from "lucide-react";

const ProductHero = () => {
  return (
    <section id="inicio" className="relative overflow-hidden min-h-screen flex items-center" style={{ background: "var(--gradient-hero)" }}>
      {/* Decorative blobs */}
      <div className="absolute top-20 -left-40 w-96 h-96 rounded-full bg-primary/20 blur-3xl" />
      <div className="absolute bottom-10 -right-40 w-80 h-80 rounded-full bg-accent/15 blur-3xl" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-primary/5 blur-3xl" />

      <div className="container mx-auto px-4 py-16 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Product Image */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="relative flex justify-center"
          >
            <div className="relative">
              {/* Glow behind product */}
              <div className="absolute inset-0 bg-gradient-to-b from-primary/30 to-accent/20 blur-3xl rounded-full scale-90" />
              <img
                src={productImage}
                alt="Shampoo Piocepse - Limpeza Profunda com Extrato de Neem"
                className="relative z-10 w-72 md:w-80 lg:w-96 h-auto drop-shadow-2xl animate-float"
              />
            </div>

            {/* Floating badges */}
            <motion.div
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.5, duration: 0.5 }}
              className="absolute top-8 right-4 lg:right-8 glass-card rounded-2xl px-4 py-3 flex items-center gap-2"
            >
              <Leaf className="w-5 h-5 text-success" />
              <span className="text-sm font-semibold text-primary-foreground">Extrato de Neem</span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.7, duration: 0.5 }}
              className="absolute bottom-16 left-0 lg:left-4 glass-card rounded-2xl px-4 py-3 flex items-center gap-2"
            >
              <Droplets className="w-5 h-5 text-accent" />
              <span className="text-sm font-semibold text-primary-foreground">200ml</span>
            </motion.div>
          </motion.div>

          {/* Product Info */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="space-y-8 text-center lg:text-left"
          >
            <div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="inline-flex items-center gap-2 bg-accent/20 text-accent px-4 py-2 rounded-full text-sm font-bold uppercase tracking-wider mb-4"
              >
                <Sparkles className="w-4 h-4" />
                Nova Embalagem
              </motion.div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif leading-tight text-primary-foreground">
                Shampoo Piocepse
              </h1>
              <p className="text-xl md:text-2xl text-primary-foreground/70 mt-3 font-light">
                Limpeza Profunda com Extrato de Neem
              </p>
            </div>

            <p className="text-primary-foreground/60 text-lg leading-relaxed max-w-xl mx-auto lg:mx-0">
              Para todos os tipos de cabelos. Cabelos limpos, protegidos e sem complicações. 
              Fórmula exclusiva com Extrato de Neem para uma limpeza profunda e revitalizante.
            </p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="flex items-baseline gap-4 justify-center lg:justify-start"
            >
              <span className="text-primary-foreground/40 line-through text-xl">R$ 59,90</span>
              <span className="text-5xl font-extrabold text-primary-foreground">R$ 39,90</span>
              <span className="bg-accent text-accent-foreground text-sm font-bold px-3 py-1.5 rounded-full">
                -33% OFF
              </span>
            </motion.div>

            <div className="text-primary-foreground/50 text-sm">
              ou 3x de <strong className="text-primary-foreground/80">R$ 13,30</strong> sem juros
            </div>

            <motion.a
              href="#checkout"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              className="inline-block w-full md:w-auto text-center px-12 py-5 rounded-2xl text-lg font-extrabold shadow-2xl shadow-accent/30 transition-all animate-pulse-soft"
              style={{ background: "var(--gradient-gold)" }}
            >
              <span className="text-foreground">COMPRAR AGORA</span>
            </motion.a>

            {/* Trust badges */}
            <div className="flex flex-wrap gap-6 pt-2 text-sm text-primary-foreground/50 justify-center lg:justify-start">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-success" />
                Compra Segura
              </div>
              <div className="flex items-center gap-2">
                <Truck className="w-5 h-5 text-accent" />
                Entrega para todo Brasil
              </div>
              <div className="flex items-center gap-2">
                <CreditCard className="w-5 h-5 text-primary-foreground/60" />
                Até 3x sem juros
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ProductHero;
