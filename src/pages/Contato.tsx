import { useState } from "react";
import { motion } from "framer-motion";
import { Send } from "lucide-react";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { maskPhone } from "@/lib/masks";

const Contato = () => {
  const { toast } = useToast();
  const [form, setForm] = useState({ name: "", email: "", phone: "", subject: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const body = `Nome: ${form.name}%0D%0AEmail: ${form.email}%0D%0ATelefone: ${form.phone}%0D%0AAssunto: ${form.subject}%0D%0AMensagem: ${form.message}`;
    window.open(`mailto:contato@piocepse.com.br?subject=${encodeURIComponent(form.subject)}&body=${body}`, "_self");
    toast({ title: "Redirecionando para seu e-mail...", description: "Complete o envio pelo seu aplicativo de e-mail." });
  };

  return (
    <>
      {/* Hero com canais de contato — layout assimétrico */}
      <section className="relative overflow-hidden pt-28 pb-20" style={{ background: "var(--gradient-hero)" }}>
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <motion.div
            animate={{ scale: [1, 1.2, 1], opacity: [0.12, 0.22, 0.12] }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-0 -left-32 w-[400px] h-[400px] rounded-full bg-primary/20 blur-3xl"
          />
          <motion.div
            animate={{ scale: [1.1, 1, 1.1], opacity: [0.08, 0.18, 0.08] }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
            className="absolute bottom-0 -right-32 w-[420px] h-[420px] rounded-full bg-secondary/20 blur-3xl"
          />
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-16 items-center max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-1 text-center lg:text-left"
            >
              <h1 className="text-4xl md:text-5xl font-serif text-primary-foreground mb-4 leading-tight">
                Fale <span className="text-gradient-gold">Conosco</span>
              </h1>
              <p className="text-base md:text-lg text-primary-foreground/70 font-light leading-relaxed">
                Tem alguma dúvida? Estamos prontos para ajudar. Escolha o canal de sua preferência e responderemos o quanto antes.
              </p>
            </motion.div>

            <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-6">
              <motion.a
                href="https://wa.me/5524998647969"
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="group p-7 border border-primary-foreground/15 rounded-xl hover:bg-primary-foreground/5 hover:border-secondary/40 transition-all duration-300"
              >
                <h3 className="text-lg font-semibold text-secondary mb-2">WhatsApp</h3>
                <p className="text-sm text-primary-foreground/60 mb-4 leading-relaxed">
                  Resposta rápida e direta. Converse conosco a qualquer momento.
                </p>
                <span className="text-base font-medium text-secondary group-hover:underline underline-offset-4">
                  +55 24 99864-7969
                </span>
              </motion.a>

              <motion.a
                href="mailto:contato@piocepse.com.br"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="group p-7 border border-primary-foreground/15 rounded-xl hover:bg-primary-foreground/5 hover:border-secondary/40 transition-all duration-300"
              >
                <h3 className="text-lg font-semibold text-secondary mb-2">E-mail</h3>
                <p className="text-sm text-primary-foreground/60 mb-4 leading-relaxed">
                  Envie detalhes ou solicite informações personalizadas.
                </p>
                <span className="text-base font-medium text-secondary group-hover:underline underline-offset-4 break-all">
                  contato@piocepse.com.br
                </span>
              </motion.a>
            </div>
          </div>
        </div>
      </section>

      {/* Formulário */}
      <section className="py-12 bg-background">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="max-w-xl mx-auto"
          >
            <div className="text-center mb-10">
              <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-3">Envie uma mensagem</h2>
              <p className="text-muted-foreground">Preencha o formulário abaixo e entraremos em contato.</p>
            </div>

            <form onSubmit={handleSubmit} className="bg-card rounded-2xl border border-border p-8 space-y-5 shadow-sm">
              <div className="grid sm:grid-cols-2 gap-5">
                <div className="space-y-2">
                  <Label htmlFor="name">Nome</Label>
                  <Input
                    id="name"
                    placeholder="Seu nome completo"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">E-mail</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="seu@email.com"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    required
                  />
                </div>
              </div>
              <div className="grid sm:grid-cols-2 gap-5">
                <div className="space-y-2">
                  <Label htmlFor="phone">Telefone</Label>
                  <Input
                    id="phone"
                    type="tel"
                    placeholder="(00) 00000-0000"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: maskPhone(e.target.value) })}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="subject">Assunto</Label>
                  <Input
                    id="subject"
                    placeholder="Qual o assunto?"
                    value={form.subject}
                    onChange={(e) => setForm({ ...form, subject: e.target.value })}
                    required
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="message">Mensagem</Label>
                <Textarea
                  id="message"
                  placeholder="Escreva sua mensagem..."
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  rows={4}
                  required
                />
              </div>
              <Button type="submit" className="w-full mt-2" size="lg">
                <Send className="w-4 h-4 mr-2" /> Enviar mensagem
              </Button>
            </form>
          </motion.div>
        </div>
      </section>
    </>
  );
};

export default Contato;
