import { motion } from "framer-motion";
import { Leaf, Sparkles, Shield, Droplets } from "lucide-react";

const benefits = [
  {
    icon: Leaf,
    title: "Extrato de Neem",
    description: "Ingrediente natural conhecido por suas propriedades de limpeza profunda e proteção capilar.",
    color: "text-success",
    bg: "bg-success/10",
  },
  {
    icon: Sparkles,
    title: "Limpeza Profunda",
    description: "Remove resíduos e impurezas sem agredir os fios, deixando os cabelos macios.",
    color: "text-primary",
    bg: "bg-primary/10",
  },
  {
    icon: Shield,
    title: "Proteção Completa",
    description: "Protege os cabelos do dia a dia, mantendo-os saudáveis e brilhantes.",
    color: "text-trust",
    bg: "bg-trust/10",
  },
  {
    icon: Droplets,
    title: "Todos os Tipos de Cabelo",
    description: "Fórmula versátil que funciona para cabelos lisos, cacheados, crespos e ondulados.",
    color: "text-accent",
    bg: "bg-accent/10",
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.15 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } },
};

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
            Uma fórmula desenvolvida com ingredientes naturais para cuidar dos seus cabelos com eficiência.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {benefits.map((benefit) => (
            <motion.div
              key={benefit.title}
              variants={cardVariants}
              whileHover={{ y: -8, transition: { duration: 0.3 } }}
              className="bg-card rounded-2xl p-8 border border-border shadow-sm hover:shadow-xl transition-shadow group"
            >
              <div className={`w-14 h-14 rounded-2xl ${benefit.bg} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                <benefit.icon className={`w-7 h-7 ${benefit.color}`} />
              </div>
              <h3 className="font-bold text-lg mb-3 text-foreground font-sans">
                {benefit.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{benefit.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default BenefitsSection;
