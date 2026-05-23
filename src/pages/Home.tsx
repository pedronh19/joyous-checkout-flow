import { Link } from "react-router-dom";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useRef, MouseEvent } from "react";

const TiltImage = ({ src, alt }: { src: string; alt: string }) => {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 150, damping: 20 });
  const sy = useSpring(y, { stiffness: 150, damping: 20 });
  const rotateX = useTransform(sy, [-0.5, 0.5], ["12deg", "-12deg"]);
  const rotateY = useTransform(sx, [-0.5, 0.5], ["-12deg", "12deg"]);
  const translateX = useTransform(sx, [-0.5, 0.5], ["-12px", "12px"]);
  const translateY = useTransform(sy, [-0.5, 0.5], ["-12px", "12px"]);

  const handleMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  };
  const handleLeave = () => { x.set(0); y.set(0); };

  return (
    <div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{ perspective: 1200 }}
      className="w-full h-full"
    >
      <motion.img
        src={src}
        alt={alt}
        style={{ rotateX, rotateY, x: translateX, y: translateY, transformStyle: "preserve-3d" }}
        className="w-full h-full object-contain drop-shadow-2xl will-change-transform"
      />
    </div>
  );
};
import { Shield, Sparkles, Leaf, Bug, Droplets, CheckCircle, Star, ArrowRight, MapPin, ShoppingCart } from "lucide-react";
import productHero from "@/assets/product-hero.png";

const benefits = [
  { icon: Bug, title: "Piolho e Lêndeas", desc: "Elimina piolhos e lêndeas com a ação natural da azadiractina presente no extrato de Neem, interrompendo o ciclo reprodutivo dos parasitas." },
  { icon: Sparkles, title: "Caspa", desc: "Combate a descamação do couro cabeludo, reduzindo a caspa desde as primeiras lavagens e devolvendo a saúde capilar." },
  { icon: Droplets, title: "Cabelo Oleoso", desc: "Controla a oleosidade excessiva do couro cabeludo, promovendo uma limpeza profunda sem ressecar os fios." },
  { icon: Shield, title: "Seborreia", desc: "Auxilia no tratamento da dermatite seborreica, aliviando a coceira e a irritação com ingredientes suaves e eficazes." },
  { icon: Leaf, title: "Composição Natural", desc: "Formulado com extrato de Neem, livre de parabenos agressivos, seguro para toda a família incluindo crianças." },
];

const steps = [
  { num: "01", title: "Aplique nos cabelos molhados", desc: "Molhe os cabelos e aplique o Shampoo Piocepse massageando suavemente." },
  { num: "02", title: "Deixe agir por 30 minutos", desc: "Aguarde 30 minutos para que a fórmula penetre profundamente e faça efeito." },
  { num: "03", title: "Enxágue completamente", desc: "Enxágue bem e repita se necessário. Use regularmente para melhores resultados." },
];

