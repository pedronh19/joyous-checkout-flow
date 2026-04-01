import { motion } from "framer-motion";
import { Leaf, Sparkles, Shield, Droplets } from "lucide-react";
import productImage from "@/assets/product-hero.png";

const benefits = [
  {
    icon: Leaf,
    title: "Extrato de Neem",
    description: "Ingrediente natural com propriedades de limpeza profunda e proteção capilar comprovada.",
    color: "text-success",
    bg: "bg-success/10",
  },
  {
    icon: Sparkles,
    title: "Limpeza Profunda",
    description: "Remove resíduos e impurezas sem agredir os fios, deixando os cabelos macios e brilhantes.",
    color: "text-primary",
    bg: "bg-primary/10",
  },
  {
    icon: Shield,
    title: "Proteção Completa",
    description: "Protege os cabelos do dia a dia, mantendo-os saudáveis, hidratados e com vida.",
    color: "text-trust",
    bg: "bg-trust/10",
  },
  {
    icon: Droplets,
    title: "Todos os Tipos de Cabelo",
    description: "Fórmula versátil para cabelos lisos, cacheados, crespos e ondulados.",
    color: "text-accent",
    bg: "bg-accent/10",
  },
];

const BenefitsSection = () => {
  return (
    <section id="beneficios" className="py-24 bg-background relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />

      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-primary font-bold text-sm uppercase tracking-widest">Benefícios</span>
          <h2 className="text-3xl md:text-5xl font-serif mt-3 text-foreground">
            Por Que Escolher o Piocepse?
          </h2>
          <p className="text-muted-foreground mt-4 max-w-2xl mx-auto text-lg">
            Fórmula desenvolvida com ingredientes naturais para cuidar dos seus cabelos com eficiência e carinho.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Benefits list */}
          <div className="space-y-6 order-2 lg:order-1">
            {benefits.map((benefit, i) => (
              <motion.div
                key={benefit.title}
                initial={{ opacity: 0, x: -40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.6, delay: i * 0.12 }}
                whileHover={{ x: 8 }}
                className="flex gap-5 p-6 rounded-2xl bg-card border border-border hover:border-primary/30 hover:shadow-lg transition-all duration-300 group"
              >
                <div className={`w-14 h-14 rounded-2xl ${benefit.bg} flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform`}>
                  <benefit.icon className={`w-7 h-7 ${benefit.color}`} />
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-2 text-foreground font-sans">
                    {benefit.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {benefit.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Product image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="relative flex justify-center order-1 lg:order-2"
          >
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-accent/10 rounded-full blur-3xl scale-125" />
              <motion.img
                src={productImage}
                alt="Shampoo Piocepse"
                className="relative z-10 w-64 md:w-80 drop-shadow-2xl"
                whileInView={{ rotate: [0, 3, -3, 0] }}
                viewport={{ once: true }}
                transition={{ duration: 2, delay: 0.5 }}
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default BenefitsSection;
