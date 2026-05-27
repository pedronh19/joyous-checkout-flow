import { motion } from "framer-motion";
import { Download } from "lucide-react";

const articles = [
  {
    title: "Quero vender Piocepse",
    summary:
      "Guia completo para farmácias, distribuidores e revendedores interessados em comercializar o Shampoo Piocepse. Conheça as condições, margens e o suporte oferecido para parceiros comerciais.",
    category: "Parcerias",
    file: "/blogs/quero-vender-piocepse.pdf",
  },
  {
    title: "Por que escolher Piocepse",
    summary:
      "Entenda os diferenciais do Shampoo Piocepse: fórmula com extrato de Neem, ação eficaz contra piolhos, caspa e seborreia, e o cuidado completo com o couro cabeludo da sua família.",
    category: "Diferenciais",
    file: "/blogs/por-que-escolher-piocepse.pdf",
  },
  {
    title: "Modo de uso do shampoo Piocepse",
    summary:
      "Passo a passo detalhado para aplicar corretamente o Shampoo Piocepse e potencializar seus resultados. Aprenda a frequência ideal e os cuidados durante o tratamento.",
    category: "Modo de uso",
    file: "/blogs/modo-de-uso-piocepse.pdf",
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
                Materiais oficiais Piocepse disponíveis para download em PDF.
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
                className="bg-card rounded-xl border border-border overflow-hidden hover:shadow-lg transition-shadow group flex flex-col"
              >
                <div className="h-40 bg-gradient-to-br from-primary/10 to-primary/5 flex items-center justify-center">
                  <span className="text-xs font-semibold text-primary bg-primary/10 px-3 py-1 rounded-full">
                    {a.category}
                  </span>
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <h3 className="font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
                    {a.title}
                  </h3>
                  <p className="text-sm text-muted-foreground mb-4 flex-1">{a.summary}</p>
                  <a
                    href={a.file}
                    download
                    className="text-sm font-medium text-primary inline-flex items-center gap-1.5 hover:underline"
                  >
                    <Download className="w-3.5 h-3.5" /> Baixar PDF
                  </a>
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
