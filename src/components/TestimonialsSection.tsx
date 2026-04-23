import { motion } from "framer-motion";
import { MarqueeRow, type TestimonialCardT } from "@/components/ui/testimonial-marquee";
import instagramLogo from "@/assets/instagram-logo.png";
import shopeeLogo from "@/assets/shopee-logo.png";
import mercadoLivreLogo from "@/assets/mercadolivre-logo.png";

const ig = instagramLogo;
const sp = shopeeLogo;
const ml = mercadoLivreLogo;

const row1: TestimonialCardT[] = [
  {
    image: ig, name: "tialusilva2017", city: "Instagram",
    text: "Simplesmente maravilhoso, super indico. Minha irmã usou na filha dela pra piolho, eu já usei pra caspa, ele é excelente, deixa o cabelo muito limpo, leve, solto, deixa tb com muito brilho. O produto é excepcional pq ele faz é uma limpeza profunda no cabelo. Muito bom mesmo.",
    rating: 5,
  },
  {
    image: ig, name: "williamrfds", city: "Instagram",
    text: "Produto sem igual super indico.",
    rating: 5,
  },
  {
    image: sp, name: "deyrybeiro", city: "Shopee",
    text: "Chegou rápido minha neta adorou o mimo a loja é 10",
    rating: 5,
  },
  {
    image: ig, name: "carolromero603", city: "Instagram",
    text: "Realmente esse produto é maravilhoso!!!",
    rating: 5,
  },
  {
    image: ig, name: "brufrota", city: "Instagram",
    text: "O melhor shampoo! Eu tô impactada até hojeeeeee , minha filha só usou uma vez e nunca mais teve a mais de 1 ano.",
    rating: 5,
  },
  {
    image: sp, name: "gabrielamartins892", city: "Shopee",
    text: "Eu super indico o piocepse. Eu já havia usado vários outros produtos e nada dava jeito, esse produto é perfeito. diz que Elimina os piolhos em 30 mnts é verdade mesmo, eu fiz o tratamento certinho como a indicação no vidro, com 6 dias de tratamento as lêndeas secaram e caíram todas nem usei pente fino, isso é impressionante. um dia após o uso do produto minha filha não coçava mais a cabeça, ele tira toda a coceira também. Parabéns aos fabricantes, agora piolho tem jeito!",
    rating: 5,
  },
  {
    image: ig, name: "anapaulagomesdeoliveira444", city: "Instagram",
    text: "Muito bom mesmo eu comprei mas não acreditei mas é verdade muito bom",
    rating: 5,
  },
  {
    image: sp, name: "gomesss33", city: "Shopee",
    text: "perfeito, ja comprei pela segunda vez",
    rating: 5,
  },
  {
    image: sp, name: "isissilva85", city: "Shopee",
    text: "o shampoo eliminou os piolhos e principalmente as lêndeas que são um terror para eliminar",
    rating: 5,
  },
  {
    image: sp, name: "jenicosta111", city: "Shopee",
    text: "Produto muito bom mesmo, já se vê diferença na primeira aplicação. Podem comprar sem medo, produto entrega o prometido.",
    rating: 5,
  },
  {
    image: sp, name: "cezartetr4", city: "Shopee",
    text: "Eliminação: O shampoo eliminou os piolhos e lendeas rapidamente. Aplicação: A aplicação é fácil como um shampoo comum.",
    rating: 5,
  },
  {
    image: sp, name: "gvx123gduj", city: "Shopee",
    text: "testei pela primeira vez e ja vi a diferença nítida, eliminou mas de 70 % continuarei c o tratamento",
    rating: 5,
  },
  {
    image: sp, name: "erica_lima1", city: "Shopee",
    text: "fiquei muito feliz por achar novamente esse produto, ele é muito bom. já usei a um tempo atrás acabou mesmo com os piolhos.",
    rating: 5,
  },
  {
    image: ig, name: "nai_felixx", city: "Instagram",
    text: "eu amo!!!",
    rating: 5,
  },
  {
    image: ig, name: "michellevaladao", city: "Instagram",
    text: "É maravilhoso",
    rating: 5,
  },
  {
    image: sp, name: "nathy2505w", city: "Shopee",
    text: "Comprem sem medo! Aqui em casa minha filha tinha uma criação de boi na cabeça,e olha que só estou no segundo dia e o resultado e ótimo",
    rating: 5,
  },
  {
    image: ig, name: "bella_senra_", city: "Instagram",
    text: "ótima experiência",
    rating: 5,
  },
  {
    image: ig, name: "drogarialagosfarma", city: "Instagram",
    text: "O melhor que tem ✅",
    rating: 5,
  },
  {
    image: ig, name: "anacarvalh000", city: "Instagram",
    text: "Melhor produto, e por um preço ótimo",
    rating: 5,
  },
  {
    image: ig, name: "rosimere.santos.790", city: "Instagram",
    text: "Maravilha de produto!! Uso e recomendo.👏👏",
    rating: 5,
  },
  {
    image: sp, name: "32ekhhu1a8", city: "Shopee",
    text: "Eu estou no terceiro dia de uso e estou percebendo uma diferença. Minha filha parou de coçar a cabeça e as lendeas secaram. Eu não sabia mais o que fazer pois usei vários e nada adiantava. Eu conseguia eliminar os piolhos grandes mas os ovinhos continuavam e se proliferava de novo. Agora não vejo mais piolhos e nem lendeas.",
    rating: 5,
  },
  {
    image: ig, name: "dramairaramalhofisio", city: "Instagram",
    text: "Produto maravilhoso 👏 os ativos são excelentes",
    rating: 5,
  },
  {
    image: ig, name: "dossantos2617", city: "Instagram",
    text: "Eu uso ele nas minhas filhas há mais de 2 anos.... Ele e maravilhoso",
    rating: 5,
  },
  {
    image: ig, name: "jheneferferreira", city: "Instagram",
    text: "É muito bom, o único que teve resultado nos meus filhos, e na primeira vez que usa já vê resultado perfeito.",
    rating: 5,
  },
  {
    image: ig, name: "nathalya.azevedoo", city: "Instagram",
    text: "Amooooooo o melhor",
    rating: 5,
  },
  {
    image: sp, name: "373wskb4_3", city: "Shopee",
    text: "Vendedor mandou rápido o produto e eu aprovo",
    rating: 5,
  },
  {
    image: ig, name: "bruna.santosluna", city: "Instagram",
    text: "Amoooo muito bom",
    rating: 5,
  },
  {
    image: ig, name: "oliveiradossantosregiane", city: "Instagram",
    text: "Muito bom",
    rating: 5,
  },
  {
    image: ig, name: "dudah02244", city: "Instagram",
    text: "Produto maravilhoso! 🙏🏾👏🏽",
    rating: 5,
  },
  {
    image: ig, name: "nanda.v.s.costa", city: "Instagram",
    text: "Excelente e não danifica os fios",
    rating: 5,
  },
];

