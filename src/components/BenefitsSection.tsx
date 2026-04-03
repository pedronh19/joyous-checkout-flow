import { motion } from "framer-motion";
import { Leaf, Sparkles, Shield, Droplets } from "lucide-react";

const benefits = [
  {
    icon: Leaf,
    title: "Extrato de Neem",
    description: "Ingrediente natural com propriedades de limpeza profunda e proteção capilar comprovada.",
    color: "text-success",
    bg: "bg-success/10",
    border: "border-success/20",
  },
  {
    icon: Sparkles,
    title: "Limpeza Profunda",
    description: "Remove resíduos e impurezas sem agredir os fios, deixando os cabelos macios e brilhantes.",
    color: "text-primary",
    bg: "bg-primary/10",
    border: "border-primary/20",
  },
  {
    icon: Shield,
    title: "Proteção Completa",
    description: "Protege os cabelos do dia a dia, mantendo-os saudáveis, hidratados e com vida.",
    color: "text-trust",
    bg: "bg-trust/10",
    border: "border-trust/20",
  },
  {
    icon: Droplets,
    title: "Todos os Tipos de Cabelo",
    description: "Fórmula versátil para cabelos lisos, cacheados, crespos e ondulados.",
    color: "text-accent",
    bg: "bg-accent/10",
    border: "border-accent/20",
  },
];

const BenefitsSection = () => {
  return (
    <section id="beneficios" className="py-24 bg-background relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />
      
      {/* Decorative background elements */}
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

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {benefits.map((benefit, i) => (
            <motion.div
              key={benefit.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ y: -8, scale: 1.02 }}
              className={`relative p-8 rounded-3xl bg-card border ${benefit.border} hover:shadow-2xl hover:shadow-primary/5 transition-all duration-300 group text-center`}
            >
              <div className={`w-16 h-16 rounded-2xl ${benefit.bg} flex items-center justify-center mx-auto mb-5 group-hover:scale-110 transition-transform duration-300`}>
                <benefit.icon className={`w-8 h-8 ${benefit.color}`} />
              </div>
              <h3 className="font-bold text-lg mb-3 text-foreground font-sans">
                {benefit.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {benefit.description}
              </p>
              
              {/* Bottom accent line */}
              <div className={`absolute bottom-0 left-1/2 -translate-x-1/2 w-0 group-hover:w-1/2 h-0.5 ${benefit.bg} transition-all duration-300 rounded-full`} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BenefitsSection;
