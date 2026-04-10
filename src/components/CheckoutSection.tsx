import { useState } from "react";
import { motion } from "framer-motion";
import { ShieldCheck, Lock, Truck, CreditCard } from "lucide-react";
import ShippingCalculator from "./ShippingCalculator";
import { maskCEP, maskCPF, maskPhone } from "@/lib/masks";

const inputClass =
  "w-full px-4 py-3.5 rounded-xl border border-input bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent transition-all";

const CheckoutSection = () => {
  const [form, setForm] = useState({
    name: "", email: "", cpf: "", phone: "",
    cep: "", address: "", number: "", complement: "",
    neighborhood: "", city: "", state: "",
  });

  const [selectedShipping, setSelectedShipping] = useState<{
    name: string; price: number; days: number;
  } | null>(null);

  const productPrice = 26.90;
  const total = productPrice + (selectedShipping?.price ?? 0);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    let masked = value;
    if (name === "cep") masked = maskCEP(value);
    else if (name === "cpf") masked = maskCPF(value);
    else if (name === "phone") masked = maskPhone(value);
    setForm((prev) => ({ ...prev, [name]: masked }));

    // Auto-busca endereço ao digitar CEP completo
    if (name === "cep") {
      const cleanCep = value.replace(/\D/g, "");
      if (cleanCep.length === 8) {
        fetch(`https://viacep.com.br/ws/${cleanCep}/json/`)
          .then((res) => res.json())
          .then((data) => {
            if (!data.erro) {
              setForm((prev) => ({
                ...prev,
                address: data.logradouro || prev.address,
                neighborhood: data.bairro || prev.neighborhood,
                city: data.localidade || prev.city,
                state: data.uf || prev.state,
              }));
            }
          })
          .catch(() => {});
      }
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Integração com Mercado Pago será configurada em breve!");
  };

  return (
    <section id="checkout" className="py-24 bg-secondary/40">
      <div className="container mx-auto px-4 max-w-2xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="text-primary font-bold text-sm uppercase tracking-widest">Checkout</span>
          <h2 className="text-3xl md:text-5xl font-serif mt-3 text-foreground">
            Finalize Sua Compra
          </h2>
          <p className="text-muted-foreground mt-3 text-lg">
            Preencha seus dados para concluir o pedido
          </p>
        </motion.div>

        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="space-y-6"
        >
          {/* Dados Pessoais */}
          <div className="bg-card rounded-2xl p-8 border border-border shadow-sm space-y-5">
            <h3 className="font-bold text-lg text-foreground font-sans flex items-center gap-2">
              <Lock className="w-5 h-5 text-primary" />
              Dados Pessoais
            </h3>
            <div className="grid sm:grid-cols-2 gap-4">
              <input name="name" placeholder="Nome completo" value={form.name} onChange={handleChange} required className={inputClass} />
              <input name="email" type="email" placeholder="E-mail" value={form.email} onChange={handleChange} required className={inputClass} />
              <input name="cpf" placeholder="CPF" value={form.cpf} onChange={handleChange} required maxLength={14} className={inputClass} />
              <input name="phone" placeholder="Telefone" value={form.phone} onChange={handleChange} required maxLength={15} className={inputClass} />
            </div>
          </div>

          {/* Endereço */}
          <div className="bg-card rounded-2xl p-8 border border-border shadow-sm space-y-5">
            <h3 className="font-bold text-lg text-foreground font-sans flex items-center gap-2">
              <Truck className="w-5 h-5 text-primary" />
              Endereço de Entrega
            </h3>
            <div className="grid sm:grid-cols-3 gap-4">
              <input name="cep" placeholder="CEP" value={form.cep} onChange={handleChange} required maxLength={9} className={inputClass} />
              <input name="address" placeholder="Rua / Avenida" value={form.address} onChange={handleChange} required className={`sm:col-span-2 ${inputClass}`} />
            </div>
            <div className="grid sm:grid-cols-3 gap-4">
              <input name="number" placeholder="Número" value={form.number} onChange={handleChange} required className={inputClass} />
              <input name="complement" placeholder="Complemento" value={form.complement} onChange={handleChange} className={inputClass} />
              <input name="neighborhood" placeholder="Bairro" value={form.neighborhood} onChange={handleChange} required className={inputClass} />
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              <input name="city" placeholder="Cidade" value={form.city} onChange={handleChange} required className={inputClass} />
              <input name="state" placeholder="Estado (UF)" value={form.state} onChange={handleChange} required maxLength={2} className={inputClass} />
            </div>
          </div>

          {/* Frete */}
          <ShippingCalculator
            cep={form.cep}
            onCepChange={(cep) => {
              setForm((prev) => ({ ...prev, cep }));
              const cleanCep = cep.replace(/\D/g, "");
              if (cleanCep.length === 8) {
                fetch(`https://viacep.com.br/ws/${cleanCep}/json/`)
                  .then((res) => res.json())
                  .then((data) => {
                    if (!data.erro) {
                      setForm((prev) => ({
                        ...prev,
                        address: data.logradouro || prev.address,
                        neighborhood: data.bairro || prev.neighborhood,
                        city: data.localidade || prev.city,
                        state: data.uf || prev.state,
                      }));
                    }
                  })
                  .catch(() => {});
              }
            }}
            onSelect={setSelectedShipping}
            selectedShipping={selectedShipping}
          />

          {/* Resumo */}
          <div className="bg-card rounded-2xl p-8 border border-border shadow-sm space-y-4">
            <h3 className="font-bold text-lg text-foreground font-sans flex items-center gap-2">
              <CreditCard className="w-5 h-5 text-primary" />
              Resumo do Pedido
            </h3>
            <div className="flex justify-between text-foreground">
              <span>Shampoo Piocepse 200ml</span>
              <span>R$ {productPrice.toFixed(2).replace(".", ",")}</span>
            </div>
            <div className="flex justify-between text-foreground">
              <span>Frete</span>
              <span>{selectedShipping ? `R$ ${selectedShipping.price.toFixed(2).replace(".", ",")}` : "Calcule acima"}</span>
            </div>
            <div className="border-t border-border pt-4 flex justify-between font-extrabold text-xl text-foreground">
              <span>Total</span>
              <span className="text-primary">R$ {total.toFixed(2).replace(".", ",")}</span>
            </div>
          </div>

          {/* CTA */}
          <motion.button
            type="submit"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="w-full py-5 rounded-2xl text-lg font-extrabold shadow-2xl shadow-primary/20 text-primary-foreground transition-all"
            style={{ background: "var(--gradient-accent)" }}
          >
            FINALIZAR COMPRA
          </motion.button>

          <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
            <ShieldCheck className="w-4 h-4" />
            Pagamento 100% seguro via Mercado Pago
          </div>
        </motion.form>
      </div>
    </section>
  );
};

export default CheckoutSection;
