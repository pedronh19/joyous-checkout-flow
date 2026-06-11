import { motion } from "framer-motion";
import { Download, MapPin, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

import blogCover from "@/assets/blog-cover.png";
import blogCoverPiocepse from "@/assets/blog-cover-piocepse.png";
import blogCoverVender from "@/assets/blog-cover-vender.png";

const articles = [
  {
    title: "Modo de uso do shampoo Piocepse",
    summary:
      "Passo a passo detalhado para aplicar corretamente o Shampoo Piocepse e potencializar seus resultados. Aprenda sobre os cuidados durante o tratamento.",
    cover: blogCover,
    file: "/blogs/modo-de-uso-piocepse.pdf",
  },
  {
    title: "Por que escolher Piocepse",
    summary:
      "Entenda os diferenciais do Shampoo Piocepse: fórmula com componentes naturais, ação eficaz contra piolhos, caspa e seborreia, cabelo oleoso e o cuidado completo com o couro cabeludo da sua família.",
    cover: blogCoverPiocepse,
    file: "/blogs/por-que-escolher-piocepse.pdf",
  },
  {
    title: "Quero vender Piocepse",
    summary:
      "Guia completo para farmácias, distribuidores e revendedores interessados em comercializar o Shampoo Piocepse. Conheça as condições, margens e o suporte oferecido para parceiros comerciais.",
    cover: blogCoverVender,
    file: "/blogs/quero-vender-piocepse.pdf",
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
                Materiais oficiais Piocepse. Clique para ler ou baixe em PDF.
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
                <a
                  href={a.file}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="relative h-44 w-full overflow-hidden block focus:outline-none focus:ring-2 focus:ring-primary"
                  aria-label={`Ler ${a.title}`}
                >
                  <img
                    src={a.cover}
                    alt={a.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </a>
                <div className="p-6 flex flex-col flex-1">
                  <a
                    href={a.file}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-left font-semibold text-foreground mb-2 group-hover:text-primary transition-colors"
                  >
                    {a.title}
                  </a>
                  <p className="text-sm text-muted-foreground mb-4 flex-1">{a.summary}</p>
                  <div className="flex items-center gap-4">
                    <a
                      href={a.file}
                      download
                      className="text-sm font-medium text-primary inline-flex items-center gap-1.5 hover:underline"
                    >
                      <Download className="w-3.5 h-3.5" /> Baixar PDF
                    </a>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mt-16 text-center"
          >
            <Link
              to="/farmacias"
              className="group inline-flex items-center gap-3 rounded-xl px-8 py-4 text-sm font-black text-foreground shadow-lg shadow-accent/30 hover:scale-105 transition-transform uppercase tracking-wide"
              style={{ background: "var(--gradient-gold)" }}
            >
              <MapPin className="w-4 h-4" />
              Encontre uma farmácia
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>
        </div>
      </section>
    </>
  );
};


export default Blog;
