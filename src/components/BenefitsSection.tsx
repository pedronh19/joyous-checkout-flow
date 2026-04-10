import { motion } from "framer-motion";
import { Bug, Snowflake, Droplets, ShieldAlert, FlaskConical } from "lucide-react";
import { GlowCard } from "@/components/ui/spotlight-card";

const benefits = [
  {
    icon: Bug,
    title: "Piolho & Lêndeas",
    description: "Ação pediculicida que elimina piolhos e lêndeas desde a primeira aplicação. A fórmula age diretamente no couro cabeludo, quebrando o ciclo de infestação de forma eficaz e segura.",
    glowColor: "blue" as const,
    color: "text-primary",
    bg: "bg-primary/10",
  },
  {
    icon: Snowflake,
    title: "Caspa",
    description: "Combate a descamação e a coceira causadas pela caspa. Seus ativos antifúngicos regulam a renovação celular do couro cabeludo, proporcionando alívio duradouro e couro limpo.",
    glowColor: "blue" as const,
    color: "text-primary",
    bg: "bg-primary/10",
  },
  {
    icon: Droplets,
    title: "Cabelo Oleoso",
    description: "Controla a oleosidade excessiva sem ressecar os fios. A limpeza profunda remove o excesso de sebo, mantendo os cabelos leves, soltos e com aspecto saudável por mais tempo.",
    glowColor: "blue" as const,
    color: "text-primary",
    bg: "bg-primary/10",
  },
  {
    icon: ShieldAlert,
    title: "Seborreia",
    description: "Trata a dermatite seborreica com ação anti-inflamatória e antifúngica. Reduz a vermelhidão, irritação e as crostas no couro cabeludo, restaurando o equilíbrio natural da pele.",
    glowColor: "blue" as const,
    color: "text-primary",
    bg: "bg-primary/10",
  },
  {
    icon: FlaskConical,
    title: "Composição",
    description: "Formulado com extrato de Neem e ativos naturais de alta performance. Livre de parabenos e ingredientes agressivos, garante um tratamento potente e ao mesmo tempo gentil com os fios.",
    glowColor: "blue" as const,
    color: "text-primary",
    bg: "bg-primary/10",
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
          {/* section label removed */}
          <h2 className="text-3xl md:text-5xl font-serif mt-3 text-foreground">
            Por Que Escolher o Piocepse?
          </h2>
          <p className="text-muted-foreground mt-4 max-w-2xl mx-auto text-lg">
            Fórmula desenvolvida com ingredientes naturais para cuidar dos seus cabelos com eficiência e carinho.
          </p>
        </motion.div>

        <motion.div
          className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6 justify-items-center"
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