const testimonials = [
  { name: "brufrota", source: "Instagram", text: "O melhor shampoo! Eu tô impactada até hojeeeeee, minha filha só usou uma vez e nunca mais teve a mais de 1 ano.", rating: 5 },
  { name: "gabrielamartins892", source: "Shopee", text: "Eu super indico o piocepse. Já havia usado vários outros produtos e nada dava jeito, esse é perfeito. Com 6 dias de tratamento as lêndeas secaram e caíram todas. Um dia após o uso minha filha não coçava mais a cabeça. Parabéns aos fabricantes!", rating: 5 },
  { name: "tialusilva2017", source: "Instagram", text: "Simplesmente maravilhoso, super indico. Minha irmã usou na filha dela pra piolho, eu já usei pra caspa, é excelente, deixa o cabelo muito limpo, leve, solto e com muito brilho.", rating: 5 },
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

      {/* Benefits — editorial timeline with gold accents */}
      <section className="py-24 md:py-32 bg-background relative overflow-hidden">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-72 h-72 bg-accent/5 rounded-full blur-3xl" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">
            {/* Product visual */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-5 relative"
            >
              <div className="relative flex justify-center items-center">
                <div className="absolute inset-0 bg-primary/5 rounded-[60px] rotate-6 scale-105 -z-10" />
                <div className="absolute inset-0 border border-accent/15 rounded-[60px] -rotate-3 -z-10" />
                <div className="bg-card p-8 lg:p-12 rounded-[48px] shadow-[0_40px_80px_-20px_hsl(var(--primary)/0.15)] relative overflow-hidden w-full aspect-[4/5] flex items-center justify-center">
                  <div className="absolute inset-0 bg-gradient-to-br from-background via-transparent to-card opacity-50 pointer-events-none" />
                  <div className="relative z-10 w-full h-full">
                    <TiltImage src={productHero} alt="Shampoo Piocepse - Frasco com extrato de Neem" />
                  </div>
                  <div className="absolute bottom-6 right-6 z-20 bg-accent text-foreground text-[10px] font-bold tracking-widest px-3 py-1.5 rounded-full uppercase">
                    Premium
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Content */}
            <div className="lg:col-span-7 flex flex-col">
              <div className="mb-10 md:mb-12">
                <div className="flex items-center gap-3 mb-4">
                  <span className="h-px w-10 bg-accent" />
                  <span className="text-accent font-medium tracking-[0.25em] uppercase text-[11px]">
                    Tratamento Avançado
                  </span>
                </div>
                <h2 className="text-foreground text-4xl lg:text-5xl font-serif font-bold leading-tight">
                  Benefícios <span className="text-accent italic font-normal">exclusivos</span> para você
                </h2>
              </div>

              <div className="space-y-8 relative">
                <div className="absolute left-[11px] top-2 bottom-2 w-px bg-gradient-to-b from-accent via-accent/30 to-transparent" />
                {benefits.map((b, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.08 }}
                    className="pl-10 relative group"
                  >
                    <div className="absolute left-0 top-1.5 w-[22px] h-[22px] rounded-full border border-accent bg-background flex items-center justify-center transition-colors group-hover:bg-accent">
                      <div className="w-1.5 h-1.5 rounded-full bg-accent group-hover:bg-background" />
                    </div>
                    <h3 className="text-foreground text-lg md:text-xl font-serif font-bold mb-2">{b.title}</h3>
                    <p className="text-muted-foreground leading-relaxed text-sm lg:text-base max-w-xl">{b.desc}</p>
                  </motion.div>
                ))}
              </div>
            </div>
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

      {/* Safety — floating cards */}
      <section className="py-24 md:py-32 bg-card relative overflow-hidden">
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent" />
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24 items-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="lg:col-span-5 space-y-6"
            >
              <span className="block text-accent font-semibold tracking-[0.2em] text-xs uppercase">
                Compromisso
              </span>
              <h2 className="text-foreground text-4xl md:text-5xl lg:text-6xl font-serif leading-[1.1]">
                Segurança e <br />
                <span className="text-accent italic font-normal">eficácia</span>
              </h2>
              <p className="text-muted-foreground text-base md:text-lg leading-relaxed max-w-md font-light">
                Nosso compromisso é oferecer um produto seguro e eficaz para toda a família, com qualidade comprovada e ingredientes selecionados.
              </p>
            </motion.div>

            <div className="lg:col-span-7 space-y-4">
              {[
                { num: "01", title: "Fórmula segura", text: "Adequada para crianças e adultos, sem agredir o couro cabeludo." },
                { num: "02", title: "Ingredientes naturais", text: "Extrato de Neem de alta qualidade, livre de parabenos agressivos." },
                { num: "03", title: "Aprovado pelos consumidores", text: "Testado e validado por milhares de famílias brasileiras." },
              ].map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="group bg-background border border-border/60 p-7 md:p-8 rounded-2xl shadow-[0_4px_20px_-10px_hsl(var(--primary)/0.08)] transition-all duration-300 hover:shadow-[0_20px_40px_-15px_hsl(var(--primary)/0.15)] hover:-translate-y-1 flex gap-6 md:gap-8 items-start"
                >
                  <span className="text-4xl font-serif text-accent/40 font-bold leading-none shrink-0">
                    {item.num}
                  </span>
                  <div className="space-y-2">
                    <h3 className="text-lg md:text-xl font-bold text-foreground font-serif">{item.title}</h3>
                    <p className="text-muted-foreground leading-relaxed text-sm md:text-base">{item.text}</p>
                  </div>
                </motion.div>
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
                <p className="text-xs text-muted-foreground">{t.source}</p>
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

      {/* Final CTA - Pronto para resolver seu problema? (mesmo da página de produto) */}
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

export default Home;
