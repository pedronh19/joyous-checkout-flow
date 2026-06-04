import { Link } from "react-router-dom";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useRef, MouseEvent } from "react";

const TiltImage = ({ src, alt }: { src: string; alt: string }) => {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 150, damping: 20 });
  const sy = useSpring(y, { stiffness: 150, damping: 20 });

  // Stronger tilt for a sculpted, dimensional feel
  const rotateX = useTransform(sy, [-0.5, 0.5], ["18deg", "-18deg"]);
  const rotateY = useTransform(sx, [-0.5, 0.5], ["-22deg", "22deg"]);
  const translateX = useTransform(sx, [-0.5, 0.5], ["-10px", "10px"]);
  const translateY = useTransform(sy, [-0.5, 0.5], ["-10px", "10px"]);

  // Shadow shifts opposite to the tilt → grounded 3D object
  const shadowX = useTransform(sx, [-0.5, 0.5], ["40px", "-40px"]);
  const shadowY = useTransform(sy, [-0.5, 0.5], ["40px", "-40px"]);
  const shadowScale = useTransform(sy, [-0.5, 0.5], [0.85, 1.05]);
  const shadowOpacity = useTransform(sy, [-0.5, 0.5], [0.25, 0.55]);

  // Specular highlight that tracks the cursor
  const lightX = useTransform(sx, [-0.5, 0.5], ["20%", "80%"]);
  const lightY = useTransform(sy, [-0.5, 0.5], ["20%", "80%"]);

  const handleMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  };
  const handleLeave = () => { x.set(0); y.set(0); };

  return (
    <div className="relative w-full h-full" style={{ perspective: 1400 }}>
      {/* Enlarged invisible hit area */}
      <div
        ref={ref}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        className="absolute -inset-y-64 -inset-x-72 z-0"
      />

      {/* Dynamic floor shadow — gives the object weight */}
      <motion.div
        aria-hidden
        className="absolute left-1/2 bottom-[4%] -translate-x-1/2 w-[60%] h-10 rounded-[50%] blur-2xl pointer-events-none z-0"
        style={{
          x: shadowX,
          y: shadowY,
          scale: shadowScale,
          opacity: shadowOpacity,
          background: "radial-gradient(ellipse at center, hsl(var(--primary) / 0.9), transparent 70%)",
        }}
      />

      {/* The product with 3D transform + specular sheen */}
      <motion.div
        style={{ rotateX, rotateY, x: translateX, y: translateY, transformStyle: "preserve-3d" }}
        className="relative z-10 w-full h-full will-change-transform pointer-events-none"
      >
        <img
          src={src}
          alt={alt}
          className="w-full h-full object-contain drop-shadow-2xl"
          style={{ filter: "drop-shadow(0 30px 40px hsl(var(--primary) / 0.35))" }}
        />
        {/* Specular highlight overlay — moves with the cursor */}
        <motion.div
          aria-hidden
          className="absolute inset-0 pointer-events-none mix-blend-overlay"
          style={{
            background: useTransform(
              [lightX, lightY] as never,
              ([lx, ly]: [string, string]) =>
                `radial-gradient(circle at ${lx} ${ly}, hsl(0 0% 100% / 0.45), transparent 45%)`
            ),
          }}
        />
      </motion.div>
    </div>
  );
};
import { Shield, Sparkles, Leaf, Bug, Droplets, CheckCircle, Star, ArrowRight, MapPin, ShoppingCart, Check, X, MessageSquare } from "lucide-react";
import blogPreviewShampoo from "@/assets/blog-preview-shampoo.jpg";
import productHero from "@/assets/product-hero.png";
import genericShampoo from "@/assets/generic-shampoo.png";
import bottleFront from "@/assets/bottle-front.png";
import step1Img from "@/assets/step-1-hand.png";
import step2Img from "@/assets/step-2-child.png";
import step3Img from "@/assets/step-3-woman.png";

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

