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
    <footer className="w-full bg-primary text-primary-foreground border-t border-accent/20 overflow-hidden">
      <div className="max-w-[1400px] mx-auto">
        <div className="flex flex-col lg:flex-row">
          {/* CTA / Brand Panel */}
          <div
            className="lg:w-2/5 p-8 md:p-16 lg:p-20 border-b lg:border-b-0 lg:border-r border-accent/10"
            style={{
              background:
                "linear-gradient(135deg, hsl(var(--primary) / 0.85), hsl(var(--primary)))",
            }}
          >
            <div className="space-y-8">
              <button onClick={() => handleAnchor("#inicio")} className="block">
                <h2 className="font-serif text-5xl md:text-6xl font-black tracking-tight text-accent italic leading-none">
                  PIOCEPSE
                </h2>
              </button>
              <p className="text-base md:text-lg text-primary-foreground/70 leading-relaxed max-w-md font-light">
                Shampoo com Extrato de Neem para limpeza profunda, auxiliando no combate a piolhos, caspa e oleosidade.
              </p>
              <div className="flex gap-4">
                <a
                  href="https://www.instagram.com/piocepse/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="p-3 rounded-full border border-accent/30 text-accent hover:border-accent hover:bg-accent/10 transition-all"
                >
                  <Instagram className="w-5 h-5" />
                </a>
                <a
                  href="https://wa.me/5524998647969"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp"
                  className="p-3 rounded-full border border-accent/30 text-accent hover:border-accent hover:bg-accent/10 transition-all"
                >
                  <Phone className="w-5 h-5" />
                </a>
                <a
                  href="mailto:contato@piocepse.com.br"
                  aria-label="E-mail"
                  className="p-3 rounded-full border border-accent/30 text-accent hover:border-accent hover:bg-accent/10 transition-all"
                >
                  <Mail className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>

          {/* Navigation Links Panel */}
          <div className="lg:w-3/5 p-8 md:p-16 lg:p-20 grid grid-cols-1 sm:grid-cols-3 gap-12 sm:gap-8">
            <div>
              <h4 className="text-xs font-bold uppercase tracking-widest text-accent mb-8">Produto</h4>
              <ul className="space-y-4">
                <li><button onClick={() => handleAnchor("#inicio")} className="text-primary-foreground/60 hover:text-accent transition-colors duration-200 text-[15px] text-left">Início</button></li>
                <li><button onClick={() => handleAnchor("#beneficios")} className="text-primary-foreground/60 hover:text-accent transition-colors duration-200 text-[15px] text-left">Benefícios</button></li>
                <li><button onClick={() => handleAnchor("#checkout")} className="text-primary-foreground/60 hover:text-accent transition-colors duration-200 text-[15px] text-left">Comprar</button></li>
              </ul>
            </div>
            <div>
              <h4 className="text-xs font-bold uppercase tracking-widest text-accent mb-8">Saiba mais</h4>
              <ul className="space-y-4">
                <li><button onClick={() => handleAnchor("#depoimentos")} className="text-primary-foreground/60 hover:text-accent transition-colors duration-200 text-[15px] text-left">Depoimentos</button></li>
                <li><button onClick={() => handleAnchor("#faq")} className="text-primary-foreground/60 hover:text-accent transition-colors duration-200 text-[15px] text-left">FAQ</button></li>
                <li><button onClick={() => navigate("/")} className="text-primary-foreground/60 hover:text-accent transition-colors duration-200 text-[15px] text-left">Site institucional</button></li>
              </ul>
            </div>
            <div>
              <h4 className="text-xs font-bold uppercase tracking-widest text-accent mb-8">Suporte</h4>
              <ul className="space-y-4">
                <li><a href="mailto:contato@piocepse.com.br" className="text-primary-foreground/60 hover:text-accent transition-colors duration-200 text-[15px]">Contato</a></li>
                <li><button onClick={() => navigate("/politica-de-privacidade")} className="text-primary-foreground/60 hover:text-accent transition-colors duration-200 text-[15px] text-left">Privacidade</button></li>
                <li><button onClick={() => navigate("/termos-de-uso")} className="text-primary-foreground/60 hover:text-accent transition-colors duration-200 text-[15px] text-left">Termos de uso</button></li>
              </ul>
            </div>
          </div>
        </div>

        {/* Footer Bar */}
        <div className="border-t border-accent/10 py-8 px-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-primary-foreground/50 text-sm flex items-center gap-1.5">
            © {new Date().getFullYear()} Prymarosas — Feito com <Heart className="w-3.5 h-3.5 text-accent fill-accent" /> no Brasil
          </p>
          <p className="text-primary-foreground/50 text-xs tracking-widest uppercase">
            Todos os direitos reservados
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
