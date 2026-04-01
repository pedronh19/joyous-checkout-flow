import { motion } from "framer-motion";
import { Droplets, Leaf, FlaskConical, Timer, Sparkles, Heart } from "lucide-react";

const stats = [
  { icon: Droplets, value: "200ml", label: "Rendimento ideal", color: "text-accent" },
  { icon: Leaf, value: "100%", label: "Extrato de Neem", color: "text-success" },
  { icon: FlaskConical, value: "pH", label: "Equilibrado", color: "text-primary" },
  { icon: Timer, value: "5 min", label: "Tempo de ação", color: "text-accent" },
  { icon: Sparkles, value: "Zero", label: "Parabenos", color: "text-success" },
  { icon: Heart, value: "Todos", label: "Tipos de cabelo", color: "text-primary" },
];

const ProductStats = () => {
  return (
    <section className="py-20 bg-card relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-background to-card" />
      
      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span className="text-primary font-bold text-sm uppercase tracking-widest">Composição</span>
          <h2 className="text-3xl md:text-5xl font-serif mt-3 text-foreground">
            O Que Faz o Piocepse Especial
          </h2>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ y: -8, scale: 1.05 }}
              className="bg-background rounded-2xl p-6 border border-border text-center group hover:shadow-xl hover:border-primary/30 transition-all duration-300"
            >
              <div className={`w-12 h-12 mx-auto rounded-xl bg-muted flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                <stat.icon className={`w-6 h-6 ${stat.color}`} />
              </div>
              <div className="text-2xl md:text-3xl font-black text-foreground mb-1">
                {stat.value}
              </div>
              <div className="text-sm text-muted-foreground font-medium">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductStats;
