import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Carla M.",
    city: "São Paulo, SP",
    text: "Meu cabelo nunca ficou tão limpo e macio! O Piocepse é maravilhoso, uso todos os dias e já virou indispensável na minha rotina.",
    rating: 5,
    initials: "CM",
  },
  {
    name: "Roberto S.",
    city: "Rio de Janeiro, RJ",
    text: "Produto excelente! Acabou com a oleosidade do meu cabelo de forma surpreendente. Recomendo muito para todos!",
    rating: 5,
    initials: "RS",
  },
  {
    name: "Fernanda L.",
    city: "Belo Horizonte, MG",
    text: "A limpeza profunda é real! Meus cabelos ficam leves e cheirosos o dia todo. Já estou no meu terceiro frasco.",
    rating: 5,
    initials: "FL",
  },
  {
    name: "Lucas P.",
    city: "Curitiba, PR",
    text: "Eu era cético, mas depois de usar o Piocepse percebi a diferença logo na primeira lavagem. Cabelo mais solto e brilhante.",
    rating: 5,
    initials: "LP",
  },
];

const TestimonialsSection = () => {
  return (
    <section id="depoimentos" className="py-24 bg-background relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />

      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-primary font-bold text-sm uppercase tracking-widest">Depoimentos</span>
          <h2 className="text-3xl md:text-5xl font-serif mt-3 text-foreground">
            Quem Provou, <span className="text-gradient-gold">Aprovou</span>
          </h2>
          <p className="text-muted-foreground mt-4 text-lg">
            Veja o que nossos clientes estão dizendo
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              whileHover={{ y: -8 }}
              className="bg-card rounded-2xl p-7 border border-border hover:border-primary/30 hover:shadow-xl transition-all duration-300 relative group"
            >
              <Quote className="w-8 h-8 text-primary/10 absolute top-5 right-5 group-hover:text-primary/20 transition-colors" />
              
              <div className="flex gap-0.5 mb-4">
                {Array.from({ length: t.rating }).map((_, j) => (
                  <Star key={j} className="w-4 h-4 fill-accent text-accent" />
                ))}
              </div>
              
              <p className="text-muted-foreground mb-6 text-sm leading-relaxed">
                "{t.text}"
              </p>
              
              <div className="flex items-center gap-3 border-t border-border pt-4">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-sm">
                  {t.initials}
                </div>
                <div>
                  <p className="font-bold text-foreground text-sm">{t.name}</p>
                  <p className="text-xs text-muted-foreground">{t.city}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
