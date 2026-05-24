import { useState } from "react";
import { motion } from "framer-motion";
import { Play, ArrowRight } from "lucide-react";
import productImage from "@/assets/product-hero.png";


interface VideoSectionProps {
  onBuyClick?: () => void;
}

const VideoSection = ({ onBuyClick }: VideoSectionProps) => {
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <section className="py-24 relative overflow-hidden" style={{ background: "var(--gradient-hero)" }}>
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 10, repeat: Infinity }}
          className="absolute -top-20 -right-20 w-96 h-96 rounded-full bg-primary/10 blur-3xl"
        />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Video placeholder */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div
              onClick={() => !isPlaying && setIsPlaying(true)}
              className="relative rounded-3xl overflow-hidden aspect-video bg-primary/20 border border-primary-foreground/10 group cursor-pointer"
            >
              {isPlaying ? (
                <>
                  <iframe
                    src="https://www.youtube-nocookie.com/embed/hDb5wWW97qU?autoplay=1&controls=0&rel=0&modestbranding=1&showinfo=0&disablekb=1&fs=0&iv_load_policy=3&playsinline=1"
                    title="Vídeo Piocepse"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    className="absolute inset-0 w-full h-full pointer-events-none"
                  />
                  {/* Overlay to block any click-through to YouTube (title, logo, etc.) */}
                  <div className="absolute inset-0 z-10" aria-hidden="true" />
                </>
              ) : (

                <div className="absolute inset-0 flex items-center justify-center">
                  <img
                    src={productImage}
                    alt="Piocepse"
                    className="w-48 opacity-40 absolute"
                  />
                  <motion.div
                    whileHover={{ scale: 1.1 }}
                    className="w-20 h-20 rounded-full bg-accent flex items-center justify-center shadow-2xl shadow-accent/40 relative z-10"
                  >
                    <Play className="w-8 h-8 text-accent-foreground fill-accent-foreground ml-1" />
                  </motion.div>
                </div>
              )}
            </div>

          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-6"
          >
            {/* section label removed */}
            <h2 className="text-2xl md:text-4xl font-serif text-primary-foreground leading-tight">
              A Ciência Por Trás
              <br />
              <span className="text-gradient-gold">do Piocepse</span>
            </h2>
            <p className="text-primary-foreground/60 text-base leading-relaxed">
              O Shampoo Piocepse é formulado com Extrato de Neem, um ingrediente natural conhecido há séculos por suas propriedades de limpeza profunda e proteção. Nossa fórmula exclusiva combina tecnologia moderna com o poder da natureza.
            </p>
            <ul className="space-y-3">
              {[
                "Fórmula dermatologicamente testada",
                "Produto natural e livre de crueldade animal",
                "Resultados visíveis desde a primeira lavagem",
              ].map((item, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4 + i * 0.1 }}
                  className="flex items-center gap-3 text-primary-foreground/70"
                >
                  <div className="w-2 h-2 rounded-full bg-accent flex-shrink-0" />
                  {item}
                </motion.li>
              ))}
            </ul>
            <motion.button
              onClick={onBuyClick}
              whileHover={{ x: 5 }}
              className="inline-flex items-center gap-2 text-accent font-bold text-lg mt-4 hover:gap-4 transition-all"
            >
              Experimente agora <ArrowRight className="w-5 h-5" />
            </motion.button>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default VideoSection;
