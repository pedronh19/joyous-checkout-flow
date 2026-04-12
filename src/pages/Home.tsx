import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Shield, Sparkles, Leaf, Bug, Droplets, CheckCircle, Star, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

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
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary/5 via-background to-primary/10 py-20 md:py-32">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="inline-block bg-primary/10 text-primary text-sm font-semibold px-4 py-1.5 rounded-full mb-6">
                Shampoo com Extrato de Neem
              </span>
              <h1 className="text-4xl md:text-6xl font-bold text-foreground leading-tight mb-6">
                Cabelos limpos, protegidos e{" "}
                <span className="text-primary">sem complicações</span>
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
                O Shampoo Piocepse oferece limpeza profunda auxiliando na eliminação de piolhos e lêndeas, com uma fórmula segura e eficaz à base de Extrato de Neem.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link to="/produto">
                  <Button size="lg" variant="outline" className="text-base px-8">
                    Saiba mais <ArrowRight className="w-4 h-4 ml-1" />
                  </Button>
                </Link>
                <Link to="/vendas">
                  <Button size="lg" className="text-base px-8 bg-primary text-primary-foreground hover:bg-primary/90">
                    Comprar online
                  </Button>
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Benefícios principais</h2>
            <p className="text-muted-foreground max-w-xl mx-auto">Uma fórmula completa para cuidar dos seus cabelos com segurança e eficácia.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {benefits.map((b, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-card rounded-xl border border-border p-6 hover:shadow-lg transition-shadow"
              >
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <b.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-semibold text-foreground mb-2">{b.title}</h3>
                <p className="text-sm text-muted-foreground">{b.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-20 bg-card">
        <div className="container mx-auto px-4">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Como funciona</h2>
            <p className="text-muted-foreground max-w-xl mx-auto">Simples, prático e eficaz. Siga três passos para resultados visíveis.</p>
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
                <span className="text-5xl font-bold text-primary/20 block mb-3">{s.num}</span>
                <h3 className="font-semibold text-foreground mb-2 text-lg">{s.title}</h3>
                <p className="text-sm text-muted-foreground">{s.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Safety */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto bg-gradient-to-r from-primary/5 to-primary/10 rounded-2xl p-8 md:p-12 border border-primary/20">
            <div className="text-center mb-8">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Segurança e eficácia</h2>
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
      <section className="py-20 bg-card">
        <div className="container mx-auto px-4">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">O que dizem nossos clientes</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {testimonials.map((t, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-background rounded-xl border border-border p-6"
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
              <Button variant="outline">
                Ver todos os depoimentos <ArrowRight className="w-4 h-4 ml-1" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 bg-primary">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-primary-foreground mb-4">
            Pronto para resolver o problema?
          </h2>
          <p className="text-primary-foreground/80 mb-8 max-w-lg mx-auto">
            Adquira o Shampoo Piocepse e tenha cabelos limpos, saudáveis e protegidos.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/vendas">
              <Button size="lg" className="bg-primary-foreground text-primary hover:bg-primary-foreground/90 text-base px-8">
                Comprar online
              </Button>
            </Link>
            <Link to="/contato">
              <Button size="lg" variant="outline" className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 text-base px-8">
                Fale conosco
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};

export default Home;
