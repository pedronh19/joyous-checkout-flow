import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Shield, Leaf, Bug, Droplets, Sparkles, CheckCircle, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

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

const faq = [
  { q: "Para que idade é indicado?", a: "O Shampoo Piocepse é indicado para crianças a partir de 2 anos e adultos." },
  { q: "Com que frequência devo usar?", a: "Pode ser usado diariamente como shampoo de limpeza. Para tratamento de piolhos, recomenda-se uso contínuo por pelo menos 7 dias." },
  { q: "O shampoo é seguro para gestantes?", a: "Sim, a fórmula à base de Extrato de Neem é segura. No entanto, recomendamos consultar seu médico antes do uso." },
  { q: "Funciona para caspa também?", a: "Sim! Além de auxiliar na eliminação de piolhos, o shampoo combate a caspa e a seborreia de forma eficaz." },
  { q: "Onde posso comprar?", a: "Você pode adquirir o produto diretamente em nossa loja online ou em farmácias parceiras." },
];

const Produto = () => {
  return (
    <>
      {/* Hero */}
      <section className="py-20 bg-gradient-to-b from-primary/5 to-background">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
              <span className="inline-block bg-primary/10 text-primary text-sm font-semibold px-4 py-1.5 rounded-full mb-6">
                Conheça o produto
              </span>
              <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">Shampoo Piocepse</h1>
              <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
                Fórmula exclusiva com Extrato de Neem que combina limpeza profunda, tratamento contra piolhos e cuidado com o couro cabeludo em um único produto.
              </p>
              <Link to="/vendas">
                <Button size="lg" className="text-base px-8">Comprar online <ArrowRight className="w-4 h-4 ml-1" /></Button>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground text-center mb-14">Benefícios detalhados</h2>
          <div className="space-y-6 max-w-3xl mx-auto">
            {benefits.map((b, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex gap-5 bg-card rounded-xl border border-border p-6"
              >
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                  <b.icon className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-1">{b.title}</h3>
                  <p className="text-sm text-muted-foreground">{b.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Differentials */}
      <section className="py-20 bg-card">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground text-center mb-14">Diferenciais</h2>
            <div className="grid sm:grid-cols-2 gap-4">
              {differentials.map((d, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  className="flex items-center gap-3 bg-background rounded-lg border border-border p-4"
                >
                  <CheckCircle className="w-5 h-5 text-success shrink-0" />
                  <span className="text-sm text-foreground">{d}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Ingredients */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">Tecnologia e ingredientes</h2>
            <div className="bg-gradient-to-r from-primary/5 to-primary/10 rounded-2xl border border-primary/20 p-8 md:p-12">
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
                <Leaf className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-4">Extrato de Neem (Azadirachta indica)</h3>
              <p className="text-muted-foreground leading-relaxed max-w-xl mx-auto">
                O Neem é uma planta originária da Índia, utilizada há séculos por suas propriedades medicinais. Seu extrato possui ação inseticida natural, antifúngica e antibacteriana, sendo ideal para o combate de piolhos, caspa e seborreia, sem agredir o couro cabeludo ou os fios de cabelo.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Usage */}
      <section className="py-20 bg-card">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground text-center mb-14">Indicação de uso</h2>
            <div className="bg-background rounded-xl border border-border p-8">
              <ul className="space-y-4 text-muted-foreground">
                <li className="flex gap-3"><span className="text-primary font-bold">•</span> Aplique nos cabelos molhados, massageando suavemente o couro cabeludo.</li>
                <li className="flex gap-3"><span className="text-primary font-bold">•</span> Deixe agir por 2 a 3 minutos.</li>
                <li className="flex gap-3"><span className="text-primary font-bold">•</span> Enxágue completamente com água abundante.</li>
                <li className="flex gap-3"><span className="text-primary font-bold">•</span> Para tratamento intensivo, repita a aplicação e use diariamente por 7 dias.</li>
                <li className="flex gap-3"><span className="text-primary font-bold">•</span> Para manutenção, use 2 a 3 vezes por semana.</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground text-center mb-14">Perguntas frequentes</h2>
            <Accordion type="single" collapsible className="space-y-3">
              {faq.map((item, i) => (
                <AccordionItem key={i} value={`faq-${i}`} className="border border-border rounded-lg px-5 bg-card">
                  <AccordionTrigger className="text-foreground font-medium text-left">{item.q}</AccordionTrigger>
                  <AccordionContent className="text-muted-foreground">{item.a}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-primary">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-primary-foreground mb-6">Gostou? Experimente agora!</h2>
          <Link to="/vendas">
            <Button size="lg" className="bg-primary-foreground text-primary hover:bg-primary-foreground/90 text-base px-8">
              Comprar online <ArrowRight className="w-4 h-4 ml-1" />
            </Button>
          </Link>
        </div>
      </section>
    </>
  );
};

export default Produto;
