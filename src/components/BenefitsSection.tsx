import { CheckCircle2, Star, Zap, Heart } from "lucide-react";

const benefits = [
  {
    icon: Zap,
    title: "Resultado Rápido",
    description: "Veja os resultados logo nas primeiras utilizações do produto.",
  },
  {
    icon: Star,
    title: "Alta Qualidade",
    description: "Feito com os melhores materiais, garantindo durabilidade.",
  },
  {
    icon: Heart,
    title: "Satisfação Garantida",
    description: "7 dias de garantia incondicional. Seu dinheiro de volta.",
  },
  {
    icon: CheckCircle2,
    title: "Aprovado por Milhares",
    description: "Mais de 5.000 clientes satisfeitos em todo o Brasil.",
  },
];

const BenefitsSection = () => {
  return (
    <section className="py-16 bg-secondary/50">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-serif text-center mb-12 text-foreground">
          Por Que Escolher Nosso Produto?
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {benefits.map((benefit) => (
            <div
              key={benefit.title}
              className="bg-card rounded-xl p-6 shadow-sm border border-border hover:shadow-md transition-shadow text-center"
            >
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <benefit.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-semibold text-lg mb-2 text-foreground font-sans">
                {benefit.title}
              </h3>
              <p className="text-muted-foreground text-sm">{benefit.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BenefitsSection;
