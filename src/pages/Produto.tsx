import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Shield, Leaf, Bug, Droplets, Sparkles, CheckCircle, ArrowRight } from "lucide-react";
import { GlowCard } from "@/components/ui/spotlight-card";

const benefits = [
  { icon: Bug, title: "Eliminação de piolhos e lêndeas", desc: "A fórmula age diretamente nos parasitas, auxiliando na eliminação completa de piolhos e lêndeas, promovendo uma limpeza profunda e eficaz do couro cabeludo." },
  { icon: Leaf, title: "Extrato de Neem 100% natural", desc: "Ingrediente natural reconhecido mundialmente por suas propriedades inseticidas e antifúngicas, seguro para uso em crianças e adultos." },
  { icon: Droplets, title: "Controle de oleosidade", desc: "Regula a produção de sebo, mantendo os cabelos limpos e frescos por mais tempo, sem ressecar os fios." },
  { icon: Shield, title: "Combate caspa e seborreia", desc: "Propriedades antifúngicas que ajudam a controlar a caspa e a seborreia, promovendo um couro cabeludo equilibrado." },
  { icon: Sparkles, title: "Limpeza profunda dos fios", desc: "Remove resíduos de produtos, poluição e impurezas acumuladas, devolvendo a leveza e o brilho natural dos cabelos." },
];

const differentials = [
  "Fórmula suave, indicada para toda a família",
  "Não agride o couro cabeludo sensível",
  "Pode ser usado como shampoo de uso diário",
  "Sem parabenos prejudiciais",
  "Fragrância agradável e suave",
  "Resultados visíveis desde a primeira aplicação",
];

const Produto = () => {
  return (
    <>
      {/* 1. Hero - dark navy gradient */}
      <section className="relative overflow-hidden py-24 md:py-32" style={{ background: "var(--gradient-hero)" }}>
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
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
              <span className="inline-block glass-card text-primary-foreground/90 text-sm font-semibold px-4 py-1.5 rounded-full mb-6">
                Conheça o produto
              </span>
              <h1 className="text-4xl md:text-6xl font-serif leading-[1.1] text-primary-foreground mb-6">
                Shampoo <span className="text-gradient-gold">Piocepse</span>
              </h1>
              <p className="text-lg md:text-xl text-primary-foreground/60 max-w-2xl mx-auto font-light leading-relaxed">
                Fórmula exclusiva com Extrato de Neem que combina limpeza profunda, tratamento contra piolhos e cuidado com o couro cabeludo em um único produto.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. Benefícios - GlowCards */}
      <section className="py-24 bg-background relative overflow-hidden">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-72 h-72 bg-accent/5 rounded-full blur-3xl" />
        <div className="container mx-auto px-4 relative z-10">
          <h2 className="text-3xl md:text-5xl font-serif text-foreground text-center mb-14">Benefícios detalhados</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto justify-items-center">
            {benefits.map((b, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="h-full w-full"
              >
                <GlowCard glowColor="blue" customSize className="w-full h-full !aspect-auto">
                  <div className="flex flex-col items-center text-center p-6 relative z-10 h-full">
                    <b.icon className="w-8 h-8 text-primary mb-5" />
                    <h3 className="font-bold text-lg mb-3 text-foreground">{b.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{b.desc}</p>
                  </div>
                </GlowCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Comprar online (CTA) - dark navy + gold button */}
      <section className="py-20 relative overflow-hidden" style={{ background: "var(--gradient-hero)" }}>
        <motion.div
          animate={{ scale: [1, 1.15, 1] }}
          transition={{ duration: 8, repeat: Infinity }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-accent/5 blur-3xl"
        />
        <div className="container mx-auto px-4 text-center relative z-10">
          <h2 className="text-2xl md:text-4xl font-serif text-primary-foreground mb-8">
            Gostou? <span className="text-gradient-gold">Experimente agora!</span>
          </h2>
          <Link to="/vendas">
            <motion.button
              whileHover={{ scale: 1.05, y: -3 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center justify-center gap-3 px-10 py-5 rounded-2xl text-base font-black shadow-2xl shadow-accent/30 transition-all uppercase tracking-wide text-foreground"
              style={{ background: "var(--gradient-gold)" }}
            >
              Comprar online <ArrowRight className="w-5 h-5" />
            </motion.button>
          </Link>
        </div>
      </section>

      {/* 4. Diferenciais */}
      <section className="py-24 bg-card">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-5xl font-serif text-foreground text-center mb-14">Diferenciais</h2>
            <div className="grid sm:grid-cols-2 gap-4">
              {differentials.map((d, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  className="flex items-center gap-3 bg-background rounded-lg border border-border p-4 hover:border-primary/30 hover:shadow-md transition-all"
                >
                  <CheckCircle className="w-5 h-5 text-success shrink-0" />
                  <span className="text-sm text-foreground font-medium">{d}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. Indicação de uso */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-5xl font-serif text-foreground text-center mb-14">Indicação de uso</h2>
            <div className="bg-card rounded-2xl border border-border p-8 shadow-sm">
              <ul className="space-y-4 text-muted-foreground">
                <li className="flex gap-3"><span className="text-accent font-bold">•</span> Aplique nos cabelos molhados, massageando suavemente o couro cabeludo.</li>
                <li className="flex gap-3"><span className="text-accent font-bold">•</span> Deixe agir por 2 a 3 minutos.</li>
                <li className="flex gap-3"><span className="text-accent font-bold">•</span> Enxágue completamente com água abundante.</li>
                <li className="flex gap-3"><span className="text-accent font-bold">•</span> Para tratamento intensivo, repita a aplicação e use diariamente por 7 dias.</li>
                <li className="flex gap-3"><span className="text-accent font-bold">•</span> Para manutenção, use 2 a 3 vezes por semana.</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Produto;
