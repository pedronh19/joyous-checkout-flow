import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Shield, Leaf, Bug, Droplets, Sparkles, Check, X, ArrowRight, MapPin, ShoppingCart, FlaskConical, Award, BookOpen, Baby } from "lucide-react";
import { GlowCard } from "@/components/ui/spotlight-card";
import ProductGallery from "@/components/ProductGallery";
import productHero from "@/assets/product-hero.png";
import gallery3 from "@/assets/product-gallery-3.jpg";
import genericShampoo from "@/assets/generic-shampoo.png";
import howtoStep1 from "@/assets/howto-step1.jpg";
import howtoStep2 from "@/assets/howto-step2.jpg";
import howtoStep3 from "@/assets/howto-step3.jpg";

const benefits = [
  { icon: Bug, title: "Piolho & Lêndeas", desc: "Elimina piolhos e lêndeas com a ação natural da azadiractina presente no extrato de Neem, interrompendo o ciclo reprodutivo dos parasitas." },
  { icon: Sparkles, title: "Caspa", desc: "Combate a descamação do couro cabeludo, reduzindo a caspa desde as primeiras lavagens e devolvendo a saúde capilar." },
  { icon: Droplets, title: "Cabelo Oleoso", desc: "Controla a oleosidade excessiva do couro cabeludo, promovendo uma limpeza profunda sem ressecar os fios." },
  { icon: Shield, title: "Seborreia", desc: "Auxilia no tratamento da dermatite seborreica, aliviando a coceira e a irritação com ingredientes suaves e eficazes." },
  { icon: Leaf, title: "Composição Natural", desc: "Formulado com extrato de Neem 100% natural, livre de parabenos agressivos, seguro para toda a família incluindo crianças." },
];

const howItWorks = [
  { step: "01", title: "Aplique o shampoo", desc: "Passe o shampoo antipiolhos em toda a cabeça, massageie bem e deixe-o penetrar no couro cabeludo.", image: howtoStep1 },
  { step: "02", title: "Deixe agir 30 minutos", desc: "Aguarde 30 minutos para o shampoo fazer sua mágica e agir contra piolhos, lêndeas, caspa e oleosidade.", image: howtoStep2 },
  { step: "03", title: "Enxágue e seque", desc: "Lave o cabelo, seque e veja seu cabelo perfeito: livre de piolhos, lêndeas e caspa, e com brilho e frescor renovados!", image: howtoStep3 },
];

const comparison = [
  "Mata piolhos e lêndeas",
  "Acaba com a caspa",
  "Controla a oleosidade",
  "Extrato de Neem 100% natural",
  "Indicado para todas as idades",
  "Resultados desde a 1ª aplicação",
];

const piocepseChecks: boolean[] = [true, true, true, true, true, true];
const genericChecks: boolean[] = [false, false, true, false, false, false];

const safety = [
  { icon: Shield, title: "Dermatologicamente testado", desc: "Aprovado em testes dermatológicos rigorosos para garantir segurança em todos os tipos de pele e cabelo." },
  { icon: Award, title: "Registrado na ANVISA", desc: "Produto regularizado e aprovado pelos órgãos competentes, atendendo às normas brasileiras de cosméticos." },
  { icon: FlaskConical, title: "Eficácia comprovada", desc: "Estudos clínicos demonstram resultados visíveis desde as primeiras aplicações no combate aos parasitas." },
];

