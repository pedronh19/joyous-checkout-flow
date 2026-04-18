import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Shield, Sparkles, Leaf, Bug, Droplets, CheckCircle, Star, ArrowRight } from "lucide-react";
import { GlowCard } from "@/components/ui/spotlight-card";

const benefits = [
  { icon: Bug, title: "Elimina piolhos e lêndeas", desc: "Ação profunda que auxilia na remoção completa de piolhos e lêndeas." },
  { icon: Leaf, title: "Extrato de Neem natural", desc: "Fórmula com ingredientes naturais, sem produtos agressivos ao couro cabeludo." },
  { icon: Droplets, title: "Controla a oleosidade", desc: "Equilíbrio ideal para cabelos limpos por mais tempo." },
  { icon: Shield, title: "Combate caspa e seborreia", desc: "Tratamento eficaz que promove um couro cabeludo saudável." },
  { icon: Sparkles, title: "Limpeza profunda", desc: "Remove impurezas e resíduos, deixando os cabelos leves e brilhantes." },
];

const steps = [
  { num: "01", title: "Aplique nos cabelos molhados", desc: "Molhe os cabelos e aplique o Shampoo Piocepse massageando suavemente." },
  { num: "02", title: "Massageie por 3 minutos", desc: "Deixe agir por alguns minutos para que a fórmula penetre profundamente." },
  { num: "03", title: "Enxágue completamente", desc: "Enxágue bem e repita se necessário. Use regularmente para melhores resultados." },
];

const testimonials = [
  { name: "Ana Paula", text: "Minha filha estava com piolhos há semanas. Depois do Piocepse, resolveu rapidinho!", rating: 5 },
  { name: "Carla Mendes", text: "Excelente shampoo! Além de eliminar os piolhos, deixou o cabelo super macio.", rating: 5 },
  { name: "Juliana Costa", text: "Recomendo para todas as mães. Prático, eficaz e com cheiro agradável.", rating: 5 },
];

