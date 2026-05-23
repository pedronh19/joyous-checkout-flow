import { Heart, Mail, Phone, Instagram } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

interface FooterProps {
  onBuyClick?: () => void;
}

const Footer = ({ onBuyClick }: FooterProps) => {
  const navigate = useNavigate();
  const handleAnchor = (href: string) => {
    if (href === "#checkout" && onBuyClick) {
      onBuyClick();
      return;
    }
    const el = document.querySelector(href);
    el?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer
      className="relative overflow-hidden text-primary-foreground"
      style={{ background: "var(--gradient-hero)" }}
    >
      {/* Animated blobs to match hero sections */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{ scale: [1, 1.2, 1], opacity: [0.12, 0.22, 0.12] }}
          transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-32 -left-32 w-[500px] h-[500px] rounded-full bg-primary/20 blur-3xl"
        />
        <motion.div
          animate={{ scale: [1, 1.3, 1], opacity: [0.08, 0.18, 0.08] }}
          transition={{ duration: 11, repeat: Infinity, ease: "easeInOut", delay: 2 }}
          className="absolute -bottom-32 -right-32 w-[420px] h-[420px] rounded-full bg-accent/15 blur-3xl"
        />
      </div>
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/40 to-transparent" />

      <div className="container mx-auto max-w-7xl px-4 md:px-8 relative z-10">
        <div>
          <div className="pt-20 md:pt-24 pb-12 md:pb-16">
            {/* Wordmark dourado */}
            <div className="mb-12 md:mb-16 border-b border-primary-foreground/10 pb-10 md:pb-12">
              <button onClick={() => handleAnchor("#inicio")} className="inline-block">
                <h2 className="font-serif text-5xl md:text-7xl lg:text-8xl font-black tracking-tight text-gradient-gold uppercase leading-none">
                  Piocepse
                </h2>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-12">
              {/* Brand + tagline + socials */}
              <div className="md:col-span-5">
                <h3 className="font-serif text-2xl font-bold text-accent mb-4">Piocepse</h3>
                <p className="text-primary-foreground/70 leading-relaxed max-w-sm font-light text-sm">
                  Shampoo com Extrato de Neem para limpeza profunda, auxiliando no combate a piolhos, caspa e oleosidade.
                </p>

                <div className="flex gap-4 mt-8">
                  <a
                    href="https://www.instagram.com/piocepse/"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Instagram"
                    className="w-10 h-10 flex items-center justify-center rounded-full border border-primary-foreground/20 bg-primary-foreground/5 text-primary-foreground/80 hover:border-accent hover:text-accent transition-all"
                  >
                    <Instagram className="w-4 h-4" />
                  </a>
                  <a
                    href="https://wa.me/5524998647969"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="WhatsApp"
                    className="w-10 h-10 flex items-center justify-center rounded-full border border-primary-foreground/20 bg-primary-foreground/5 text-primary-foreground/80 hover:border-accent hover:text-accent transition-all"
                  >
                    <Phone className="w-4 h-4" />
                  </a>
                  <a
                    href="mailto:contato@piocepse.com.br"
                    aria-label="E-mail"
                    className="w-10 h-10 flex items-center justify-center rounded-full border border-primary-foreground/20 bg-primary-foreground/5 text-primary-foreground/80 hover:border-accent hover:text-accent transition-all"
                  >
                    <Mail className="w-4 h-4" />
                  </a>
                </div>
              </div>

              {/* Colunas de links */}
              <div className="md:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-8">
                <div>
                  <h4 className="text-accent font-semibold uppercase tracking-wider text-sm mb-6">Produto</h4>
                  <ul className="space-y-4 text-primary-foreground/60 text-sm">
                    <li><button onClick={() => handleAnchor("#inicio")} className="hover:text-primary-foreground transition-colors text-left">Início</button></li>
                    <li><button onClick={() => handleAnchor("#beneficios")} className="hover:text-primary-foreground transition-colors text-left">Benefícios</button></li>
                    <li><button onClick={() => handleAnchor("#checkout")} className="hover:text-primary-foreground transition-colors text-left">Comprar</button></li>
                  </ul>
                </div>
                <div>
                  <h4 className="text-accent font-semibold uppercase tracking-wider text-sm mb-6">Saiba mais</h4>
                  <ul className="space-y-4 text-primary-foreground/60 text-sm">
                    <li><button onClick={() => handleAnchor("#depoimentos")} className="hover:text-primary-foreground transition-colors text-left">Depoimentos</button></li>
                    <li><button onClick={() => handleAnchor("#faq")} className="hover:text-primary-foreground transition-colors text-left">FAQ</button></li>
                    <li><button onClick={() => navigate("/")} className="hover:text-primary-foreground transition-colors text-left">Site institucional</button></li>
                  </ul>
                </div>
                <div>
                  <h4 className="text-accent font-semibold uppercase tracking-wider text-sm mb-6">Suporte</h4>
                  <ul className="space-y-4 text-primary-foreground/60 text-sm">
                    <li><a href="mailto:contato@piocepse.com.br" className="hover:text-primary-foreground transition-colors">Contato</a></li>
                    <li><button onClick={() => navigate("/politica-de-privacidade")} className="hover:text-primary-foreground transition-colors text-left">Privacidade</button></li>
                    <li><button onClick={() => navigate("/termos-de-uso")} className="hover:text-primary-foreground transition-colors text-left">Termos de uso</button></li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Copyright bar */}
          <div className="bg-primary-foreground/5 border-t border-primary-foreground/5 px-8 md:px-16 py-6 flex flex-col md:flex-row justify-between items-center gap-3 text-xs tracking-wide text-primary-foreground/50 uppercase font-medium">
            <p className="flex items-center gap-1.5">
              © {new Date().getFullYear()} Prymarosas — Feito com <Heart className="w-3 h-3 text-accent fill-accent" /> no Brasil
            </p>
            <p>Todos os direitos reservados.</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
