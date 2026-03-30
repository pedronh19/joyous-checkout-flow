import { ShieldCheck, Lock } from "lucide-react";

const Footer = () => {
  return (
    <footer className="py-8 border-t border-border">
      <div className="container mx-auto px-4 text-center space-y-4">
        <div className="flex items-center justify-center gap-6 text-sm text-muted-foreground">
          <span className="flex items-center gap-1">
            <ShieldCheck className="w-4 h-4" /> Compra Segura
          </span>
          <span className="flex items-center gap-1">
            <Lock className="w-4 h-4" /> Dados Protegidos
          </span>
        </div>
        <p className="text-sm text-muted-foreground">
          © {new Date().getFullYear()} — Todos os direitos reservados.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
