import gallery1 from "@/assets/product-gallery-new-1.png";
import gallery2 from "@/assets/product-gallery-new-2.png";
import gallery3 from "@/assets/product-gallery-new-3.png";
import gallery4 from "@/assets/product-gallery-new-4.png";
import gallery5 from "@/assets/product-gallery-new-5.png";
import gallery6 from "@/assets/product-gallery-new-6.png";
import gallery7 from "@/assets/product-gallery-new-7.png";
import gallery8 from "@/assets/product-gallery-new-8.png";

const images = [
  { src: gallery1, alt: "Aplicação do Shampoo Piocepse com espuma durante a lavagem" },
  { src: gallery2, alt: "Frasco do Shampoo Piocepse apoiado sobre folhas de neem" },
  { src: gallery3, alt: "Frasco do Shampoo Piocepse em destaque sobre superfície clara" },
  { src: gallery4, alt: "Shampoo Piocepse sendo segurado com gotas e espuma" },
  { src: gallery5, alt: "Shampoo Piocepse em cenário natural com folhas e água" },
  { src: gallery6, alt: "Frasco do Shampoo Piocepse em fundo claro de estúdio" },
  { src: gallery7, alt: "Shampoo Piocepse inclinado com gotas de água sobre fundo neutro" },
  { src: gallery8, alt: "Shampoo Piocepse suspenso em composição minimalista" },
];

const tripled = [...images, ...images, ...images];

const ProductGallery = () => {
  return (
    <section className="relative pt-20 md:pt-28 pb-20 md:pb-28 bg-background overflow-visible">
      {/* Wave top */}
      <div className="absolute -top-12 md:-top-20 left-0 w-full overflow-hidden leading-none rotate-180 z-10">
        <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="w-full h-12 md:h-20">
          <path
            d="M0,0V46.29c47.79,22.2,103.59,32.17,158,28,70.36-5.37,136.33-33.31,206.8-37.5C438.64,32.43,512.34,53.67,583,72.05c69.27,18,138.3,24.88,209.4,13.08,36.15-6,69.85-17.84,104.45-29.34C989.49,25,1113-14.29,1200,52.47V0Z"
            fill="hsl(var(--background))"
          />
        </svg>
      </div>

      <div className="relative overflow-hidden">
        {/* Fade edges */}
        <div className="absolute left-0 top-0 bottom-0 w-16 md:w-32 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-16 md:w-32 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none" />

        <div
          className="flex w-max will-change-transform"
          style={{
            animation: "galleryScroll 30s linear infinite",
          }}
        >
          {tripled.map((img, i) => (
            <div
              key={i}
              className="flex-shrink-0 w-[280px] md:w-[400px] aspect-[4/3] rounded-2xl overflow-hidden mx-2"
            >
              <img
                src={img.src}
                alt={img.alt}
                loading="lazy"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Wave bottom */}
      <div className="absolute -bottom-12 md:-bottom-20 left-0 w-full overflow-hidden leading-none z-10">
        <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="w-full h-12 md:h-20">
          <path
            d="M0,0V46.29c47.79,22.2,103.59,32.17,158,28,70.36-5.37,136.33-33.31,206.8-37.5C438.64,32.43,512.34,53.67,583,72.05c69.27,18,138.3,24.88,209.4,13.08,36.15-6,69.85-17.84,104.45-29.34C989.49,25,1113-14.29,1200,52.47V0Z"
            fill="hsl(var(--background))"
          />
        </svg>
      </div>

      <style>{`
        @keyframes galleryScroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-33.333%); }
        }
      `}</style>
    </section>
  );
};

export default ProductGallery;
