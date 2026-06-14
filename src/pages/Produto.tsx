import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Check, X, ArrowRight, MapPin, ShoppingCart, Leaf, Shield, Sparkles } from "lucide-react";
import ProductGallery from "@/components/ProductGallery";
import productHero from "@/assets/product-hero.png";
import productHeroJpg from "@/assets/secao3-neem-new.png";
import genericShampoo from "@/assets/generic-shampoo.png";
import step1Img from "@/assets/step-1-hand.png";
import step2Img from "@/assets/step-2-child.png";
import step3Img from "@/assets/step-3-woman.png";
import blogPreviewShampoo from "@/assets/blog-preview-shampoo.jpg";
import neemLeafBg from "@/assets/neem-leaf-bg.png";

const howItWorks = [
  { num: "01", title: "Aplique nos cabelos molhados", desc: "Distribua o shampoo uniformemente massageando suavemente o couro cabeludo para que a fórmula natural de Neem atue desde a raiz.", img: step1Img },
  { num: "02", title: "Deixe agir por 30 minutos", desc: "Aguarde o tempo necessário para que os ativos penetrem profundamente, garantindo a eliminação total e o brilho dos fios.", img: step2Img },
  { num: "03", title: "Enxágue completamente", desc: "Remova todo o produto com água abundante. Sinta seus cabelos leves, protegidos e completamente revitalizados.", img: step3Img },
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

      {/* 3. Fotos do shampoo */}
      <ProductGallery />

      {/* Seção: O poder do Extrato de Neem */}
      <section className="py-20 md:py-28 relative overflow-hidden bg-background" aria-label="O que é Extrato de Neem">
        {/* Background neem leaf image - faded */}
        <div
          className="absolute inset-0 pointer-events-none bg-center bg-no-repeat bg-cover opacity-[0.12]"
          style={{ backgroundImage: `url(${neemLeafBg})` }}
          aria-hidden="true"
        />
        {/* Decorative gradient orbs */}
        <div className="absolute top-[-10%] right-[-5%] w-[600px] h-[600px] rounded-full bg-accent/5 blur-[120px] pointer-events-none" />
        <div className="absolute bottom-[-10%] left-[-5%] w-[600px] h-[600px] rounded-full bg-primary/5 blur-[120px] pointer-events-none" />
        <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-primary/5 to-transparent pointer-events-none" />
        <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-accent/5 rounded-full blur-3xl pointer-events-none" />

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-6xl mx-auto">
            {/* Header */}
            <div className="text-center mb-16 md:mb-24 max-w-4xl mx-auto">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <span className="text-accent text-xs font-semibold tracking-[0.4em] uppercase mb-4 block">
                  Herança Ancestral
                </span>
                <h2 className="text-4xl md:text-6xl lg:text-7xl font-serif text-primary leading-[1.1] mb-6 md:mb-8">
                  O poder do <span className="italic font-normal text-accent border-b-2 border-accent/30">Extrato de Neem</span>
                </h2>
                <p className="text-base md:text-lg lg:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed font-light">
                  O Neem (<em>Azadirachta indica</em>) é uma árvore sagrada na Índia, utilizada há mais de 4 mil anos na medicina ayurvédica. Importamos o extrato mais puro para garantir uma ação biológica eficaz e gentil.
                </p>
              </motion.div>
            </div>

            {/* Staggered Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 lg:gap-10 items-stretch">
              {[
                {
                  title: "Proteção Biológica",
                  desc: "Cria uma barreira natural no couro cabeludo contra agentes externos e parasitas, mantendo a integridade capilar de forma 100% natural.",
                  icon: <Shield className="w-7 h-7 text-accent" strokeWidth={1} />,
                  label: "Saiba Mais",
                  variant: "white" as const,
                },
                {
                  title: "Equilíbrio Capilar",
                  desc: "Regula a oleosidade excessiva e combate a caspa sem remover a hidratação essencial, agindo especificamente onde o fio mais precisa.",
                  icon: <Leaf className="w-7 h-7 text-accent" strokeWidth={1} />,
                  label: "Fórmula Exclusiva",
                  variant: "dark" as const,
                },
                {
                  title: "Zero Toxicidade",
                  desc: "Totalmente livre de inseticidas sintéticos e parabenos. Uma escolha consciente e segura para o uso diário em toda a família.",
                  icon: <Sparkles className="w-7 h-7 text-accent" strokeWidth={1} />,
                  label: "Segurança Total",
                  variant: "white" as const,
                },
              ].map((item, i) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className={`group flex ${i === 1 ? "md:-mt-4" : "md:mt-12"}`}
                >
                  <div
                    className={`flex flex-col w-full p-8 md:p-10 lg:p-12 rounded-2xl transition-all duration-500 hover:-translate-y-2 ${
                      item.variant === "dark"
                        ? "bg-primary text-primary-foreground shadow-[0_50px_100px_-25px_hsl(var(--primary)/0.3)] relative overflow-hidden"
                        : "bg-card border border-border shadow-[0_30px_60px_-15px_hsl(var(--primary)/0.05)] hover:shadow-[0_40px_80px_-20px_hsl(var(--primary)/0.1)]"
                    }`}
                  >
                    {item.variant === "dark" && (
                      <div className="absolute top-0 right-0 w-48 h-48 bg-accent/10 rounded-full blur-3xl -mr-20 -mt-20 pointer-events-none" />
                    )}
                    <div
                      className={`w-14 h-14 rounded-xl flex items-center justify-center mb-8 md:mb-10 border ${
                        item.variant === "dark" ? "bg-white/5 border-white/10" : "bg-background border-border shadow-sm"
                      }`}
                    >
                      {item.icon}
                    </div>
                    <h3
                      className={`font-serif text-2xl md:text-3xl mb-5 ${
                        item.variant === "dark" ? "text-primary-foreground" : "text-foreground"
                      }`}
                    >
                      {item.title}
                    </h3>
                    <p
                      className={`leading-relaxed text-sm md:text-base font-light ${
                        item.variant === "dark" ? "text-primary-foreground/80" : "text-muted-foreground"
                      }`}
                    >
                      {item.desc}
                    </p>
                    <div
                      className={`mt-auto pt-8 flex items-center gap-2 ${
                        item.variant === "dark" ? "text-accent" : "group-hover:text-accent transition-colors"
                      }`}
                    >
                      <span
                        className={`h-px transition-all ${
                          item.variant === "dark" ? "w-12 bg-accent" : "w-8 bg-accent/30 group-hover:w-12"
                        }`}
                      />
                      <span className="text-[10px] tracking-widest uppercase font-semibold">{item.label}</span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Bottom accent */}
            <div className="mt-20 md:mt-32 flex flex-col items-center">
              <div className="w-px h-24 bg-gradient-to-b from-accent via-accent/50 to-transparent" />
              <div className="mt-6 p-2 rounded-full border border-accent/20 flex items-center justify-center">
                <div className="w-2 h-2 rounded-full bg-accent animate-pulse" />
              </div>
              <span className="mt-4 text-[10px] tracking-[0.5em] uppercase text-primary/40 font-bold italic">
                Essência da Natureza
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Como usar? */}
      <section className="relative py-16 md:py-20 bg-card" aria-label="Como funciona o Piocepse">
        {/* Ondulação divisória vinda da seção anterior */}
        <div className="absolute top-0 left-0 right-0 -translate-y-full leading-[0] pointer-events-none z-10">
          <svg
            viewBox="0 0 1440 100"
            preserveAspectRatio="none"
            className="w-full h-[60px] md:h-[100px] block"
            aria-hidden="true"
          >
            <path
              d="M0,50 C360,0 1080,100 1440,50 L1440,100 L0,100 Z"
              fill="hsl(var(--card))"
            />
          </svg>
        </div>
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-10 md:mb-14">
              <h2 className="text-3xl md:text-5xl font-serif text-foreground tracking-tight mb-4">
                Como <span className="italic text-accent font-normal">funciona</span>?
              </h2>
              <div className="h-1 w-20 bg-accent/30 mx-auto rounded-full" />
            </div>

            <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8 md:gap-8">
              {howItWorks.map((s, i) => (
                <motion.div
                  key={s.num}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: i * 0.1 }}
                  className="group relative flex flex-col rounded-2xl bg-background border border-border/60 hover:shadow-[0_20px_60px_-20px_hsl(var(--primary)/0.2)] hover:border-accent/40 transition-all duration-500"
                >
                  <span className="absolute top-0 left-6 -translate-y-1/2 z-10 bg-accent text-accent-foreground px-3 py-1 rounded-full shadow-lg text-[10px] font-bold tracking-[0.2em] uppercase font-sans">
                    Passo {s.num}
                  </span>

                  <div className="px-5 md:px-6 pt-7 md:pt-8 pb-2">
                    <h3 className="font-serif text-lg md:text-xl text-foreground mb-2 leading-tight">
                      {s.title}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed text-sm">
                      {s.desc}
                    </p>
                  </div>

                  <div className="relative mt-auto h-40 md:h-44 overflow-hidden rounded-b-2xl">
                    <img
                      src={s.img}
                      alt={`Passo ${s.num}: ${s.title}`}
                      loading="lazy"
                      width={1024}
                      height={1024}
                      className="absolute inset-0 w-full h-full object-contain object-bottom transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>


      {/* Por que escolher o Piocepse? - Comparação */}
      <section className="py-16 md:py-20 bg-background" aria-label="Por que escolher o Piocepse">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-10 md:mb-14">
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
              <div className="grid grid-cols-[1.4fr_1fr_1fr] sm:grid-cols-[2fr_1fr_1fr] bg-primary/5 border-b border-border">
                <div className="p-3 sm:p-6" />
                <div className="flex flex-col items-center justify-end p-3 sm:p-6 border-l border-border bg-accent/5">
                  <div className="h-20 sm:h-32 flex items-end justify-center mb-2">
                    <img src={productHero} alt="Piocepse" loading="lazy" className="h-full w-auto object-contain drop-shadow-lg" />
                  </div>
                  <span className="text-[10px] sm:text-sm font-bold text-gradient-gold uppercase tracking-wider">Piocepse</span>
                </div>
                <div className="flex flex-col items-center justify-end p-3 sm:p-6 border-l border-border">
                  <div className="h-20 sm:h-32 flex items-end justify-center mb-2">
                    <img src={genericShampoo} alt="Shampoo comum" loading="lazy" className="h-full w-auto object-contain opacity-70" />
                  </div>
                  <span className="text-[10px] sm:text-sm font-semibold text-muted-foreground uppercase tracking-wider text-center">Shampoo comum</span>
                </div>
              </div>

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
                  <div className="p-3 sm:p-5 text-xs sm:text-base font-semibold text-foreground">{feature}</div>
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

      {/* Safety — Segurança e eficácia */}
      <section className="py-10 md:py-14 bg-background" aria-label="Segurança e eficácia">
        <div className="container mx-auto px-4">
          <div className="text-center mb-8 md:mb-10">
            <h2 className="text-3xl md:text-5xl font-serif text-foreground mb-3">Segurança e <span className="italic text-accent font-normal">eficácia</span></h2>
            <div className="h-1 w-20 bg-accent/30 mx-auto rounded-full mb-3" />
            <p className="text-muted-foreground max-w-2xl mx-auto text-sm whitespace-nowrap overflow-hidden text-ellipsis px-4">Nosso compromisso é oferecer um produto seguro e eficaz para toda a família.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 max-w-5xl mx-auto">
            {[
              { title: "Fórmula segura", desc: "Adequada para crianças e adultos, sem agredir o couro cabeludo." },
              { title: "Ingredientes naturais", desc: "Extrato de Neem de alta qualidade, livre de parabenos agressivos." },
              { title: "Aprovado pelos consumidores", desc: "Testado e validado por milhares de famílias brasileiras." },
            ].map((s, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.12 }}
                className="bg-card p-8 rounded-xl shadow-sm border-t-4 border-accent transition-transform duration-300 hover:-translate-y-1 hover:shadow-md"
              >
                <h3 className="font-serif text-xl text-foreground text-center mb-3">{s.title}</h3>
                <p className="text-sm text-muted-foreground text-center leading-relaxed">{s.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Indicação de uso (link para blog) */}
      <section className="py-16 bg-card">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto">
            <Link to="/blog" className="block group">
              <motion.div
                whileHover={{ y: -4 }}
                className="grid grid-cols-[40%_1fr] gap-0 rounded-2xl overflow-hidden border border-border bg-background shadow-md hover:shadow-xl transition-all"
              >
                <div className="relative overflow-hidden">
                  <img
                    src={blogPreviewShampoo}
                    alt="Criança lavando o cabelo com Shampoo Piocepse"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/40 to-transparent" />
                </div>
                <div className="p-5 md:p-6 flex flex-col justify-center">
                  <h3 className="text-lg md:text-xl font-serif text-foreground mb-2">
                    Aprenda mais sobre o <span className="text-gradient-gold">Piocepse</span>
                  </h3>
                  <p className="text-xs md:text-sm text-muted-foreground mb-3 leading-relaxed">
                    Encontre artigos sobre por que escolher o Piocepse, dicas de uso, cuidados capilares, prevenção e informações para quem deseja revender.
                  </p>
                  <span className="inline-flex items-center gap-2 text-primary font-semibold text-sm group-hover:gap-3 transition-all">
                    Ler artigos <ArrowRight className="w-4 h-4" />
                  </span>
                </div>
              </motion.div>
            </Link>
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