const Produto = () => {
  return (
    <>
      {/* 1. Header - Conhecer o produto */}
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

      {/* 2. Benefícios + foto */}
      <section className="py-24 bg-background relative overflow-hidden">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-72 h-72 bg-accent/5 rounded-full blur-3xl" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-5xl font-serif text-foreground">Benefícios <span className="text-gradient-gold">detalhados</span></h2>
          </div>
          <div className="grid lg:grid-cols-5 gap-10 items-center max-w-6xl mx-auto">
            {/* Foto */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-2 relative"
            >
              <div className="relative rounded-3xl overflow-hidden shadow-2xl bg-gradient-to-br from-primary/10 to-accent/10 p-6 md:p-10 aspect-[4/5]">
                <img
                  src={productHero}
                  alt="Shampoo Piocepse - Frasco com extrato de Neem"
                  className="w-full h-full object-contain drop-shadow-2xl"
                />
                <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-accent/20 rounded-full blur-3xl" />
              </div>
            </motion.div>

            {/* Lista de benefícios */}
            <ul className="lg:col-span-3 space-y-5">
              {benefits.map((b, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  className="flex items-start gap-4 group"
                >
                  <div className="flex-shrink-0 w-10 h-10 rounded-full bg-primary/10 group-hover:bg-primary/15 transition-colors flex items-center justify-center">
                    <b.icon className="w-5 h-5 text-primary" />
                  </div>
                  <div className="flex-1 pt-0.5">
                    <h3 className="font-bold text-base md:text-lg text-foreground mb-1">{b.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{b.desc}</p>
                  </div>
                </motion.li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 3. Fotos do shampoo */}
      <ProductGallery />

      {/* 4. Como usar? */}
      <section className="py-24 relative overflow-hidden" style={{ background: "var(--gradient-hero)" }}>
        <motion.div
          animate={{ scale: [1, 1.2, 1], opacity: [0.1, 0.2, 0.1] }}
          transition={{ duration: 10, repeat: Infinity }}
          className="absolute top-1/4 -left-20 w-96 h-96 rounded-full bg-primary/15 blur-3xl"
        />
        <motion.div
          animate={{ scale: [1, 1.3, 1], opacity: [0.1, 0.2, 0.1] }}
          transition={{ duration: 12, repeat: Infinity, delay: 3 }}
          className="absolute bottom-1/4 -right-20 w-96 h-96 rounded-full bg-accent/15 blur-3xl"
        />
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-14">
            <span className="inline-block glass-card text-primary-foreground/90 text-sm font-semibold px-4 py-1.5 rounded-full mb-4">
              Modo de uso
            </span>
            <h2 className="text-3xl md:text-5xl font-serif text-primary-foreground">
              Como <span className="text-gradient-gold">usar?</span>
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {howItWorks.map((s, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="relative glass-card rounded-2xl overflow-hidden border border-primary-foreground/10 flex flex-col"
              >
                <div className="p-7 pb-5">
                  <div className="text-5xl font-serif text-gradient-gold mb-4">{s.step}</div>
                  <h3 className="text-lg font-bold text-primary-foreground mb-3">{s.title}</h3>
                  <p className="text-sm text-primary-foreground/60 leading-relaxed">{s.desc}</p>
                </div>
                <div className="mt-auto aspect-[4/3] overflow-hidden">
                  <img
                    src={s.image}
                    alt={s.title}
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Diferenciais - Comparação */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-14">
              <h2 className="text-3xl md:text-5xl font-serif text-foreground">
                Por que escolher o <span className="text-gradient-gold">Piocepse?</span>
              </h2>
              <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">
                Compare o Piocepse com um shampoo comum e veja a diferença.
              </p>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="rounded-3xl overflow-hidden border border-border bg-card shadow-xl"
            >
              {/* Cabeçalho com produtos */}
              <div className="grid grid-cols-[1.4fr_1fr_1fr] sm:grid-cols-[2fr_1fr_1fr] bg-primary/5 border-b border-border">
                <div className="p-3 sm:p-6" />
                <div className="flex flex-col items-center justify-end p-3 sm:p-6 border-l border-border bg-accent/5">
                  <div className="h-20 sm:h-32 flex items-end justify-center mb-2">
                    <img
                      src={productHero}
                      alt="Piocepse"
                      loading="lazy"
                      className="h-full w-auto object-contain drop-shadow-lg"
                    />
                  </div>
                  <span className="text-[10px] sm:text-sm font-bold text-gradient-gold uppercase tracking-wider">
                    Piocepse
                  </span>
                </div>
                <div className="flex flex-col items-center justify-end p-3 sm:p-6 border-l border-border">
                  <div className="h-20 sm:h-32 flex items-end justify-center mb-2">
                    <img
                      src={genericShampoo}
                      alt="Shampoo comum"
                      loading="lazy"
                      className="h-full w-auto object-contain opacity-70"
                    />
                  </div>
                  <span className="text-[10px] sm:text-sm font-semibold text-muted-foreground uppercase tracking-wider text-center">
                    Shampoo comum
                  </span>
                </div>
              </div>

              {/* Linhas de comparação */}
              {comparison.map((feature, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.06 }}
                  className={`grid grid-cols-[1.4fr_1fr_1fr] sm:grid-cols-[2fr_1fr_1fr] items-center ${
                    i % 2 === 0 ? "bg-card" : "bg-primary/[0.02]"
                  } ${i !== comparison.length - 1 ? "border-b border-border" : ""}`}
                >
                  <div className="p-3 sm:p-5 text-xs sm:text-base font-semibold text-foreground">
                    {feature}
                  </div>
                  <div className="flex justify-center p-3 sm:p-5 border-l border-border bg-accent/5">
                    {piocepseChecks[i] ? (
                      <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-success/15 flex items-center justify-center">
                        <Check className="w-5 h-5 sm:w-6 sm:h-6 text-success" strokeWidth={3} />
                      </div>
                    ) : (
                      <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-destructive/10 flex items-center justify-center">
                        <X className="w-5 h-5 sm:w-6 sm:h-6 text-destructive" strokeWidth={3} />
                      </div>
                    )}
                  </div>
                  <div className="flex justify-center p-3 sm:p-5 border-l border-border">
                    {genericChecks[i] ? (
                      <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-success/10 flex items-center justify-center">
                        <Check className="w-5 h-5 sm:w-6 sm:h-6 text-success/70" strokeWidth={3} />
                      </div>
                    ) : (
                      <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-muted flex items-center justify-center">
                        <X className="w-5 h-5 sm:w-6 sm:h-6 text-muted-foreground" strokeWidth={3} />
                      </div>
                    )}
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* 6. Indicação de uso (link para blog) */}
      <section className="py-24 bg-card">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-14">
              <h2 className="text-3xl md:text-5xl font-serif text-foreground">
                Indicação de <span className="text-gradient-gold">uso</span>
              </h2>
              <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">
                Aprenda o passo a passo correto para extrair o máximo dos resultados.
              </p>
            </div>

            <Link to="/blog" className="block group">
              <motion.div
                whileHover={{ y: -4 }}
                className="grid md:grid-cols-2 gap-0 rounded-3xl overflow-hidden border border-border bg-background shadow-lg hover:shadow-2xl transition-all"
              >
                <div className="relative aspect-[4/3] md:aspect-auto overflow-hidden">
                  <img
                    src={gallery3}
                    alt="Como usar o Shampoo Piocepse corretamente"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/40 to-transparent" />
                </div>
                <div className="p-8 md:p-10 flex flex-col justify-center">
                  <div className="inline-flex items-center gap-2 text-accent text-xs font-bold uppercase tracking-wider mb-4">
                    <BookOpen className="w-4 h-4" /> Tutorial completo no blog
                  </div>
                  <h3 className="text-2xl md:text-3xl font-serif text-foreground mb-4">
                    Guia completo de aplicação do <span className="text-gradient-gold">Piocepse</span>
                  </h3>
                  <p className="text-muted-foreground mb-6 leading-relaxed">
                    Veja a forma correta de aplicar, tempo de ação, frequência ideal e dicas para potencializar o tratamento contra piolhos e lêndeas.
                  </p>
                  <span className="inline-flex items-center gap-2 text-primary font-semibold group-hover:gap-3 transition-all">
                    Ler artigo no blog <ArrowRight className="w-4 h-4" />
                  </span>
                </div>
              </motion.div>
            </Link>
          </div>
        </div>
      </section>

      {/* 7. Segurança e eficácia */}
      <section className="py-24 bg-background relative overflow-hidden">
        <div className="absolute top-20 right-10 w-72 h-72 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-20 left-10 w-72 h-72 bg-accent/5 rounded-full blur-3xl" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-5xl font-serif text-foreground">
              Segurança e <span className="text-gradient-gold">eficácia</span>
            </h2>
            <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">
              Um produto desenvolvido com rigor científico e aprovado pelos principais órgãos reguladores.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto justify-items-center">
            {safety.map((s, i) => (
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
                    <s.icon className="w-8 h-8 text-primary mb-5" />
                    <h3 className="font-bold text-lg mb-3 text-foreground">{s.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
                  </div>
                </GlowCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. CTA final - Pronto para resolver seu problema? */}
      <section className="py-24 relative overflow-hidden" style={{ background: "var(--gradient-hero)" }}>
        <motion.div
          animate={{ scale: [1, 1.15, 1] }}
          transition={{ duration: 8, repeat: Infinity }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-accent/5 blur-3xl"
        />
        <div className="container mx-auto px-4 text-center relative z-10">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-serif text-primary-foreground mb-6"
          >
            Pronto para resolver <span className="text-gradient-gold">seu problema?</span>
          </motion.h2>
          <p className="text-primary-foreground/60 max-w-xl mx-auto mb-10 text-base md:text-lg font-light">
            Encontre o Piocepse na farmácia mais próxima ou compre online com entrega para todo o Brasil.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link to="/farmacias">
              <motion.button
                whileHover={{ scale: 1.05, y: -3 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center justify-center gap-3 px-8 py-5 rounded-2xl text-base font-bold border border-primary-foreground/20 bg-primary-foreground/5 hover:bg-primary-foreground/10 text-primary-foreground transition-all uppercase tracking-wide"
              >
                <MapPin className="w-5 h-5" /> Farmácias próximas
              </motion.button>
            </Link>
            <Link to="/vendas">
              <motion.button
                whileHover={{ scale: 1.05, y: -3 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center justify-center gap-3 px-8 py-5 rounded-2xl text-base font-black shadow-2xl shadow-accent/30 transition-all uppercase tracking-wide text-foreground"
                style={{ background: "var(--gradient-gold)" }}
              >
                <ShoppingCart className="w-5 h-5" /> Comprar online
              </motion.button>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};

export default Produto;