const Home = () => {
  return (
    <>
      {/* Hero - dark navy gradient like /vendas */}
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
                Shampoo com Extrato de Neem
              </span>
              <h1 className="text-4xl md:text-6xl font-serif leading-[1.1] text-primary-foreground mb-6">
                Cabelos limpos, protegidos e{" "}
                <span className="text-gradient-gold">sem complicações</span>
              </h1>
              <p className="text-lg md:text-xl text-primary-foreground/60 mb-10 max-w-2xl mx-auto font-light leading-relaxed">
                O Shampoo Piocepse oferece limpeza profunda auxiliando na eliminação de piolhos e lêndeas, com uma fórmula segura e eficaz à base de Extrato de Neem.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link to="/produto">
                  <motion.button
                    whileHover={{ scale: 1.03, y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-2xl text-base font-bold text-primary-foreground border border-primary-foreground/20 hover:bg-primary-foreground/10 transition-all"
                  >
                    Saiba mais <ArrowRight className="w-4 h-4" />
                  </motion.button>
                </Link>
                <Link to="/vendas">
                  <motion.button
                    whileHover={{ scale: 1.03, y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-2xl text-base font-black shadow-2xl shadow-accent/40 transition-all uppercase tracking-wide text-foreground"
                    style={{ background: "var(--gradient-gold)" }}
                  >
                    Comprar online
                  </motion.button>
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Benefits with GlowCards */}
      <section className="py-24 bg-background relative overflow-hidden">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-72 h-72 bg-accent/5 rounded-full blur-3xl" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-5xl font-serif text-foreground mb-4">Benefícios principais</h2>
            <p className="text-muted-foreground max-w-xl mx-auto text-lg">Uma fórmula completa para cuidar dos seus cabelos com segurança e eficácia.</p>
          </div>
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

      {/* How it works */}
      <section className="py-24 bg-card">
        <div className="container mx-auto px-4">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-5xl font-serif text-foreground mb-4">Como funciona</h2>
            <p className="text-muted-foreground max-w-xl mx-auto text-lg">Simples, prático e eficaz. Siga três passos para resultados visíveis.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {steps.map((s, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="text-center"
              >
                <span className="text-6xl font-black text-gradient-gold block mb-3">{s.num}</span>
                <h3 className="font-semibold text-foreground mb-2 text-lg">{s.title}</h3>
                <p className="text-sm text-muted-foreground">{s.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Safety */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto bg-gradient-to-r from-primary/5 to-primary/10 rounded-2xl p-8 md:p-12 border border-primary/20">
            <div className="text-center mb-8">
              <h2 className="text-3xl md:text-4xl font-serif text-foreground mb-4">Segurança e eficácia</h2>
              <p className="text-muted-foreground max-w-xl mx-auto">
                Nosso compromisso é oferecer um produto seguro e eficaz para toda a família.
              </p>
            </div>
            <div className="grid sm:grid-cols-3 gap-6 text-center">
              {[
                { icon: Shield, text: "Fórmula segura para crianças e adultos" },
                { icon: Leaf, text: "Ingredientes naturais de alta qualidade" },
                { icon: CheckCircle, text: "Testado e aprovado por consumidores" },
              ].map((item, i) => (
                <div key={i} className="flex flex-col items-center gap-3">
                  <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center">
                    <item.icon className="w-7 h-7 text-primary" />
                  </div>
                  <p className="text-sm font-medium text-foreground">{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials preview */}
      <section className="py-24 bg-card">
        <div className="container mx-auto px-4">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-5xl font-serif text-foreground mb-4">O que dizem nossos clientes</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {testimonials.map((t, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-background rounded-xl border border-border p-6 hover:shadow-xl hover:border-primary/30 transition-all"
              >
                <div className="flex gap-0.5 mb-3">
                  {Array.from({ length: t.rating }).map((_, j) => (
                    <Star key={j} className="w-4 h-4 text-accent fill-accent" />
                  ))}
                </div>
                <p className="text-sm text-muted-foreground mb-4 italic">"{t.text}"</p>
                <p className="text-sm font-semibold text-foreground">{t.name}</p>
              </motion.div>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link to="/depoimentos">
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-sm font-bold text-foreground border border-border hover:border-primary/40 hover:bg-primary/5 transition-all"
              >
                Ver todos os depoimentos <ArrowRight className="w-4 h-4" />
              </motion.button>
            </Link>
          </div>
        </div>
      </section>

      {/* Final CTA - dark navy gradient */}
      <section className="py-24 relative overflow-hidden" style={{ background: "var(--gradient-hero)" }}>
        <motion.div
          animate={{ scale: [1, 1.15, 1] }}
          transition={{ duration: 8, repeat: Infinity }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-accent/5 blur-3xl"
        />
        <div className="container mx-auto px-4 text-center relative z-10">
          <h2 className="text-3xl md:text-5xl font-serif text-primary-foreground mb-4">
            Pronto para resolver o problema?
          </h2>
          <p className="text-primary-foreground/60 mb-10 max-w-lg mx-auto text-lg">
            Adquira o Shampoo Piocepse e tenha cabelos limpos, saudáveis e protegidos.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/vendas">
              <motion.button
                whileHover={{ scale: 1.05, y: -3 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center justify-center gap-3 px-10 py-5 rounded-2xl text-base font-black shadow-2xl shadow-accent/30 transition-all uppercase tracking-wide text-foreground"
                style={{ background: "var(--gradient-gold)" }}
              >
                Comprar online
              </motion.button>
            </Link>
            <Link to="/contato">
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center justify-center gap-2 px-8 py-5 rounded-2xl text-base font-bold text-primary-foreground border border-primary-foreground/20 hover:bg-primary-foreground/10 transition-all"
              >
                Fale conosco
              </motion.button>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};

export default Home;
