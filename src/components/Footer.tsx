import { ShieldCheck, Lock, Heart } from "lucide-react";

const Footer = () => {
  return (
    <footer className="py-10 border-t border-border bg-card">
      <div className="container mx-auto px-4 text-center space-y-4">
        <div className="flex items-center justify-center gap-8 text-sm text-muted-foreground">
          <span className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-success" /> Compra Segura
          </span>
          <span className="flex items-center gap-2">
            <Lock className="w-4 h-4 text-primary" /> Dados Protegidos
          </span>
        </div>
        <p className="text-sm text-muted-foreground flex items-center justify-center gap-1">
          © {new Date().getFullYear()} Prymarosas — Feito com <Heart className="w-3.5 h-3.5 text-destructive fill-destructive" /> no Brasil
        </p>
      </div>
    </footer>
  );
};

export default Footer;
