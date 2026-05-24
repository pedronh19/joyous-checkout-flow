import { useEffect, useRef, useState } from "react";
import { RotateCw } from "lucide-react";
import front from "@/assets/bottle-front.png";
import right from "@/assets/bottle-side-right.png";
import back from "@/assets/bottle-back.png";
import left from "@/assets/bottle-side-left.png";

// Order: front → right → back → left → (loop) — clockwise rotation
const frames = [
  { src: front, alt: "Shampoo Piocepse - vista frontal" },
  { src: right, alt: "Shampoo Piocepse - lateral direita" },
  { src: back, alt: "Shampoo Piocepse - vista traseira" },
  { src: left, alt: "Shampoo Piocepse - lateral esquerda" },
];

interface Bottle360Props {
  className?: string;
}

const DRAG_THRESHOLD = 60; // px per frame change

const Bottle360 = ({ className = "" }: Bottle360Props) => {
  const [index, setIndex] = useState(0);
  const [hasInteracted, setHasInteracted] = useState(false);
  const dragRef = useRef<{ startX: number; baseIndex: number } | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  // Auto-rotate hint until first interaction
  useEffect(() => {
    if (hasInteracted) return;
    const id = setInterval(() => {
      setIndex((i) => (i + 1) % frames.length);
    }, 1800);
    return () => clearInterval(id);
  }, [hasInteracted]);

  const onPointerDown = (e: React.PointerEvent) => {
    setHasInteracted(true);
    dragRef.current = { startX: e.clientX, baseIndex: index };
    (e.target as Element).setPointerCapture?.(e.pointerId);
  };

  const onPointerMove = (e: React.PointerEvent) => {
    if (!dragRef.current) return;
    const dx = e.clientX - dragRef.current.startX;
    const steps = Math.round(dx / DRAG_THRESHOLD);
    const next = ((dragRef.current.baseIndex + steps) % frames.length + frames.length) % frames.length;
    if (next !== index) setIndex(next);
  };

  const onPointerUp = () => {
    dragRef.current = null;
  };

  return (
    <div
      ref={containerRef}
      className={`relative w-full h-full select-none touch-none cursor-grab active:cursor-grabbing ${className}`}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
      role="img"
      aria-label="Visualização 360° do Shampoo Piocepse — arraste para girar"
    >
      {/* Soft floor shadow */}
      <div
        className="absolute left-1/2 bottom-[6%] -translate-x-1/2 w-[55%] h-6 rounded-[50%] blur-xl pointer-events-none"
        style={{ background: "radial-gradient(ellipse at center, hsl(var(--primary) / 0.35), transparent 70%)" }}
      />

      {/* Preload all frames; toggle opacity for instant frame swap */}
      <div className="relative w-full h-full flex items-center justify-center">
        {frames.map((f, i) => (
          <img
            key={i}
            src={f.src}
            alt={f.alt}
            draggable={false}
            className="absolute inset-0 m-auto max-h-full max-w-full object-contain transition-opacity duration-150"
            style={{ opacity: i === index ? 1 : 0 }}
          />
        ))}
      </div>

      {/* Drag hint */}
      <div
        className={`absolute bottom-2 left-1/2 -translate-x-1/2 flex items-center gap-2 px-3 py-1.5 rounded-full bg-background/80 backdrop-blur-sm border border-border text-xs text-muted-foreground pointer-events-none transition-opacity duration-500 ${
          hasInteracted ? "opacity-0" : "opacity-100"
        }`}
      >
        <RotateCw className="w-3.5 h-3.5 text-accent" />
        Arraste para girar 360°
      </div>

      {/* Frame indicators */}
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex gap-1.5 pointer-events-none">
        {frames.map((_, i) => (
          <span
            key={i}
            className={`h-1 rounded-full transition-all duration-300 ${
              i === index ? "w-5 bg-accent" : "w-1.5 bg-muted-foreground/30"
            }`}
          />
        ))}
      </div>
    </div>
  );
};

export default Bottle360;
