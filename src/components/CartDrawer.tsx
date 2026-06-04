import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X, Minus, Plus, Trash2, ShieldCheck, Truck, CreditCard, Lock,
  ShoppingBag, ArrowRight, Tag, Loader2
} from "lucide-react";
import productImage from "@/assets/product-hero.png";
import ShippingCalculator from "./ShippingCalculator";
import { supabase } from "@/integrations/supabase/client";
import { maskCEP, maskCPF, maskPhone } from "@/lib/masks";

interface CartItem {
  id: string;
  name: string;
  price: number;
  originalPrice: number;
  image: string;
  quantity: number;
}

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  addToCart?: boolean;
}

const PRODUCT: CartItem = {
  id: "shampoo-piocepse",
  name: "Shampoo Piocepse 200ml",
  price: 29.90,
  originalPrice: 45.00,
  image: "",
  quantity: 1,
};

const CartDrawer = ({ isOpen, onClose, addToCart }: CartDrawerProps) => {
  const [items, setItems] = useState<CartItem[]>([]);
  const [step, setStep] = useState<"cart" | "checkout">("cart");
  const [lastAddToCart, setLastAddToCart] = useState(false);

  // Whenever addToCart toggles to true (drawer opens via buy button), ensure product is in cart
  if (addToCart && !lastAddToCart) {
    const existing = items.find(i => i.id === PRODUCT.id);
    if (!existing) {
      setItems([{ ...PRODUCT }]);
    } else {
      setItems(items.map(i => i.id === PRODUCT.id ? { ...i, quantity: i.quantity + 1 } : i));
    }
    setStep("cart");
  }
  if (addToCart !== lastAddToCart) {
    setLastAddToCart(!!addToCart);
  }

  useEffect(() => {
    if (isOpen) {
      document.documentElement.setAttribute("data-cart-open", "true");
    } else {
      document.documentElement.removeAttribute("data-cart-open");
    }
    return () => {
      document.documentElement.removeAttribute("data-cart-open");
    };
  }, [isOpen]);
  const [form, setForm] = useState({
    name: "", email: "", cpf: "", phone: "",
    cep: "", address: "", number: "", complement: "",
    neighborhood: "", city: "", state: "",
  });
  const [selectedShipping, setSelectedShipping] = useState<{
    name: string; price: number; days: number;
  } | null>(null);

  const updateQuantity = (id: string, delta: number) => {
    setItems(prev =>
      prev.map(item =>
        item.id === id
          ? { ...item, quantity: Math.max(0, item.quantity + delta) }
          : item
      ).filter(item => item.quantity > 0)
    );
  };

  const removeItem = (id: string) => {
    setItems(prev => prev.filter(item => item.id !== id));
  };

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const savings = items.reduce((sum, item) => sum + (item.originalPrice - item.price) * item.quantity, 0);
  const shippingCost = selectedShipping?.price ?? 0;
  const total = subtotal + shippingCost;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    let masked = value;
    if (name === "cep") masked = maskCEP(value);
    else if (name === "cpf") masked = maskCPF(value);
    else if (name === "phone") masked = maskPhone(value);
    setForm((prev) => ({ ...prev, [name]: masked }));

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

  const [isProcessing, setIsProcessing] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);

    try {
      const { data, error } = await supabase.functions.invoke('create-preference', {
        body: {
          items: items.map(item => ({
            id: item.id,
            name: item.name,
            price: item.price,
            quantity: item.quantity,
          })),
          payer: {
            name: form.name,
            email: form.email,
            phone: form.phone,
            cpf: form.cpf,
          },
          shipping: selectedShipping ? {
            cost: selectedShipping.price,
            address: {
              zip_code: form.cep,
              street_name: form.address,
              street_number: form.number,
              neighborhood: form.neighborhood,
              city: form.city,
              state: form.state,
            },
          } : null,
        },
      });

      if (error) throw error;

      if (data?.init_point) {
        window.location.href = data.init_point;
      } else {
        throw new Error('URL de pagamento não recebida');
      }
    } catch (err: unknown) {
      console.error('Checkout error:', err);
      const message = err instanceof Error ? err.message : 'Erro desconhecido';
      alert(`Erro ao processar pagamento: ${message}`);
    } finally {
      setIsProcessing(false);
    }
  };

  const inputClass =
    "w-full px-4 py-3 rounded-xl border border-input bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent transition-all text-sm";

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-foreground/50 backdrop-blur-sm z-50"
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 300 }}
            className={`fixed right-0 top-0 bottom-0 bg-background z-50 shadow-2xl flex flex-col ${
              step === "checkout" ? "w-full lg:max-w-4xl" : "w-full max-w-lg"
            }`}
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-border">
              <div className="flex items-center gap-3">
                {step === "checkout" && (
                  <button
                    onClick={() => setStep("cart")}
                    className="text-muted-foreground hover:text-foreground transition-colors"
                  >
                    <ArrowRight className="w-5 h-5 rotate-180" />
                  </button>
                )}
                <h2 className="text-lg font-bold text-foreground font-sans">
                  {step === "cart" ? "Seu Carrinho" : "Finalizar Compra"}
                </h2>
              </div>
              <button onClick={onClose} className="p-2 rounded-lg hover:bg-muted transition-colors">
                <X className="w-5 h-5 text-muted-foreground" />
              </button>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto">
              {step === "cart" ? (
                <div className="p-6 space-y-6">
                  {items.length === 0 ? (
                    <div className="text-center py-16 space-y-4">
                      <ShoppingBag className="w-16 h-16 mx-auto text-muted-foreground/30" />
                      <p className="text-muted-foreground">Seu carrinho está vazio</p>
                    </div>
                  ) : (
                    <>
                      {/* Items */}
                      {items.map((item) => (
                        <div key={item.id} className="flex gap-4 p-4 rounded-2xl bg-card border border-border">
                          <div className="w-20 h-20 rounded-xl bg-secondary/50 flex items-center justify-center overflow-hidden flex-shrink-0">
                            <img src={productImage} alt={item.name} className="w-16 h-auto" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <h3 className="font-bold text-foreground text-sm">{item.name}</h3>
                            <div className="flex items-center gap-2 mt-1">
                              <span className="text-primary font-bold">
                                R$ {item.price.toFixed(2).replace(".", ",")}
                              </span>
                              <span className="text-muted-foreground line-through text-xs">
                                R$ {item.originalPrice.toFixed(2).replace(".", ",")}
                              </span>
                            </div>

                            <div className="flex items-center justify-between mt-3">
                              <div className="flex items-center gap-1 bg-secondary rounded-xl">
                                <button
                                  onClick={() => updateQuantity(item.id, -1)}
                                  className="p-2 hover:bg-muted rounded-l-xl transition-colors"
                                >
                                  <Minus className="w-3.5 h-3.5 text-foreground" />
                                </button>
                                <span className="px-4 text-sm font-bold text-foreground min-w-[2rem] text-center">
                                  {item.quantity}
                                </span>
                                <button
                                  onClick={() => updateQuantity(item.id, 1)}
                                  className="p-2 hover:bg-muted rounded-r-xl transition-colors"
                                >
                                  <Plus className="w-3.5 h-3.5 text-foreground" />
                                </button>
                              </div>
                              <button
                                onClick={() => removeItem(item.id)}
                                className="p-2 text-destructive/60 hover:text-destructive transition-colors"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </div>
                        </div>
                      ))}

                      {/* Savings badge */}
                      {savings > 0 && (
                        <div className="flex items-center gap-2 px-4 py-3 rounded-xl bg-success/10 border border-success/20">
                          <Tag className="w-4 h-4 text-success" />
                          <span className="text-sm font-semibold text-success">
                            Você está economizando R$ {savings.toFixed(2).replace(".", ",")}!
                          </span>
                        </div>
                      )}
                    </>
                  )}
                </div>
              ) : (
                /* Checkout form */
                <form onSubmit={handleSubmit} className="p-6 space-y-5">
                  {/* Dados Pessoais */}
                  <div className="space-y-4">
                    <h3 className="font-bold text-foreground text-sm flex items-center gap-2">
                      <Lock className="w-4 h-4 text-primary" />
                      Dados Pessoais
                    </h3>
                    <div className="grid grid-cols-2 gap-3">
                      <input name="name" placeholder="Nome completo" value={form.name} onChange={handleChange} required className={inputClass} />
                      <input name="email" type="email" placeholder="E-mail" value={form.email} onChange={handleChange} required className={inputClass} />
                      <input name="cpf" placeholder="CPF" value={form.cpf} onChange={handleChange} required maxLength={14} className={inputClass} />
                      <input name="phone" placeholder="Telefone" value={form.phone} onChange={handleChange} required maxLength={15} className={inputClass} />
                    </div>
                  </div>

                  {/* Endereço */}
                  <div className="space-y-4">
                    <h3 className="font-bold text-foreground text-sm flex items-center gap-2">
                      <Truck className="w-4 h-4 text-primary" />
                      Endereço de Entrega
                    </h3>
                    <div className="grid grid-cols-3 gap-3">
                      <input name="cep" placeholder="CEP" value={form.cep} onChange={handleChange} required maxLength={9} className={inputClass} />
                      <input name="address" placeholder="Rua / Avenida" value={form.address} onChange={handleChange} required className={`col-span-2 ${inputClass}`} />
                    </div>
                    <div className="grid grid-cols-3 gap-3">
                      <input name="number" placeholder="Número" value={form.number} onChange={handleChange} required className={inputClass} />
                      <input name="complement" placeholder="Complemento" value={form.complement} onChange={handleChange} className={inputClass} />
                      <input name="neighborhood" placeholder="Bairro" value={form.neighborhood} onChange={handleChange} required className={inputClass} />
                    </div>
                    <div className="grid grid-cols-2 gap-3">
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
                  <div className="space-y-3 p-4 rounded-xl bg-card border border-border">
                    <h3 className="font-bold text-foreground text-sm flex items-center gap-2">
                      <CreditCard className="w-4 h-4 text-primary" />
                      Resumo do Pedido
                    </h3>
                    {items.map(item => (
                      <div key={item.id} className="flex justify-between text-sm text-foreground">
                        <span>{item.name} x{item.quantity}</span>
                        <span>R$ {(item.price * item.quantity).toFixed(2).replace(".", ",")}</span>
                      </div>
                    ))}
                    <div className="flex justify-between text-sm text-foreground">
                      <span>Frete</span>
                      <span>{selectedShipping ? `R$ ${shippingCost.toFixed(2).replace(".", ",")}` : "Calcule acima"}</span>
                    </div>
                    <div className="border-t border-border pt-3 flex justify-between font-extrabold text-lg text-foreground">
                      <span>Total</span>
                      <span className="text-primary">R$ {total.toFixed(2).replace(".", ",")}</span>
                    </div>
                  </div>

                  <motion.button
                    type="submit"
                    disabled={isProcessing}
                    whileHover={{ scale: isProcessing ? 1 : 1.02 }}
                    whileTap={{ scale: isProcessing ? 1 : 0.98 }}
                    className="w-full py-4 rounded-2xl text-base font-extrabold shadow-xl shadow-primary/20 text-primary-foreground transition-all disabled:opacity-70 flex items-center justify-center gap-2"
                    style={{ background: "var(--gradient-accent)" }}
                  >
                    {isProcessing ? (
                      <>
                        <Loader2 className="w-5 h-5 animate-spin" />
                        PROCESSANDO...
                      </>
                    ) : (
                      "FINALIZAR COMPRA"
                    )}
                  </motion.button>

                  <div className="flex items-center justify-center gap-2 text-xs text-muted-foreground">
                    <ShieldCheck className="w-4 h-4" />
                    Pagamento 100% seguro via Mercado Pago
                  </div>
                </form>
              )}
            </div>

            {/* Footer — only in cart step */}
            {step === "cart" && items.length > 0 && (
              <div className="border-t border-border p-6 space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between text-sm text-muted-foreground">
                    <span>Subtotal</span>
                    <span>R$ {subtotal.toFixed(2).replace(".", ",")}</span>
                  </div>
                  <div className="flex justify-between font-bold text-lg text-foreground">
                    <span>Total</span>
                    <span className="text-primary">R$ {subtotal.toFixed(2).replace(".", ",")}</span>
                  </div>
                </div>

                <motion.button
                  onClick={() => setStep("checkout")}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full py-4 rounded-2xl text-base font-extrabold shadow-xl text-primary-foreground flex items-center justify-center gap-3 transition-all"
                  style={{ background: "var(--gradient-gold)" }}
                >
                  <span className="text-foreground uppercase tracking-wide">Ir para Checkout</span>
                  <ArrowRight className="w-5 h-5 text-foreground" />
                </motion.button>

                <div className="flex items-center justify-center gap-4 text-xs text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5" /> Compra Segura
                  </div>
                  <div className="flex items-center gap-1">
                    <Truck className="w-3.5 h-3.5" /> Entrega Nacional
                  </div>
                </div>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default CartDrawer;
