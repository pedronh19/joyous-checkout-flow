import { motion } from "framer-motion";
import { MarqueeRow, type TestimonialCardT } from "@/components/ui/testimonial-marquee";

const row1: TestimonialCardT[] = [
  {
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200",
    name: "Carla M.",
    city: "São Paulo, SP",
    text: "Meu cabelo nunca ficou tão limpo e macio! O Piocepse é maravilhoso, uso todos os dias e já virou indispensável na minha rotina.",
    rating: 5,
  },
  {
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200",
    name: "Roberto S.",
    city: "Rio de Janeiro, RJ",
    text: "Produto excelente! Acabou com a oleosidade do meu cabelo de forma surpreendente. Recomendo muito para todos!",
    rating: 5,
  },
  {
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=200",
    name: "Fernanda L.",
    city: "Belo Horizonte, MG",
    text: "A limpeza profunda é real! Meus cabelos ficam leves e cheirosos o dia todo. Já estou no meu terceiro frasco.",
    rating: 5,
  },
  {
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=200",
    name: "Lucas P.",
    city: "Curitiba, PR",
    text: "Eu era cético, mas depois de usar o Piocepse percebi a diferença logo na primeira lavagem. Cabelo mais solto e brilhante.",
    rating: 5,
  },
];

const row2: TestimonialCardT[] = [
  {
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200",
    name: "Ana Clara R.",
    city: "Salvador, BA",
    text: "Finalmente um shampoo que cuida de verdade! Meus cachos estão mais definidos e com muito mais brilho.",
    rating: 5,
  },
  {
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=200",
    name: "Marcos T.",
    city: "Porto Alegre, RS",
    text: "Uso há 3 meses e a diferença é visível. Cabelo mais forte, sem caspa e com um cheiro incrível.",
    rating: 5,
  },
  {
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=200",
    name: "Juliana K.",
    city: "Florianópolis, SC",
    text: "Recomendo para todas as minhas amigas! O melhor shampoo que já usei, resultado desde a primeira aplicação.",
    rating: 5,
  },
  {
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=200",
    name: "Pedro H.",
    city: "Brasília, DF",
    text: "Minha esposa comprou e agora eu também uso. Cabelo limpo por muito mais tempo, sem pesar nos fios.",
    rating: 5,
  },
];

const TestimonialsSection = () => {
  return (
    <section id="depoimentos" className="pt-24 pb-28 bg-background relative overflow-visible">
      <style>{`
        @keyframes marqueeScroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-33.333%); }
        }
      `}</style>

      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />

      <div className="container mx-auto px-4 mb-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <span className="text-primary font-bold text-sm uppercase tracking-widest">Depoimentos</span>
          <h2 className="text-3xl md:text-5xl font-serif mt-3 text-foreground">
            Quem Provou, <span className="text-gradient-gold">Aprovou</span>
          </h2>
          <p className="text-muted-foreground mt-4 text-lg">
            Veja o que nossos clientes estão dizendo
          </p>
        </motion.div>
      </div>

      <div className="space-y-4">
        <MarqueeRow data={row1} speed={35} />
        <MarqueeRow data={row2} speed={35} reverse />
      </div>
      {/* Wave bottom - white on top, blue below */}
      <div className="absolute -bottom-12 md:-bottom-20 left-0 w-full overflow-hidden leading-none z-10">
        <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="w-full h-12 md:h-20">
          <path
            d="M0,0V46.29c47.79,22.2,103.59,32.17,158,28,70.36-5.37,136.33-33.31,206.8-37.5C438.64,32.43,512.34,53.67,583,72.05c69.27,18,138.3,24.88,209.4,13.08,36.15-6,69.85-17.84,104.45-29.34C989.49,25,1113-14.29,1200,52.47V0Z"
            fill="hsl(var(--background))"
          />
        </svg>
      </div>
    </section>
  );
};

export default TestimonialsSection;
