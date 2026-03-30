import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Maria S.",
    city: "São Paulo, SP",
    text: "Produto incrível! Superou todas as minhas expectativas. Recomendo demais!",
    rating: 5,
  },
  {
    name: "João P.",
    city: "Rio de Janeiro, RJ",
    text: "Entrega rápida e produto de altíssima qualidade. Já comprei para dar de presente também.",
    rating: 5,
  },
  {
    name: "Ana L.",
    city: "Belo Horizonte, MG",
    text: "Melhor compra que fiz esse ano. O atendimento também foi excelente!",
    rating: 5,
  },
];

const TestimonialsSection = () => {
  return (
    <section className="py-16">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-serif text-center mb-12 text-foreground">
          O Que Nossos Clientes Dizem
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t) => (
            <div
              key={t.name}
              className="bg-card rounded-xl p-6 border border-border shadow-sm"
            >
              <div className="flex gap-1 mb-3">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <Star
                    key={i}
                    className="w-4 h-4 fill-warning text-warning"
                  />
                ))}
              </div>
              <p className="text-foreground mb-4 italic">"{t.text}"</p>
              <div>
                <p className="font-semibold text-foreground">{t.name}</p>
                <p className="text-sm text-muted-foreground">{t.city}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
