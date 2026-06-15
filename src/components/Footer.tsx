import { Heart, Mail, Phone, Instagram } from "lucide-react";
import { Link } from "react-router-dom";
import logo from "@/assets/logo-piocepse.png";

interface FooterProps {
  onBuyClick?: () => void;
}

// Logo blues
const NAVY_DEEP = "#0F1B3D";
const BLUE_BRIGHT = "#0F3A8A";
const BLUE_LIGHT = "#2EA7E0";
const Footer = ({ onBuyClick }: FooterProps) => {
  return (
    <footer className="w-full bg-slate-50 overflow-hidden relative" style={{ color: NAVY_DEEP }}>
      {/* Top divider — visually separates footer from page content */}
      <div className="h-px w-full" style={{ background: `linear-gradient(90deg, transparent 0%, ${BLUE_BRIGHT}33 20%, ${BLUE_BRIGHT}33 80%, transparent 100%)` }} />
      <div className="max-w-[1400px] mx-auto pt-12 md:pt-20">
        <div className="flex flex-col lg:flex-row">
          {/* CTA / Brand Panel */}
          <div className="lg:w-2/5 px-8 md:px-16 lg:px-20 pt-0 pb-6 md:pb-10 lg:pb-12 lg:-mt-12">
            <div className="space-y-4">
              <Link
                to="/"
                onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                className="relative block w-64 md:w-80 h-24 md:h-[120px] overflow-hidden"
              >
                <img src={logo} alt="Piocepse" className="absolute left-0 -top-[74px] md:-top-[93px] w-64 md:w-80 h-auto max-w-none" />
              </Link>

              <p className="text-sm leading-relaxed max-w-md font-light text-black">
                Shampoo com Extrato de Neem para limpeza profunda, auxiliando no combate a piolhos, caspa e oleosidade.
              </p>


              <div className="flex gap-3">
                <a
                  href="https://www.instagram.com/piocepse/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="p-3 rounded-full border transition-all hover:scale-105"
                  style={{ borderColor: BLUE_BRIGHT, color: BLUE_BRIGHT }}
                >
                  <Instagram className="w-5 h-5" />
                </a>
                <a
                  href="https://wa.me/5524998647969"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp"
                  className="p-3 rounded-full border transition-all hover:scale-105"
                  style={{ borderColor: BLUE_BRIGHT, color: BLUE_BRIGHT }}
                >
                  <Phone className="w-5 h-5" />
                </a>
                <a
                  href="mailto:contato@piocepse.com.br"
                  aria-label="E-mail"
                  className="p-3 rounded-full border transition-all hover:scale-105"
                  style={{ borderColor: BLUE_BRIGHT, color: BLUE_BRIGHT }}
                >
                  <Mail className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>

          {/* Navigation Links Panel */}
          <div className="lg:w-3/5 px-8 md:px-12 lg:px-16 pb-6 md:pb-10 lg:pb-12 pt-8 lg:pt-0 flex flex-col sm:flex-row sm:justify-start gap-8 sm:gap-16">
            <div>
              <h4 className="text-xs font-bold uppercase tracking-widest mb-4" style={{ color: NAVY_DEEP }}>Produto</h4>
              <ul className="space-y-2">
                <li><Link to="/produto" className="text-[15px] transition-colors hover:opacity-70" style={{ color: BLUE_BRIGHT }}>Sobre o produto</Link></li>
                <li>
                  {onBuyClick ? (
                    <button onClick={onBuyClick} className="text-[15px] text-left transition-colors hover:opacity-70" style={{ color: BLUE_BRIGHT }}>Comprar online</button>
                  ) : (
                    <Link to="/vendas" className="text-[15px] transition-colors hover:opacity-70" style={{ color: BLUE_BRIGHT }}>Comprar online</Link>
                  )}
                </li>
                <li><Link to="/farmacias" className="text-[15px] transition-colors hover:opacity-70" style={{ color: BLUE_BRIGHT }}>Farmácias</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-xs font-bold uppercase tracking-widest mb-4" style={{ color: NAVY_DEEP }}>Saiba mais</h4>
              <ul className="space-y-2">
                <li><Link to="/blog" className="text-[15px] transition-colors hover:opacity-70" style={{ color: BLUE_BRIGHT }}>Blog</Link></li>
                <li><Link to="/depoimentos" className="text-[15px] transition-colors hover:opacity-70" style={{ color: BLUE_BRIGHT }}>Depoimentos</Link></li>
                <li><Link to="/" className="text-[15px] transition-colors hover:opacity-70" style={{ color: BLUE_BRIGHT }}>Início</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-xs font-bold uppercase tracking-widest mb-4" style={{ color: NAVY_DEEP }}>Suporte</h4>
              <ul className="space-y-2">
                <li><Link to="/contato" className="text-[15px] transition-colors hover:opacity-70" style={{ color: BLUE_BRIGHT }}>Contato</Link></li>
                <li><Link to="/politica-de-privacidade" className="text-[15px] transition-colors hover:opacity-70" style={{ color: BLUE_BRIGHT }}>Privacidade</Link></li>
                <li><Link to="/termos-de-uso" className="text-[15px] transition-colors hover:opacity-70" style={{ color: BLUE_BRIGHT }}>Termos de uso</Link></li>
              </ul>
            </div>
          </div>
        </div>

        {/* Footer Bar */}
        <div className="border-t py-6 px-8 flex flex-col md:flex-row justify-between items-center gap-4" style={{ borderColor: "rgba(30,91,184,0.15)" }}>
          <p className="text-sm flex items-center gap-1.5" style={{ color: NAVY_DEEP }}>
            © {new Date().getFullYear()} Prymarosas — Feito com <Heart className="w-3.5 h-3.5" style={{ color: BLUE_LIGHT, fill: BLUE_LIGHT }} /> no Brasil
          </p>
          <p className="text-xs tracking-widest uppercase text-black">
            Todos os direitos reservados
          </p>

        </div>
      </div>
    </footer>
  );
};

export default Footer;
