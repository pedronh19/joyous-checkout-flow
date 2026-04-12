import { motion } from "framer-motion";
import { Star } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

const testimonials = [
  { name: "Ana Paula", text: "Minha filha estava com piolhos há semanas. Depois do Piocepse, resolveu rapidinho! Super recomendo para todas as mães.", rating: 5 },
  { name: "Carla Mendes", text: "Excelente shampoo! Além de eliminar os piolhos, deixou o cabelo super macio e com um cheiro delicioso.", rating: 5 },
  { name: "Juliana Costa", text: "Recomendo para todas as mães. Prático, eficaz e com cheiro agradável. Virou o shampoo oficial aqui de casa.", rating: 5 },
  { name: "Marcos Oliveira", text: "Comprei para meu filho e o resultado foi incrível. Em poucos dias os piolhos sumiram completamente.", rating: 5 },
  { name: "Fernanda Lima", text: "Já testei vários produtos e nenhum foi tão eficaz quanto o Piocepse. A fórmula com Neem faz toda a diferença.", rating: 5 },
  { name: "Patricia Santos", text: "Além de tratar os piolhos, minha caspa melhorou muito! Não esperava esse bônus. Produto excelente!", rating: 5 },
  { name: "Roberto Alves", text: "Minha esposa comprou e usamos em toda a família. Cabelos limpos e protegidos. Vale cada centavo.", rating: 4 },
  { name: "Luciana Ferreira", text: "O atendimento pelo WhatsApp foi super rápido e o produto chegou antes do prazo. Muito satisfeita!", rating: 5 },
  { name: "Daniela Souza", text: "Produto natural e que realmente funciona. Fiquei impressionada com a eficácia. Já indiquei para várias amigas.", rating: 5 },
];

const DepoimentosPage = () => {
  return (
    <>
      <section className="py-20 bg-gradient-to-b from-primary/5 to-background">
        <div className="container mx-auto px-4 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">Depoimentos</h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Veja o que nossos clientes dizem sobre o Shampoo Piocepse. Experiências reais de quem já usou e aprovou.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {testimonials.map((t, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
                className="bg-card rounded-xl border border-border p-6 hover:shadow-lg transition-shadow"
              >
                <div className="flex gap-0.5 mb-3">
                  {Array.from({ length: 5 }).map((_, j) => (
                    <Star
                      key={j}
                      className={`w-4 h-4 ${j < t.rating ? "text-accent fill-accent" : "text-muted"}`}
                    />
                  ))}
                </div>
                <p className="text-sm text-muted-foreground mb-4 italic leading-relaxed">"{t.text}"</p>
                <p className="text-sm font-semibold text-foreground">{t.name}</p>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-16">
            <Link to="/vendas">
              <Button size="lg" className="text-base px-8">Comprar online</Button>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};

export default DepoimentosPage;
