import React from "react";
import { Star } from "lucide-react";

type TestimonialCardT = {
  image: string;
  name: string;
  city: string;
  text: string;
  rating: number;
};

const VerifyIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" className="shrink-0">
    <circle cx="12" cy="12" r="10" fill="hsl(var(--primary))" />
    <path d="M8 12l3 3 5-5" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const Card = ({ card }: { card: TestimonialCardT }) => (
  <div className="flex-shrink-0 w-[340px] rounded-2xl border border-border bg-card p-6 mx-3 hover:border-primary/30 hover:shadow-xl transition-all duration-300">
    <div className="flex items-center gap-3 mb-4">
      <img
        src={card.image}
        alt={card.name}
        className="w-11 h-11 rounded-full object-cover"
      />
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-1.5">
          <span className="font-semibold text-foreground text-sm truncate">{card.name}</span>
          <VerifyIcon />
        </div>
        <span className="text-xs text-muted-foreground">{card.city}</span>
      </div>
    </div>
    <div className="flex gap-0.5 mb-3">
      {Array.from({ length: card.rating }).map((_, j) => (
        <Star key={j} className="w-4 h-4 fill-accent text-accent" />
      ))}
    </div>
    <p className="text-muted-foreground text-sm leading-relaxed line-clamp-3">{card.text}</p>
  </div>
);

function MarqueeRow({
  data,
  reverse = false,
  speed = 30,
}: {
  data: TestimonialCardT[];
  reverse?: boolean;
  speed?: number;
}) {
  const tripled = React.useMemo(() => [...data, ...data, ...data], [data]);
  return (
    <div className="relative overflow-hidden w-full py-2">
      <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none" />
      <div
        className="flex w-max will-change-transform"
        style={{
          animation: `marqueeScroll ${speed}s linear infinite ${reverse ? "reverse" : ""}`,
        }}
      >
        {tripled.map((c, i) => (
          <Card key={`${c.name}-${i}`} card={c} />
        ))}
      </div>
    </div>
  );
}

export default MarqueeRow;
export { MarqueeRow };
export type { TestimonialCardT };
