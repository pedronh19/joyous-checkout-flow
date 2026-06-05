import { useState } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import { Menu, X, ShoppingCart } from "lucide-react";
import { useCart } from "@/hooks/useCart";
import { motion, AnimatePresence } from "framer-motion";

import logo from "@/assets/logo-piocepse.png";
import Footer from "@/components/Footer";

const navLinks = [
  { label: "Início", to: "/" },
  { label: "Produto", to: "/produto" },
  { label: "Blog", to: "/blog" },
  { label: "Farmácias", to: "/farmacias" },
  { label: "Depoimentos", to: "/depoimentos" },
  { label: "Contato", to: "/contato" },
];

const InstitutionalLayout = ({ children }: { children?: React.ReactNode }) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { totalItems } = useCart();
  const location = useLocation();

  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* Navbar */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-card/95 backdrop-blur-md border-b border-border shadow-sm">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <Link
            to="/"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="flex items-center gap-2 shrink-0 ml-2 md:ml-4"

          >
            <img src={logo} alt="Piocepse" className="h-16 md:h-20 w-auto max-w-none" />

          </Link>




          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-6">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === "/"}
                onClick={(e) => {
                  if (location.pathname === link.to) {
                    e.preventDefault();
                  }
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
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

            <Link
              to="/carrinho"
              className="relative p-2 text-foreground hover:text-accent transition-colors"
              aria-label="Carrinho"
            >
              <ShoppingCart className="w-5 h-5" />
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 bg-black text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center border border-white">
                  {totalItems}
                </span>
              )}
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
                    onClick={(e) => {
                      if (location.pathname === link.to) {
                        e.preventDefault();
                      }
                      setMobileOpen(false);
                      window.scrollTo({ top: 0, behavior: "smooth" });
                    }}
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
        {children || <Outlet />}
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default InstitutionalLayout;
