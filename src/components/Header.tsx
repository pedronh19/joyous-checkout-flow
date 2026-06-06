import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ShoppingBag, ShoppingCart } from "lucide-react";
import { useCart } from "@/hooks/useCart";
import { useNavigate, useLocation } from "react-router-dom";
import logo from "@/assets/logo-piocepse.png";

const navLinks = [
  { label: "Início", href: "/", external: true },
  { label: "Benefícios", href: "#beneficios" },
  { label: "FAQ", href: "#faq" },
];

interface HeaderProps {
  onCartOpen?: () => void;
  onBuyClick?: () => void;
}

const Header = ({ onCartOpen, onBuyClick }: HeaderProps) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const { totalItems } = useCart();
  const isCartPage = location.pathname === "/carrinho";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleClick = (href: string, external?: boolean) => {
    setMobileOpen(false);
    if (external) {
      navigate(href);
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    const el = document.querySelector(href);
    el?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-background/95 backdrop-blur-2xl shadow-xl border-b border-border/30"
          : "bg-transparent"
      }`}
    >
      <div className="container mx-auto px-4 flex items-center justify-between h-24">
        <button onClick={() => { navigate("/"); window.scrollTo({ top: 0, behavior: "smooth" }); }} className="cursor-pointer ml-2 md:ml-4">

          <img src={logo} alt="Piocepse" className="h-20 md:h-24 lg:h-28" />

        </button>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => (
            <button
              key={link.href}
              onClick={() => handleClick(link.href, link.external)}
              className={`text-sm font-bold uppercase tracking-wider transition-all duration-300 hover:scale-105 ${
                scrolled
                  ? "text-foreground/70 hover:text-primary"
                  : "text-primary-foreground/80 hover:text-primary-foreground"
              }`}
            >
              {link.label}
            </button>
          ))}


          <button
            onClick={onBuyClick}
            className="flex items-center gap-2 px-6 py-3 rounded-full text-sm font-extrabold uppercase tracking-wide transition-all hover:scale-105 hover:shadow-lg"
            style={{ background: "var(--gradient-gold)" }}
          >
            <ShoppingBag className="w-4 h-4" />
            <span className="text-foreground">Comprar</span>
          </button>
          {!isCartPage && (
            <button
              onClick={onCartOpen}
              className={`p-2.5 rounded-full transition-all hover:scale-110 relative ${
                scrolled
                  ? "text-foreground/70 hover:text-primary hover:bg-muted"
                  : "text-primary-foreground/80 hover:text-primary-foreground hover:bg-primary-foreground/10"
              }`}
            >
              <ShoppingCart className="w-5 h-5" />
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 bg-black text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center border border-white">
                  {totalItems}
                </span>
              )}
            </button>
          )}
        </nav>

        {/* Mobile right side */}
        <div className="flex md:hidden items-center gap-2">
          {!isCartPage && (
            <button
              onClick={onCartOpen}
              className={`p-2 rounded-lg transition-colors relative ${
                scrolled ? "text-foreground hover:bg-muted" : "text-primary-foreground hover:bg-primary-foreground/10"
              }`}
            >
              <ShoppingCart className="w-6 h-6" />
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 bg-black text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center border border-white">
                  {totalItems}
                </span>
              )}
            </button>
          )}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className={`p-2 rounded-lg transition-colors ${
              scrolled ? "text-foreground hover:bg-muted" : "text-primary-foreground hover:bg-primary-foreground/10"
            }`}
          >
            {mobileOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-background/98 backdrop-blur-2xl border-b border-border"
          >
            <div className="flex flex-col items-center gap-3 py-6">
              {navLinks.map((link) => (
                <button
                  key={link.href}
                  onClick={() => handleClick(link.href, link.external)}
                  className="text-foreground/80 hover:text-primary font-bold text-lg uppercase tracking-wide"
                >
                  {link.label}
                </button>
              ))}
              {!isCartPage && (
                <button
                  onClick={() => { setMobileOpen(false); onCartOpen?.(); }}
                  className="mt-2 px-8 py-3 rounded-full font-extrabold text-foreground"
                  style={{ background: "var(--gradient-gold)" }}
                >
                  COMPRAR AGORA
                </button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};

export default Header;
