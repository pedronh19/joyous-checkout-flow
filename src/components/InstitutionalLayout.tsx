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
                  `text-sm font-medium transition-colors hover:text-primary ${
                    isActive ? "text-primary" : "text-muted-foreground"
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
        <div className="container mx-auto px-4 py-14">
          <div className="grid md:grid-cols-3 gap-10">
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

            <div className="space-y-4">
              <h4 className="font-bold text-foreground text-sm uppercase tracking-wider">Navegação</h4>
              <nav className="flex flex-col gap-2">
                {navLinks.map((link) => (
                  <Link
                    key={link.to}
                    to={link.to}
                    className="text-muted-foreground hover:text-primary text-sm transition-colors"
                  >
                    {link.label}
                  </Link>
                ))}
                <Link to="/vendas" className="text-muted-foreground hover:text-primary text-sm transition-colors">
                  Comprar online
                </Link>
              </nav>
            </div>

            <div className="space-y-4">
              <h4 className="font-bold text-foreground text-sm uppercase tracking-wider">Contato</h4>
              <div className="space-y-3 text-sm text-muted-foreground">
                <a href="mailto:contato@piocepse.com.br" className="flex items-center gap-2 hover:text-primary transition-colors">
                  <Mail className="w-4 h-4 text-primary" /> contato@piocepse.com.br
                </a>
                <a href="https://wa.me/5524998647969" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-primary transition-colors">
                  <Phone className="w-4 h-4 text-primary" /> +55 24 99864-7969 (WhatsApp)
                </a>
                <a href="https://www.instagram.com/piocepse/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-primary transition-colors">
                  <Instagram className="w-4 h-4 text-primary" /> @piocepse
                </a>
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-primary" /> Brasil
                </div>
              </div>
            </div>
          </div>
        </div>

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
    </div>
  );
};

export default InstitutionalLayout;
