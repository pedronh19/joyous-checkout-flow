import { useState } from "react";
import { motion } from "framer-motion";
import { Download, Eye } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import blogCover from "@/assets/blog-cover.png";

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
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const active = openIndex !== null ? articles[openIndex] : null;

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
                <button
                  type="button"
                  onClick={() => setOpenIndex(i)}
                  className="relative h-44 w-full overflow-hidden focus:outline-none focus:ring-2 focus:ring-primary"
                  aria-label={`Ler ${a.title}`}
                >
                  <img
                    src={blogCover}
                    alt={a.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute top-3 left-3 text-xs font-semibold text-primary bg-background/90 backdrop-blur px-3 py-1 rounded-full">
                    {a.category}
                  </span>
                </button>
                <div className="p-6 flex flex-col flex-1">
                  <button
                    type="button"
                    onClick={() => setOpenIndex(i)}
                    className="text-left font-semibold text-foreground mb-2 group-hover:text-primary transition-colors"
                  >
                    {a.title}
                  </button>
                  <p className="text-sm text-muted-foreground mb-4 flex-1">{a.summary}</p>
                  <div className="flex items-center gap-4">
                    <button
                      type="button"
                      onClick={() => setOpenIndex(i)}
                      className="text-sm font-medium text-primary inline-flex items-center gap-1.5 hover:underline"
                    >
                      <Eye className="w-3.5 h-3.5" /> Ler online
                    </button>
                    <a
                      href={a.file}
                      download
                      className="text-sm font-medium text-muted-foreground inline-flex items-center gap-1.5 hover:text-primary hover:underline"
                    >
                      <Download className="w-3.5 h-3.5" /> Baixar PDF
                    </a>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <Dialog open={openIndex !== null} onOpenChange={(o) => !o && setOpenIndex(null)}>
        <DialogContent className="max-w-5xl w-[95vw] h-[90vh] p-0 flex flex-col">
          <DialogHeader className="px-6 pt-6 pb-3 border-b">
            <DialogTitle className="pr-8">{active?.title}</DialogTitle>
          </DialogHeader>
          <div className="flex-1 overflow-hidden bg-muted">
            {active && (
              <iframe
                src={`${active.file}#view=FitH`}
                title={active.title}
                className="w-full h-full"
              />
            )}
          </div>
          <div className="px-6 py-3 border-t flex justify-end">
            {active && (
              <a
                href={active.file}
                download
                className="text-sm font-medium text-primary inline-flex items-center gap-1.5 hover:underline"
              >
                <Download className="w-3.5 h-3.5" /> Baixar PDF
              </a>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default Blog;