const row2: TestimonialCardT[] = [
  {
    image: ig, name: "aneh_cf", city: "Instagram",
    text: "Uso na minha filha e é ótimo",
    rating: 5,
  },
  {
    image: ig, name: "viana_marci", city: "Instagram",
    text: "Esse produto é ótimo, usei no meu filho ele tem síndrome de down e da muita caspa, super resolveu, minha filha tmbm cm piolho eliminou tudo em 5 min. Maravilhoso. Ameiii",
    rating: 5,
  },
  {
    image: sp, name: "h2eti_099z", city: "Shopee",
    text: "Mto bom com duas aplicações não encontro mas nenhum amiguinho indesejável na kbç da minha filha",
    rating: 5,
  },
  {
    image: ig, name: "kayo_.mn", city: "Instagram",
    text: "Eu comprei um desses pra mim irmã e realmente o produto e muito bom matar todos os piolhos eu indico pra todos",
    rating: 5,
  },
  {
    image: ig, name: "floragabss", city: "Instagram",
    text: "Eu estou surpresa com esse produto, eliminou o piolho em 15 mns , nunca vi nada igual, só quero esse pata sempre.",
    rating: 5,
  },
  {
    image: sp, name: "vandacruz183", city: "Shopee",
    text: "Quando coloquei na cabeça da minha filha vi uma diminuição tou expirementado",
    rating: 5,
  },
  {
    image: ig, name: "maryvenenosa", city: "Instagram",
    text: "Comprei esse produto pra piolhos foi muito. Bom as caspas sumiram todas super indico.",
    rating: 5,
  },
  {
    image: ig, name: "gabi_atrevida", city: "Instagram",
    text: "Recomendo muito o produto pois ele e excelente já havia gastado dinheiro com a minha filha e nada resolvia porém com esse shampoo tive um retorno imediato muito bom😍",
    rating: 5,
  },
  {
    image: sp, name: "amandachaves093", city: "Shopee",
    text: "Eliminação: o shampoo é muito bom, cumpre o que promete. excelente eliminação dos piolhos.",
    rating: 5,
  },
  {
    image: sp, name: "carolinemanuelachaves", city: "Shopee",
    text: "Comprei por indicação, espero que seja bom. Entrega foi rápida e bem embalado",
    rating: 5,
  },
  {
    image: sp, name: "isissilva85", city: "Shopee",
    text: "Gente este é o melhor produto de todos para eliminação de lêndeas e piolhos. Eu já tinha perdido a conta de quantos já comprei e não eliminava e toda semana a mesma coisa. Foi aí que vi uma avaliação aqui deste shampoo e resolvi comprar.",
    rating: 5,
  },
  {
    image: sp, name: "qpczszbi10", city: "Shopee",
    text: "Gostei, ele é verde e cheiroso",
    rating: 5,
  },
  {
    image: sp, name: "isissilva85", city: "Shopee",
    text: "Nossa realmente funciona pensa em um produto bom já faz quase um mês desde o tratamento e nada de piolho as lêndeas secaram. Indico o tratamento só comprem. Ao vendedor obrigada por este produto.",
    rating: 5,
  },
  {
    image: ig, name: "ramaianamoraes", city: "Instagram",
    text: "Eu uso esse shampoo há algum tempo e é maravilhoso eu faço a lavagem no cabelo da minha fiz com ele e passa 3 a 4 meses ela sem pegar piolho nemhum😍",
    rating: 5,
  },
  {
    image: ig, name: "graziamparo", city: "Instagram",
    text: "O produto está de parabéns 👏🏻👏🏻👏🏻 comprem sem medo !!!",
    rating: 5,
  },
  {
    image: sp, name: "Joyce", city: "Shopee",
    text: "ótimo muito bom!",
    rating: 5,
  },
  {
    image: ig, name: "edilainedennys", city: "Instagram",
    text: "Gente isso é muito bommm produto incrível",
    rating: 5,
  },
  {
    image: ig, name: "anamotta1977", city: "Instagram",
    text: "Nunca vi um produto com resultado igual. Matou tudo no primeiro dia e levou mais 4 dias usando pra sair todas as lêndeas. Amei!",
    rating: 5,
  },
  {
    image: ig, name: "alanna_ramos20", city: "Instagram",
    text: "👏top dms muito bom",
    rating: 5,
  },
  {
    image: sp, name: "Benbeca", city: "Shopee",
    text: "Gostei muito, achei o produto excelente. Ótimo custo benefício",
    rating: 5,
  },
  {
    image: ig, name: "leyla.corado", city: "Instagram",
    text: "👏👏 muito bom, rápido o resultado.",
    rating: 5,
  },
  {
    image: ig, name: "junioroliveiracf", city: "Instagram",
    text: "Acabou com meu problema com caspa, produto com um ótimo resultado🔥",
    rating: 5,
  },
  {
    image: ig, name: "paulaandrade500", city: "Instagram",
    text: "Muito bom! Excelente 👏👏👏",
    rating: 5,
  },
  {
    image: ml, name: "Mercado livre", city: "Mercado Livre",
    text: "Muito bom, usei por 3 dias e está dando resultado.",
    rating: 5,
  },
  {
    image: ig, name: "elianedesouzaandrade", city: "Instagram",
    text: "Gente produto maravilhoso, foi a única coisa que resolveu o problema de piolho da minha filha . Super indico",
    rating: 5,
  },
  {
    image: ig, name: "oliveiradossantosregiane", city: "Instagram",
    text: "Muito bom",
    rating: 5,
  },
  {
    image: ig, name: "jheneferferreira", city: "Instagram",
    text: "É muito bom, o único que teve resultado nos meus filhos, e na primeira vez que usa já vê resultado perfeito.",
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
          <h2 className="text-3xl md:text-5xl font-serif mt-3 text-foreground">
            Quem Provou, <span className="text-gradient-gold">Aprovou</span>
          </h2>
          <p className="text-muted-foreground mt-4 text-lg">
            Veja o que nossos clientes estão dizendo
          </p>
        </motion.div>
      </div>

      <div className="space-y-4">
        <MarqueeRow data={row1} speed={160} />
        <MarqueeRow data={row2} speed={160} reverse />
      </div>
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
