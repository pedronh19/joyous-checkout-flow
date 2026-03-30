import { useState } from "react";
import { ShieldCheck, Lock, Truck } from "lucide-react";
import ShippingCalculator from "./ShippingCalculator";

const CheckoutSection = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    cpf: "",
    phone: "",
    cep: "",
    address: "",
    number: "",
    complement: "",
    neighborhood: "",
    city: "",
    state: "",
  });

  const [selectedShipping, setSelectedShipping] = useState<{
    name: string;
    price: number;
    days: number;
  } | null>(null);

  const productPrice = 197;
  const total = productPrice + (selectedShipping?.price ?? 0);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: integrar Mercado Pago
    alert("Integração com Mercado Pago será configurada em breve!");
  };

  return (
    <section id="checkout" className="py-16 bg-secondary/30">
      <div className="container mx-auto px-4 max-w-2xl">
        <h2 className="text-3xl md:text-4xl font-serif text-center mb-2 text-foreground">
          Finalize Sua Compra
        </h2>
        <p className="text-center text-muted-foreground mb-10">
          Preencha seus dados para concluir o pedido
        </p>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Dados Pessoais */}
          <div className="bg-card rounded-xl p-6 border border-border shadow-sm space-y-4">
            <h3 className="font-semibold text-lg text-foreground font-sans flex items-center gap-2">
              <Lock className="w-5 h-5 text-primary" />
              Dados Pessoais
            </h3>
            <div className="grid sm:grid-cols-2 gap-4">
              <input
                name="name"
                placeholder="Nome completo"
                value={form.name}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 rounded-lg border border-input bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
              />
              <input
                name="email"
                type="email"
                placeholder="E-mail"
                value={form.email}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 rounded-lg border border-input bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
              />
              <input
                name="cpf"
                placeholder="CPF"
                value={form.cpf}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 rounded-lg border border-input bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
              />
              <input
                name="phone"
                placeholder="Telefone"
                value={form.phone}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 rounded-lg border border-input bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
              />
            </div>
          </div>

          {/* Endereço */}
          <div className="bg-card rounded-xl p-6 border border-border shadow-sm space-y-4">
            <h3 className="font-semibold text-lg text-foreground font-sans flex items-center gap-2">
              <Truck className="w-5 h-5 text-primary" />
              Endereço de Entrega
            </h3>
            <div className="grid sm:grid-cols-3 gap-4">
              <input
                name="cep"
                placeholder="CEP"
                value={form.cep}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 rounded-lg border border-input bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
              />
              <input
                name="address"
                placeholder="Rua / Avenida"
                value={form.address}
                onChange={handleChange}
                required
                className="sm:col-span-2 w-full px-4 py-3 rounded-lg border border-input bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
              />
            </div>
            <div className="grid sm:grid-cols-3 gap-4">
              <input
                name="number"
                placeholder="Número"
                value={form.number}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 rounded-lg border border-input bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
              />
              <input
                name="complement"
                placeholder="Complemento"
                value={form.complement}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-lg border border-input bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
              />
              <input
                name="neighborhood"
                placeholder="Bairro"
                value={form.neighborhood}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 rounded-lg border border-input bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
              />
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              <input
                name="city"
                placeholder="Cidade"
                value={form.city}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 rounded-lg border border-input bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
              />
              <input
                name="state"
                placeholder="Estado (UF)"
                value={form.state}
                onChange={handleChange}
                required
                maxLength={2}
                className="w-full px-4 py-3 rounded-lg border border-input bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
              />
            </div>
          </div>

          {/* Frete */}
          <ShippingCalculator
            cep={form.cep}
            onSelect={setSelectedShipping}
            selectedShipping={selectedShipping}
          />

          {/* Resumo */}
          <div className="bg-card rounded-xl p-6 border border-border shadow-sm space-y-3">
            <h3 className="font-semibold text-lg text-foreground font-sans">
              Resumo do Pedido
            </h3>
            <div className="flex justify-between text-foreground">
              <span>Produto</span>
              <span>R$ {productPrice.toFixed(2).replace(".", ",")}</span>
            </div>
            <div className="flex justify-between text-foreground">
              <span>Frete</span>
              <span>
                {selectedShipping
                  ? `R$ ${selectedShipping.price.toFixed(2).replace(".", ",")}`
                  : "Calcule acima"}
              </span>
            </div>
            <div className="border-t border-border pt-3 flex justify-between font-bold text-lg text-foreground">
              <span>Total</span>
              <span className="text-primary">
                R$ {total.toFixed(2).replace(".", ",")}
              </span>
            </div>
          </div>

          {/* CTA */}
          <button
            type="submit"
            className="w-full bg-primary text-primary-foreground py-4 rounded-xl text-lg font-bold shadow-lg hover:opacity-90 transition-opacity"
          >
            FINALIZAR COMPRA
          </button>

          <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
            <ShieldCheck className="w-4 h-4" />
            Pagamento 100% seguro via Mercado Pago
          </div>
        </form>
      </div>
    </section>
  );
};

export default CheckoutSection;
