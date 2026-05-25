import { Heart, Mail, Phone, Instagram } from "lucide-react";
import { Link } from "react-router-dom";
import logo from "@/assets/logo-piocepse.png";

interface FooterProps {
  onBuyClick?: () => void;
}

const Footer = ({ onBuyClick }: FooterProps) => {
  return (
    <footer className="w-full bg-[#0F1B3D] text-white border-t border-accent/20 overflow-hidden">
      <div className="max-w-[1400px] mx-auto">
        <div className="flex flex-col lg:flex-row">
          {/* CTA / Brand Panel */}
          <div className="lg:w-2/5 p-8 md:p-16 lg:p-20">

            <div className="space-y-8">
              <Link to="/" className="block">
                <h2 className="font-serif text-5xl md:text-6xl font-black tracking-tight text-gradient-gold italic leading-none">
                  PIOCEPSE
                </h2>
              </Link>
              <p className="text-base md:text-lg text-slate-200 leading-relaxed max-w-md font-light">
                Shampoo com Extrato de Neem para limpeza profunda, auxiliando no combate a piolhos, caspa e oleosidade.
              </p>
              <svg width="0" height="0" className="absolute">
                <defs>
                  <linearGradient id="footer-gold-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="hsl(35 95% 55%)" />
                    <stop offset="100%" stopColor="hsl(45 100% 65%)" />
                  </linearGradient>
                </defs>
              </svg>
              <div className="flex gap-4 [&_svg:not(.absolute_*)]:[stroke:url(#footer-gold-grad)]">
                <a
                  href="https://www.instagram.com/piocepse/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="p-3 rounded-full border border-accent/30 hover:border-accent hover:bg-accent/10 transition-all"
                >
                  <Instagram className="w-5 h-5" />
                </a>
                <a
                  href="https://wa.me/5524998647969"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp"
                  className="p-3 rounded-full border border-accent/30 hover:border-accent hover:bg-accent/10 transition-all"
                >
                  <Phone className="w-5 h-5" />
                </a>
                <a
                  href="mailto:contato@piocepse.com.br"
                  aria-label="E-mail"
                  className="p-3 rounded-full border border-accent/30 hover:border-accent hover:bg-accent/10 transition-all"
                >
                  <Mail className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>

          {/* Navigation Links Panel */}
          <div className="lg:w-3/5 p-8 md:p-12 lg:px-16 lg:py-20 flex flex-col sm:flex-row sm:justify-start gap-8 sm:gap-16">
            <div>
              <h4 className="text-xs font-bold uppercase tracking-widest text-[#FFFFFF] mb-4">Produto</h4>
              <ul className="space-y-2">
                <li><Link to="/produto" className="text-[#CBD5E1] hover:text-[#FFFFFF] transition-colors duration-200 text-[15px]">Sobre o produto</Link></li>
                <li>
                  {onBuyClick ? (
                    <button onClick={onBuyClick} className="text-[#CBD5E1] hover:text-[#FFFFFF] transition-colors duration-200 text-[15px] text-left">Comprar online</button>
                  ) : (
                    <Link to="/vendas" className="text-[#CBD5E1] hover:text-[#FFFFFF] transition-colors duration-200 text-[15px]">Comprar online</Link>
                  )}
                </li>
                <li><Link to="/farmacias" className="text-[#CBD5E1] hover:text-[#FFFFFF] transition-colors duration-200 text-[15px]">Farmácias</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-xs font-bold uppercase tracking-widest text-[#FFFFFF] mb-4">Saiba mais</h4>
              <ul className="space-y-2">
                <li><Link to="/blog" className="text-[#CBD5E1] hover:text-[#FFFFFF] transition-colors duration-200 text-[15px]">Blog</Link></li>
                <li><Link to="/depoimentos" className="text-[#CBD5E1] hover:text-[#FFFFFF] transition-colors duration-200 text-[15px]">Depoimentos</Link></li>
                <li><Link to="/" className="text-[#CBD5E1] hover:text-[#FFFFFF] transition-colors duration-200 text-[15px]">Início</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-xs font-bold uppercase tracking-widest text-[#FFFFFF] mb-4">Suporte</h4>
              <ul className="space-y-2">
                <li><Link to="/contato" className="text-[#CBD5E1] hover:text-[#FFFFFF] transition-colors duration-200 text-[15px]">Contato</Link></li>
                <li><Link to="/politica-de-privacidade" className="text-[#CBD5E1] hover:text-[#FFFFFF] transition-colors duration-200 text-[15px]">Privacidade</Link></li>
                <li><Link to="/termos-de-uso" className="text-[#CBD5E1] hover:text-[#FFFFFF] transition-colors duration-200 text-[15px]">Termos de uso</Link></li>
              </ul>
            </div>
          </div>
        </div>

        {/* Footer Bar */}
        <div className="border-t border-accent/10 py-8 px-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-[#FFFFFF] text-sm flex items-center gap-1.5">
            © {new Date().getFullYear()} Prymarosas — Feito com <Heart className="w-3.5 h-3.5 text-[#FFFFFF] fill-[#FFFFFF]" /> no Brasil
          </p>
          <p className="text-[#FFFFFF] text-xs tracking-widest uppercase">
            Todos os direitos reservados
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