const Home = () => {
  return (
    <>
      {/* Hero - dark navy gradient like /vendas */}
      <section className="relative overflow-hidden py-20 md:py-28" style={{ background: "var(--gradient-hero)" }} aria-label="Apresentação Piocepse">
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
              <h1 className="text-3xl sm:text-4xl md:text-6xl font-serif leading-[1.1] text-primary-foreground mb-5 md:mb-6">
                Cabelos limpos, protegidos e{" "}
                <span className="text-gradient-gold">sem complicações</span>
              </h1>
              <p className="text-base sm:text-lg md:text-xl text-primary-foreground/70 mb-8 md:mb-10 max-w-2xl mx-auto font-light leading-relaxed">
                O Shampoo Piocepse oferece limpeza profunda auxiliando na eliminação de piolhos e lêndeas, com uma fórmula segura e eficaz à base de Extrato de Neem.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
                <Link to="/vendas" className="w-full sm:w-auto">
                  <motion.button
                    whileHover={{ scale: 1.03, y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-2xl text-base font-black shadow-2xl shadow-accent/40 transition-all uppercase tracking-wide text-foreground"
                    style={{ background: "var(--gradient-gold)" }}
                  >
                    Comprar online
                  </motion.button>
                </Link>
                <Link to="/produto" className="w-full sm:w-auto">
                  <motion.button
                    whileHover={{ scale: 1.03, y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-2xl text-base font-bold text-primary-foreground border border-primary-foreground/20 hover:bg-primary-foreground/10 transition-all"
                  >
                    Saiba mais <ArrowRight className="w-4 h-4" />
                  </motion.button>
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>


      {/* Benefits — radial layout with shampoo at center */}
      <section className="pt-4 pb-10 md:pt-6 md:pb-14 bg-background relative overflow-hidden">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-72 h-72 bg-accent/5 rounded-full blur-3xl" />
        <div className="container mx-auto px-4 relative z-10">
          {/* Section Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-6 md:mb-8"
          >
            <h2 className="font-serif text-4xl md:text-5xl text-foreground leading-tight">
              Benefícios <span className="italic text-accent font-normal">exclusivos</span> para você
            </h2>
            <div className="h-1 w-20 bg-accent/30 mx-auto rounded-full mt-4" />
          </motion.div>

          {/* Radial Layout */}
          <div className="relative flex flex-col lg:flex-row items-center justify-center gap-12 lg:gap-0 max-w-6xl mx-auto">
            {/* Left Side — 3 benefits */}
            <div className="relative flex-1 flex flex-col gap-12 lg:gap-0 lg:block lg:h-[620px] z-20 w-full lg:text-right lg:pr-4 order-2 lg:order-1">
              {benefits.slice(0, 3).map((b, i) => {
                const tops = ["lg:top-[40px]", "lg:top-[280px]", "lg:top-[540px]"];
                return (
                  <motion.div
                    key={b.title}
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1, duration: 0.5 }}
                    className={`relative lg:absolute lg:right-4 lg:left-0 group ${tops[i]} ${i === 1 ? "lg:translate-x-8" : ""}`}
                  >
                    <h3 className="font-serif text-xl md:text-2xl font-bold text-foreground mb-2 transition-colors duration-300 group-hover:text-accent">{b.title}</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed max-w-xs lg:ml-auto">{b.desc}</p>
                  </motion.div>
                );
              })}
            </div>


            {/* Center — shampoo with SVG connectors */}
            <div className="relative flex-shrink-0 w-[400px] h-[620px] flex items-center justify-center order-1 lg:order-2">
              {/* Subtle connector lines from shampoo center to each title */}
              <svg
                className="absolute inset-0 w-full h-full pointer-events-none hidden lg:block z-0"
                viewBox="0 0 400 620"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <g stroke="hsl(var(--accent))" strokeWidth="0.8" opacity="0.25" fill="none" strokeLinecap="round">
                  <path d="M 200 310 Q 70 250, 0 70" />
                  <path d="M 200 310 Q 75 310, 0 310" />
                  <path d="M 200 310 Q 70 370, 0 550" />
                  <path d="M 200 310 Q 330 270, 400 180" />
                  <path d="M 200 310 Q 330 370, 400 440" />
                </g>



              </svg>


              {/* Soft glow */}
              <div className="absolute inset-0 bg-accent/5 blur-3xl rounded-full scale-150" />

              {/* Shampoo — tilt follows mouse */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7 }}
                className="relative z-10 w-full h-full"
              >
                <TiltImage src={bottleFront} alt="Shampoo Piocepse - Frasco com extrato de Neem" />
              </motion.div>
            </div>

            {/* Right Side — 2 benefits */}
            <div className="relative flex-1 flex flex-col gap-16 lg:gap-0 lg:block lg:h-[620px] z-20 w-full lg:pl-4 order-3">
              {benefits.slice(3).map((b, i) => {
                const tops = ["lg:top-[150px]", "lg:top-[440px]"];
                return (
                  <motion.div
                    key={b.title}
                    initial={{ opacity: 0, x: 30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1, duration: 0.5 }}
                    className={`relative lg:absolute lg:left-4 lg:right-0 group ${tops[i]} ${i === 0 ? "lg:-translate-x-8" : ""}`}
                  >
                    <h3 className="font-serif text-xl md:text-2xl font-bold text-foreground mb-2 transition-colors duration-300 group-hover:text-accent">{b.title}</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed max-w-xs">{b.desc}</p>
                  </motion.div>
                );
              })}
            </div>

          </div>
        </div>
      </section>


      {/* How it works — editorial layered canvas */}
      <section className="py-16 md:py-20 bg-card" aria-label="Como funciona o Piocepse">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-5xl mx-auto">
            {/* Header */}
            <div className="text-center mb-10 md:mb-14">
              <h2 className="text-3xl md:text-5xl font-serif text-foreground tracking-tight mb-4">
                Como <span className="italic text-accent font-normal">funciona</span>?
              </h2>
              <div className="h-1 w-20 bg-accent/30 mx-auto rounded-full" />
            </div>

            {/* Steps — 3 cards: text on top, image on bottom */}
            <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8 md:gap-8">
              {[
                { num: "01", title: "Aplique nos cabelos molhados", desc: "Distribua o shampoo uniformemente massageando suavemente o couro cabeludo para que a fórmula natural de Neem atue desde a raiz.", img: step1Img },
                { num: "02", title: "Deixe agir por 30 minutos", desc: "Aguarde o tempo necessário para que os ativos penetrem profundamente, garantindo a eliminação total e o brilho dos fios.", img: step2Img },
                { num: "03", title: "Enxágue completamente", desc: "Remova todo o produto com água abundante. Sinta seus cabelos leves, protegidos e completamente revitalizados.", img: step3Img },
              ].map((s, i) => (
                <motion.div
                  key={s.num}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: i * 0.1 }}
                  className="group relative flex flex-col rounded-2xl bg-background border border-border/60 hover:shadow-[0_20px_60px_-20px_hsl(var(--primary)/0.2)] hover:border-accent/40 transition-all duration-500"
                >
                  {/* Floating gold step badge */}
                  <span className="absolute top-0 left-6 -translate-y-1/2 z-10 bg-accent text-accent-foreground px-3 py-1 rounded-full shadow-lg text-[10px] font-bold tracking-[0.2em] uppercase font-sans">
                    Passo {s.num}
                  </span>

                  {/* Text — top */}
                  <div className="px-5 md:px-6 pt-7 md:pt-8 pb-2">
                    <h3 className="font-serif text-lg md:text-xl text-foreground mb-2 leading-tight">
                      {s.title}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed text-sm">
                      {s.desc}
                    </p>
                  </div>

                  {/* Image — bleeds to card edges */}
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



      {/* Testimonials preview */}
      <section className="py-16 md:py-20 bg-card" aria-label="Depoimentos">
        <div className="container mx-auto px-4">
          <div className="text-center mb-10 md:mb-14">
            <h2 className="text-3xl md:text-5xl font-serif text-foreground mb-4">O que dizem nossos <span className="italic text-accent font-normal">clientes</span></h2>
            <div className="h-1 w-20 bg-accent/30 mx-auto rounded-full" />
          </div>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {testimonials.map((t, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-background rounded-xl border border-border p-6 hover:shadow-xl hover:border-accent/30 transition-all"
              >
                <div className="flex gap-0.5 mb-3" aria-label={`${t.rating} estrelas`}>
                  {Array.from({ length: t.rating }).map((_, j) => (
                    <Star key={j} className="w-4 h-4 text-accent fill-accent" />
                  ))}
                </div>
                <p className="text-sm text-muted-foreground mb-4 italic leading-relaxed">"{t.text}"</p>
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
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-sm font-bold text-foreground border border-border hover:border-accent/40 hover:bg-accent/5 transition-all"
              >
                Ver alguns depoimentos <ArrowRight className="w-4 h-4" />
              </motion.button>
            </Link>
          </div>
        </div>
      </section>

      {/* 6. Indicação de uso (link para blog) - Copiado de Produto.tsx */}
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

      {/* Dúvidas? Fale conosco */}
      <section className="py-12 bg-background border-t border-border/40">
        <div className="container mx-auto px-4">
          <div className="flex flex-col items-center text-center">
            <h3 className="text-2xl md:text-3xl font-serif text-foreground mb-6">Dúvidas? <span className="italic text-accent font-normal">Fale conosco.</span></h3>
            <Link to="/contato">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="inline-flex items-center justify-center gap-3 px-8 py-4 rounded-2xl text-base font-bold text-foreground border border-accent/30 hover:bg-accent/5 transition-all"
              >
                <MessageSquare className="w-5 h-5 text-accent" /> Entre em contato
              </motion.button>
            </Link>
          </div>
        </div>
      </section>

      {/* Final CTA - Pronto para resolver seu problema? (mesmo da página de produto) */}
      <section className="py-20 md:py-24 relative overflow-hidden" style={{ background: "var(--gradient-hero)" }} aria-label="Comprar Piocepse">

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
