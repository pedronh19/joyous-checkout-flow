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
  { icon: Bug, title: "Piolho e Lêndeas", desc: "Elimina piolhos e lêndeas com a ação natural do Neem." },
  { icon: Sparkles, title: "Caspa", desc: "Reduz a descamação desde as primeiras lavagens." },
  { icon: Droplets, title: "Cabelo Oleoso", desc: "Controla a oleosidade sem ressecar os fios." },
  { icon: Shield, title: "Seborreia", desc: "Alivia a coceira e irritação da dermatite seborreica." },
  { icon: Leaf, title: "Composição Natural", desc: "Fórmula com Neem, segura para toda a família." },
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
      <section className="py-12 md:py-16 bg-background relative overflow-hidden">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-72 h-72 bg-accent/5 rounded-full blur-3xl" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
            {/* Product visual */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative flex justify-center items-center"
            >
              <div className="absolute w-[900px] h-[900px] bg-accent/10 rounded-full blur-3xl" />
              <div className="relative z-10 w-full max-w-[1400px] aspect-[4/5] scale-110 lg:scale-125 origin-center">
                <TiltImage src={productHero} alt="Shampoo Piocepse - Frasco com extrato de Neem" />
              </div>
            </motion.div>


            {/* Content */}
            <div className="flex flex-col">
              <header className="mb-10">
                <h2 className="font-serif text-4xl md:text-5xl text-foreground leading-tight">
                  Benefícios <span className="italic text-accent font-normal">exclusivos</span> <br className="hidden md:block" /> para você
                </h2>
              </header>

              <div className="relative">
                <div className="absolute left-[7px] top-2 bottom-2 w-px bg-accent/30" />
                <ul className="space-y-7 relative">
                  {benefits.map((b, i) => (
                    <motion.li
                      key={i}
                      initial={{ opacity: 0, x: 20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.08 }}
                      className="flex gap-5"
                    >
                      <div className="relative z-10 flex-shrink-0">
                        <div className="w-[14px] h-[14px] rounded-full bg-accent ring-4 ring-background shadow-sm mt-1.5" />
                      </div>
                      <div className="flex flex-col">
                        <h3 className="text-foreground font-semibold text-base md:text-lg leading-snug">{b.title}</h3>
                        <p className="text-muted-foreground text-sm leading-relaxed mt-1">{b.desc}</p>
                      </div>

                    </motion.li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How it works — zigzag editorial */}
      <section className="py-16 md:py-20 bg-card">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            {/* Header */}
            <div className="text-center mb-14 md:mb-16">
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif text-foreground mb-5">Como funciona</h2>
              <div className="w-24 h-1 bg-accent mx-auto mb-5" />
              <p className="text-muted-foreground text-base md:text-lg max-w-xl mx-auto font-light">
                Simples, prático e eficaz. Siga três passos para resultados visíveis e cabelos revitalizados.
              </p>
            </div>

            {/* Zigzag Steps */}
            <div className="space-y-14 md:space-y-20">
              {[
                { num: "1", chip: "O Início", title: "Aplique nos cabelos molhados", desc: "Molhe os cabelos e aplique o Shampoo Piocepse massageando suavemente. Garanta que o produto cubra toda a extensão dos fios e couro cabeludo para uma limpeza profunda.", reverse: false },
                { num: "2", chip: "Ação", title: "Deixe agir por 30 minutos", desc: "Aguarde 30 minutos para que a fórmula exclusiva penetre profundamente. Este tempo é essencial para que os ativos naturais realizem o tratamento completo de forma eficaz.", reverse: true },
                { num: "3", chip: "Finalização", title: "Enxágue completamente", desc: "Enxágue bem com água morna e repita o processo se necessário. Sinta o frescor imediato e utilize regularmente para manter resultados impecáveis e duradouros.", reverse: false },
              ].map((s, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                  className={`flex flex-col ${s.reverse ? "md:flex-row-reverse" : "md:flex-row"} items-center gap-8 md:gap-14 lg:gap-20 group`}
                >
                  {/* Visual — only the round number */}
                  <div className="w-full md:w-1/2 flex justify-center">
                    <div className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-background flex items-center justify-center shadow-xl border border-border transition-transform duration-500 group-hover:-translate-y-2">
                      <span className="text-accent font-serif text-2xl md:text-3xl font-bold">{s.num}</span>
                    </div>
                  </div>

                  {/* Content */}
                  <div className={`w-full md:w-1/2 ${s.reverse ? "md:text-right" : ""}`}>
                    <div className="inline-block px-4 py-1 rounded-full bg-accent/10 text-accent font-semibold text-xs tracking-widest uppercase mb-5">
                      {s.chip}
                    </div>
                    <h3 className="text-2xl md:text-3xl lg:text-4xl font-serif text-foreground mb-4 leading-tight">
                      {s.title}
                    </h3>
                    <p className="text-muted-foreground text-base md:text-lg leading-relaxed font-light">
                      {s.desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>



      {/* Safety — mirrors "Como funciona" layout */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-5xl font-serif text-foreground mb-4">Segurança e <span className="italic text-accent font-normal">eficácia</span></h2>
            <p className="text-muted-foreground max-w-xl mx-auto text-lg">Nosso compromisso é oferecer um produto seguro e eficaz para toda a família.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {[
              { num: "01", title: "Fórmula segura", desc: "Adequada para crianças e adultos, sem agredir o couro cabeludo." },
              { num: "02", title: "Ingredientes naturais", desc: "Extrato de Neem de alta qualidade, livre de parabenos agressivos." },
              { num: "03", title: "Aprovado pelos consumidores", desc: "Testado e validado por milhares de famílias brasileiras." },
            ].map((s, i) => (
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
