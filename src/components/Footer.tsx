import { ShieldCheck, Lock, Heart, Mail, Phone, MapPin, Instagram } from "lucide-react";
import { useNavigate } from "react-router-dom";
import logo from "@/assets/logo-piocepse.png";

interface FooterProps {
  onBuyClick?: () => void;
}

const Footer = ({ onBuyClick }: FooterProps) => {
  const navigate = useNavigate();
  const handleClick = (href: string) => {
    if (href === "#checkout" && onBuyClick) {
      onBuyClick();
      return;
    }
    const el = document.querySelector(href);
    el?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="bg-card border-t border-border">
      <div className="container mx-auto px-4 py-14">
        <div className="grid md:grid-cols-3 gap-10">
          {/* Brand */}
          <div className="space-y-4">
            <img src={logo} alt="Piocepse" className="h-16" />
            <p className="text-muted-foreground text-sm leading-relaxed max-w-xs">
              Shampoo Piocepse — Limpeza profunda com Extrato de Neem para cabelos limpos, protegidos e sem complicações.
            </p>
            <div className="flex items-center gap-6 text-muted-foreground">
              <span className="flex items-center gap-2 text-sm">
                <ShieldCheck className="w-4 h-4 text-success" /> Compra Segura
              </span>
              <span className="flex items-center gap-2 text-sm">
                <Lock className="w-4 h-4 text-primary" /> Dados Protegidos
              </span>
            </div>
          </div>

          {/* Links */}
          <div className="space-y-4">
            <h4 className="font-bold text-foreground text-sm uppercase tracking-wider">Navegação</h4>
            <nav className="flex flex-col gap-2">
              {[
                { label: "Início", href: "#inicio" },
                { label: "Benefícios", href: "#beneficios" },
                { label: "Depoimentos", href: "#depoimentos" },
                { label: "FAQ", href: "#faq" },
                { label: "Comprar", href: "#checkout" },
              ].map((link) => (
                <button
                  key={link.href}
                  onClick={() => handleClick(link.href)}
                  className="text-muted-foreground hover:text-primary text-sm text-left transition-colors"
                >
                  {link.label}
                </button>
              ))}
            </nav>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h4 className="font-bold text-foreground text-sm uppercase tracking-wider">Contato</h4>
            <div className="space-y-3 text-sm text-muted-foreground">
              <a href="mailto:contato@piocepse.com.br" className="flex items-center gap-2 hover:text-primary transition-colors">
                <Mail className="w-4 h-4 text-primary" />
                contato@piocepse.com.br
              </a>
              <a href="https://wa.me/5524998647969" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-primary transition-colors">
                <Phone className="w-4 h-4 text-primary" />
                +55 24 99864-7969 (WhatsApp)
              </a>
              <a href="https://www.instagram.com/piocepse/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-primary transition-colors">
                <Instagram className="w-4 h-4 text-primary" />
                @piocepse
              </a>
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-primary" />
                Brasil
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-border">
        <div className="container mx-auto px-4 py-5 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
          <p className="flex items-center gap-1">
            © {new Date().getFullYear()} Prymarosas — Feito com <Heart className="w-3.5 h-3.5 text-destructive fill-destructive" /> no Brasil
          </p>
          <div className="flex gap-6">
            <button onClick={() => navigate("/politica-de-privacidade")} className="hover:text-foreground transition-colors">Política de Privacidade</button>
            <button onClick={() => navigate("/termos-de-uso")} className="hover:text-foreground transition-colors">Termos de Uso</button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
