import { motion } from "framer-motion";
import { ArrowRight, Zap } from "lucide-react";

interface CTASectionProps {
  onBuyClick?: () => void;
}

const CTASection = ({ onBuyClick }: CTASectionProps) => {
  return (
    <section className="py-20 relative overflow-hidden" style={{ background: "var(--gradient-hero)" }}>
      <motion.div
        animate={{ scale: [1, 1.15, 1] }}
        transition={{ duration: 8, repeat: Infinity }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-accent/5 blur-3xl"
      />

      <div className="container mx-auto px-4 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="max-w-3xl mx-auto space-y-8"
        >
          <motion.div
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, type: "spring" }}
            className="w-16 h-16 mx-auto rounded-2xl bg-accent/20 flex items-center justify-center"
          >
            <Zap className="w-8 h-8 text-accent" />
          </motion.div>

          <h2 className="text-3xl md:text-5xl font-serif text-primary-foreground leading-tight">
            Não Perca Essa
            <br />
            <span className="text-gradient-gold">Oferta Exclusiva</span>
          </h2>

          <p className="text-primary-foreground/50 text-lg max-w-xl mx-auto">
            Garanta seu Shampoo Piocepse com 40% de desconto. Estoque limitado — aproveite antes que acabe!
          </p>

          <motion.button
            onClick={onBuyClick}
            whileHover={{ scale: 1.05, y: -3 }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex items-center gap-3 px-12 py-5 rounded-2xl text-lg font-black shadow-2xl shadow-accent/30 transition-all"
            style={{ background: "var(--gradient-gold)" }}
          >
            <span className="text-foreground uppercase tracking-wide">Garantir Meu Desconto</span>
            <ArrowRight className="w-5 h-5 text-foreground" />
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default CTASection;
