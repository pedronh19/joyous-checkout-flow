import { useState } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import { Menu, X, ShieldCheck, Lock, Heart, Mail, Phone, MapPin, Instagram } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";
import logo from "@/assets/logo-piocepse.png";

const navLinks = [
  { label: "Início", to: "/" },
  { label: "Produto", to: "/produto" },
  { label: "Blog", to: "/blog" },
  { label: "Farmácias", to: "/farmacias" },
  { label: "Depoimentos", to: "/depoimentos" },
  { label: "Contato", to: "/contato" },
];

const InstitutionalLayout = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* Navbar */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-card/95 backdrop-blur-md border-b border-border shadow-sm">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <img src={logo} alt="Piocepse" className="h-10" />
          </Link>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-6">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === "/"}
                className={({ isActive }) =>
                  `text-sm font-medium transition-colors hover:text-accent ${
                    isActive ? "text-accent" : "text-muted-foreground"
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <Link
              to="/vendas"
              className="hidden sm:inline-flex items-center justify-center rounded-xl px-5 py-2.5 text-sm font-black text-foreground shadow-lg shadow-accent/30 hover:scale-105 transition-transform uppercase tracking-wide"
              style={{ background: "var(--gradient-gold)" }}
            >
              Comprar online
            </Link>

            {/* Mobile toggle */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden p-2 text-foreground"
              aria-label="Menu"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="lg:hidden bg-card border-b border-border overflow-hidden"
            >
              <nav className="container mx-auto px-4 py-4 flex flex-col gap-3">
                {navLinks.map((link) => (
                  <NavLink
                    key={link.to}
                    to={link.to}
                    end={link.to === "/"}
                    onClick={() => setMobileOpen(false)}
                    className={({ isActive }) =>
                      `text-sm font-medium py-2 transition-colors ${
                        isActive ? "text-primary" : "text-muted-foreground"
                      }`
                    }
                  >
                    {link.label}
                  </NavLink>
                ))}
                <Link
                  to="/vendas"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex items-center justify-center rounded-xl px-5 py-2.5 text-sm font-black text-foreground mt-2 shadow-lg shadow-accent/30 uppercase tracking-wide"
                  style={{ background: "var(--gradient-gold)" }}
                >
                  Comprar online
                </Link>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Page content */}
      <main className="flex-1 pt-16">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="bg-card border-t border-border">
        <div className="container mx-auto px-4 pt-16 pb-10">
          {/* Top: wordmark */}
          <div className="pb-10 border-b border-border">
            <Link to="/" className="inline-block">
              <h2 className="text-5xl md:text-7xl font-black tracking-tight text-foreground uppercase leading-none">
                Piocepse
              </h2>
            </Link>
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
                  <Link to="/produto" className="text-muted-foreground hover:text-foreground text-sm transition-colors">Sobre o produto</Link>
                  <Link to="/vendas" className="text-muted-foreground hover:text-foreground text-sm transition-colors">Comprar online</Link>
                  <Link to="/farmacias" className="text-muted-foreground hover:text-foreground text-sm transition-colors">Farmácias</Link>
                </nav>
              </div>

              <div className="space-y-4">
                <h4 className="font-bold text-foreground text-sm">Saiba mais</h4>
                <nav className="flex flex-col gap-3">
                  <Link to="/blog" className="text-muted-foreground hover:text-foreground text-sm transition-colors">Blog</Link>
                  <Link to="/depoimentos" className="text-muted-foreground hover:text-foreground text-sm transition-colors">Depoimentos</Link>
                  <Link to="/" className="text-muted-foreground hover:text-foreground text-sm transition-colors">Início</Link>
                </nav>
              </div>

              <div className="space-y-4">
                <h4 className="font-bold text-foreground text-sm">Suporte</h4>
                <nav className="flex flex-col gap-3">
                  <Link to="/contato" className="text-muted-foreground hover:text-foreground text-sm transition-colors">Contato</Link>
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
    </div>
  );
};

export default InstitutionalLayout;
