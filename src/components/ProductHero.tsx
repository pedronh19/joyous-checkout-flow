import productImage from "@/assets/product-hero.jpg";
import { ShieldCheck, Truck, CreditCard } from "lucide-react";

const ProductHero = () => {
  return (
    <section className="py-12 md:py-20">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-10 items-center">
          {/* Product Image */}
          <div className="relative">
            <div className="rounded-2xl overflow-hidden shadow-2xl bg-card">
              <img
                src={productImage}
                alt="Produto em destaque"
                width={800}
                height={800}
                className="w-full h-auto object-cover"
              />
            </div>
            <div className="absolute -bottom-4 -right-4 bg-accent text-accent-foreground px-4 py-2 rounded-lg font-bold text-sm shadow-lg">
              🔥 Oferta Limitada
            </div>
          </div>

          {/* Product Info */}
          <div className="space-y-6">
            <div>
              <span className="text-accent font-semibold text-sm uppercase tracking-wider">
                Lançamento Exclusivo
              </span>
              <h1 className="text-4xl md:text-5xl font-serif mt-2 leading-tight text-foreground">
                Nome do Seu Produto Incrível
              </h1>
            </div>

            <p className="text-muted-foreground text-lg leading-relaxed">
              Descrição breve e impactante do seu produto. Destaque os principais
              benefícios e o que torna ele especial para o seu cliente.
            </p>

            <div className="flex items-baseline gap-3">
              <span className="text-muted-foreground line-through text-lg">
                R$ 297,00
              </span>
              <span className="text-4xl font-bold text-primary">R$ 197,00</span>
              <span className="bg-primary/10 text-primary text-sm font-semibold px-3 py-1 rounded-full">
                -34% OFF
              </span>
            </div>

            <div className="text-sm text-muted-foreground">
              ou 12x de <strong className="text-foreground">R$ 19,08</strong> sem juros
            </div>

            <a
              href="#checkout"
              className="inline-block w-full md:w-auto text-center bg-primary text-primary-foreground px-10 py-4 rounded-xl text-lg font-bold shadow-lg hover:opacity-90 transition-opacity animate-pulse-soft"
            >
              COMPRAR AGORA
            </a>

            {/* Trust badges */}
            <div className="flex flex-wrap gap-6 pt-4 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-success" />
                Compra Segura
              </div>
              <div className="flex items-center gap-2">
                <Truck className="w-5 h-5 text-trust" />
                Frete Calculado
              </div>
              <div className="flex items-center gap-2">
                <CreditCard className="w-5 h-5 text-accent" />
                Até 12x sem juros
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductHero;
