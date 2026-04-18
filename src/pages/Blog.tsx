import { motion } from "framer-motion";
import { Calendar, ArrowRight } from "lucide-react";

const articles = [
  {
    title: "Como identificar piolhos e lêndeas no cabelo",
    summary: "Aprenda a reconhecer os sinais de infestação por piolhos e saiba como agir rapidamente para resolver o problema.",
    date: "10 Abr 2026",
    category: "Prevenção",
  },
  {
    title: "Extrato de Neem: o poder da natureza contra piolhos",
    summary: "Descubra como o Neem tem sido utilizado há séculos como inseticida natural e por que ele é tão eficaz no combate a piolhos.",
    date: "05 Abr 2026",
    category: "Ingredientes",
  },
  {
    title: "5 mitos sobre piolhos que você precisa parar de acreditar",
    summary: "Separamos os fatos da ficção quando o assunto é piolho. Confira as verdades por trás dos mitos mais comuns.",
    date: "28 Mar 2026",
    category: "Educação",
  },
  {
    title: "Cuidados capilares para crianças em idade escolar",
    summary: "Dicas práticas para manter os cabelos das crianças limpos, saudáveis e protegidos durante o período escolar.",
    date: "20 Mar 2026",
    category: "Cuidados",
  },
  {
    title: "Caspa vs. Lêndeas: como diferenciar",
    summary: "Muitas pessoas confundem caspa com lêndeas. Aprenda a distinguir cada uma e escolher o tratamento correto.",
    date: "12 Mar 2026",
    category: "Saúde",
  },
  {
    title: "Por que o shampoo comum não elimina piolhos",
    summary: "Entenda por que shampoos convencionais são ineficazes contra piolhos e lêndeas e qual é a alternativa ideal.",
    date: "05 Mar 2026",
    category: "Tratamento",
  },
];

const Blog = () => {
  return (
    <>
      <section className="relative overflow-hidden py-24" style={{ background: "var(--gradient-hero)" }}>
        <div className="absolute inset-0 overflow-hidden">
          <motion.div
            animate={{ scale: [1, 1.2, 1], opacity: [0.15, 0.25, 0.15] }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-0 -left-32 w-[400px] h-[400px] rounded-full bg-primary/20 blur-3xl"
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
              <h1 className="text-4xl md:text-6xl font-serif text-primary-foreground mb-4">
                <span className="text-gradient-gold">Blog</span>
              </h1>
              <p className="text-lg text-primary-foreground/60 font-light">
                Artigos informativos sobre piolhos, cuidados capilares e prevenção.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {articles.map((a, i) => (
              <motion.article
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="bg-card rounded-xl border border-border overflow-hidden hover:shadow-lg transition-shadow group"
              >
                <div className="h-40 bg-gradient-to-br from-primary/10 to-primary/5 flex items-center justify-center">
                  <span className="text-xs font-semibold text-primary bg-primary/10 px-3 py-1 rounded-full">
                    {a.category}
                  </span>
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-2 text-muted-foreground text-xs mb-3">
                    <Calendar className="w-3.5 h-3.5" /> {a.date}
                  </div>
                  <h3 className="font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
                    {a.title}
                  </h3>
                  <p className="text-sm text-muted-foreground mb-4">{a.summary}</p>
                  <span className="text-sm font-medium text-primary inline-flex items-center gap-1 cursor-pointer">
                    Ler mais <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default Blog;
