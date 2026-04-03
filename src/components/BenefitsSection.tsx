import { motion } from "framer-motion";
import { Leaf, Sparkles, Shield, Droplets } from "lucide-react";
import { GlowCard } from "@/components/ui/spotlight-card";

const benefits = [
  {
    icon: Leaf,
    title: "Extrato de Neem",
    description: "Ingrediente natural com propriedades de limpeza profunda e proteção capilar comprovada.",
    glowColor: "green" as const,
    color: "text-success",
    bg: "bg-success/10",
  },
  {
    icon: Sparkles,
    title: "Limpeza Profunda",
    description: "Remove resíduos e impurezas sem agredir os fios, deixando os cabelos macios e brilhantes.",
    glowColor: "purple" as const,
    color: "text-primary",
    bg: "bg-primary/10",
  },
  {
    icon: Shield,
    title: "Proteção Completa",
    description: "Protege os cabelos do dia a dia, mantendo-os saudáveis, hidratados e com vida.",
    glowColor: "blue" as const,
    color: "text-trust",
    bg: "bg-trust/10",
  },
  {
    icon: Droplets,
    title: "Todos os Tipos de Cabelo",
    description: "Fórmula versátil para cabelos lisos, cacheados, crespos e ondulados.",
    glowColor: "orange" as const,
    color: "text-accent",
    bg: "bg-accent/10",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 },
  },
};

const itemVariants = {
  hidden: { y: 30, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { duration: 0.5, ease: "easeOut" as const },
  },
};

const BenefitsSection = () => {
  return (
    <section id="beneficios" className="py-24 bg-background relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />
      <div className="absolute top-20 left-10 w-72 h-72 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-20 right-10 w-72 h-72 bg-accent/5 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 relative z-10">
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

        <motion.div
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 justify-items-center"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
        >
          {benefits.map((benefit) => (
            <motion.div key={benefit.title} variants={itemVariants}>
              <GlowCard
                glowColor={benefit.glowColor}
                customSize
                className="w-full h-auto !aspect-auto"
              >
                <div className="flex flex-col items-center text-center p-4 relative z-10">
                  <div className={`w-16 h-16 rounded-2xl ${benefit.bg} flex items-center justify-center mb-5`}>
                    <benefit.icon className={`w-8 h-8 ${benefit.color}`} />
                  </div>
                  <h3 className="font-bold text-lg mb-3 text-foreground">
                    {benefit.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {benefit.description}
                  </p>
                </div>
              </GlowCard>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default BenefitsSection;
