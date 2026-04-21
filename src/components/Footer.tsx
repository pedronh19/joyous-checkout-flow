import { Heart, Mail, Phone, Instagram } from "lucide-react";
import { useNavigate } from "react-router-dom";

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
    <footer className="bg-card border-t border-border">
      <div className="container mx-auto px-4 pt-16 pb-10">
        {/* Top: wordmark */}
        <div className="pb-10 border-b border-border">
          <button onClick={() => handleAnchor("#inicio")} className="inline-block">
            <h2 className="text-5xl md:text-7xl font-black tracking-tight text-foreground uppercase leading-none">
              Piocepse
            </h2>
          </button>
        </div>

        {/* Middle: brand + columns */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pt-12">
          {/* Brand */}
          <div className="md:col-span-5 space-y-5">
            <h3 className="text-xl font-bold text-foreground">Piocepse</h3>
            <p className="text-muted-foreground text-sm leading-relaxed max-w-sm">
              Shampoo com Extrato de Neem para limpeza profunda, auxiliando no combate a piolhos, caspa e oleosidade.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a
                href="https://www.instagram.com/piocepse/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-9 h-9 rounded-md border border-border flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-foreground transition-colors"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="https://wa.me/5524998647969"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="w-9 h-9 rounded-md border border-border flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-foreground transition-colors"
              >
                <Phone className="w-4 h-4" />
              </a>
              <a
                href="mailto:contato@piocepse.com.br"
                aria-label="E-mail"
                className="w-9 h-9 rounded-md border border-border flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-foreground transition-colors"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Columns */}
          <div className="md:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8">
            <div className="space-y-4">
              <h4 className="font-bold text-foreground text-sm">Produto</h4>
              <nav className="flex flex-col gap-3">
                <button onClick={() => handleAnchor("#inicio")} className="text-muted-foreground hover:text-foreground text-sm text-left transition-colors">Início</button>
                <button onClick={() => handleAnchor("#beneficios")} className="text-muted-foreground hover:text-foreground text-sm text-left transition-colors">Benefícios</button>
                <button onClick={() => handleAnchor("#checkout")} className="text-muted-foreground hover:text-foreground text-sm text-left transition-colors">Comprar</button>
              </nav>
            </div>

            <div className="space-y-4">
              <h4 className="font-bold text-foreground text-sm">Saiba mais</h4>
              <nav className="flex flex-col gap-3">
                <button onClick={() => handleAnchor("#depoimentos")} className="text-muted-foreground hover:text-foreground text-sm text-left transition-colors">Depoimentos</button>
                <button onClick={() => handleAnchor("#faq")} className="text-muted-foreground hover:text-foreground text-sm text-left transition-colors">FAQ</button>
                <button onClick={() => navigate("/")} className="text-muted-foreground hover:text-foreground text-sm text-left transition-colors">Site institucional</button>
              </nav>
            </div>

            <div className="space-y-4">
              <h4 className="font-bold text-foreground text-sm">Suporte</h4>
              <nav className="flex flex-col gap-3">
                <a href="mailto:contato@piocepse.com.br" className="text-muted-foreground hover:text-foreground text-sm transition-colors">Contato</a>
                <button onClick={() => navigate("/politica-de-privacidade")} className="text-muted-foreground hover:text-foreground text-sm text-left transition-colors">Privacidade</button>
                <button onClick={() => navigate("/termos-de-uso")} className="text-muted-foreground hover:text-foreground text-sm text-left transition-colors">Termos de uso</button>
              </nav>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-border">
        <div className="container mx-auto px-4 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-muted-foreground">
          <p className="flex items-center gap-1">
            © {new Date().getFullYear()} Prymarosas — Feito com <Heart className="w-3 h-3 text-destructive fill-destructive" /> no Brasil
          </p>
          <p>Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
