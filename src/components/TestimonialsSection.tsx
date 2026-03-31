import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Carla M.",
    city: "São Paulo, SP",
    text: "Meu cabelo nunca ficou tão limpo e macio! O Piocepse é maravilhoso, uso todos os dias.",
    rating: 5,
  },
  {
    name: "Roberto S.",
    city: "Rio de Janeiro, RJ",
    text: "Produto excelente! Acabou com a oleosidade do meu cabelo. Recomendo muito!",
    rating: 5,
  },
  {
    name: "Fernanda L.",
    city: "Belo Horizonte, MG",
    text: "A limpeza profunda é real! Meus cabelos ficam leves e cheirosos o dia todo.",
    rating: 5,
  },
];

const TestimonialsSection = () => {
  return (
    <section id="depoimentos" className="py-24 relative overflow-hidden" style={{ background: "var(--gradient-hero)" }}>
      <div className="absolute top-20 -right-40 w-80 h-80 rounded-full bg-primary/10 blur-3xl" />
      
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-accent font-bold text-sm uppercase tracking-widest">Depoimentos</span>
          <h2 className="text-3xl md:text-5xl font-serif mt-3 text-primary-foreground">
            O Que Nossos Clientes Dizem
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className="glass-card rounded-2xl p-8 relative group hover:bg-primary-foreground/[0.06] transition-colors"
            >
              <Quote className="w-10 h-10 text-primary/30 absolute top-6 right-6" />
              <div className="flex gap-1 mb-4">
                {Array.from({ length: t.rating }).map((_, j) => (
                  <Star key={j} className="w-5 h-5 fill-accent text-accent" />
                ))}
              </div>
              <p className="text-primary-foreground/80 mb-6 text-base leading-relaxed italic">
                "{t.text}"
              </p>
              <div className="border-t border-primary-foreground/10 pt-4">
                <p className="font-bold text-primary-foreground">{t.name}</p>
                <p className="text-sm text-primary-foreground/50">{t.city}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
