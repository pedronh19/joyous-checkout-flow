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
    "w-full px-4 py-4 rounded-none border border-black bg-white text-black placeholder:text-gray-400 focus:outline-none focus:ring-1 focus:ring-black transition-all text-base";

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
            <div className="flex items-center justify-between px-6 py-6 border-b border-gray-100 bg-white">
              <div className="flex items-center gap-4">
                {step === "checkout" && (
                  <button
                    onClick={() => setStep("cart")}
                    className="text-black hover:opacity-60 transition-opacity"
                  >
                    <ArrowRight className="w-6 h-6 rotate-180" />
                  </button>
                )}
                <h2 className="text-2xl font-medium text-black uppercase tracking-tight">
                  {step === "cart" ? "Sua Sacola" : "Checkout"}
                </h2>
              </div>
              <button onClick={onClose} className="p-2 hover:opacity-60 transition-opacity">
                <X className="w-6 h-6 text-black" />
              </button>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto">
              {step === "cart" ? (
                <div className="p-6 md:p-10 space-y-8">
                  {items.length === 0 ? (
                    <div className="text-center py-20 space-y-4">
                      <ShoppingBag className="w-20 h-20 mx-auto text-gray-200" />
                      <p className="text-xl text-gray-400 font-medium">Sua sacola está vazia</p>
                    </div>
                  ) : (
                    <>
                      {/* Items */}
                      <div className="space-y-10">
                        {items.map((item) => (
                          <div key={item.id} className="flex gap-6 pb-10 border-b border-gray-100 last:border-0">
                            <div className="w-32 h-32 md:w-40 md:h-40 bg-[#F5F5F5] flex items-center justify-center flex-shrink-0 overflow-hidden">
                              <img src={productImage} alt={item.name} className="w-full h-full object-cover" />
                            </div>
                            <div className="flex-1 flex flex-col justify-between">
                              <div className="flex justify-between items-start">
                                <div>
                                  <h3 className="text-lg font-medium text-black">{item.name}</h3>
                                  <p className="text-gray-500 text-sm mt-1">Quantidade: {item.quantity}</p>
                                </div>
                                <div className="text-right">
                                  <span className="text-lg font-medium text-black">
                                    R$ {item.price.toFixed(2).replace(".", ",")}
                                  </span>
                                  {item.originalPrice > item.price && (
                                    <div className="text-gray-400 line-through text-sm">
                                      R$ {item.originalPrice.toFixed(2).replace(".", ",")}
                                    </div>
                                  )}
                                </div>
                              </div>

                              <div className="flex items-center gap-6 mt-4">
                                <div className="flex items-center border border-gray-200">
                                  <button
                                    onClick={() => updateQuantity(item.id, -1)}
                                    className="p-2 hover:bg-gray-100 transition-colors"
                                  >
                                    <Minus className="w-4 h-4 text-black" />
                                  </button>
                                  <span className="px-4 text-base font-medium text-black">
                                    {item.quantity}
                                  </span>
                                  <button
                                    onClick={() => updateQuantity(item.id, 1)}
                                    className="p-2 hover:bg-gray-100 transition-colors"
                                  >
                                    <Plus className="w-4 h-4 text-black" />
                                  </button>
                                </div>
                                <button
                                  onClick={() => removeItem(item.id)}
                                  className="text-gray-400 hover:text-black underline underline-offset-4 text-sm transition-colors"
                                >
                                  Remover
                                </button>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>

                      {/* Savings badge */}
                      {savings > 0 && (
                        <div className="p-4 bg-green-50 text-green-700 text-sm font-medium flex items-center gap-2">
                          <Tag className="w-4 h-4" />
                          <span>Você está economizando R$ {savings.toFixed(2).replace(".", ",")}!</span>
                        </div>
                      )}
                    </>
                  )}
                </div>
              ) : (
                <div className="flex flex-col lg:flex-row h-full">
                  {/* Checkout form - Left side */}
                  <form onSubmit={handleSubmit} className="flex-1 p-6 md:p-10 space-y-12 overflow-y-auto lg:border-r border-gray-100">
                    {/* Dados Pessoais */}
                    <div className="space-y-6">
                      <h3 className="text-xl font-medium text-black uppercase tracking-tight border-b border-black pb-2">
                        Como podemos te encontrar?
                      </h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-1">
                          <label className="text-xs uppercase text-gray-500 font-bold">Nome completo</label>
                          <input name="name" value={form.name} onChange={handleChange} required className={inputClass} />
                        </div>
                        <div className="space-y-1">
                          <label className="text-xs uppercase text-gray-500 font-bold">E-mail</label>
                          <input name="email" type="email" value={form.email} onChange={handleChange} required className={inputClass} />
                        </div>
                        <div className="space-y-1">
                          <label className="text-xs uppercase text-gray-500 font-bold">CPF</label>
                          <input name="cpf" value={form.cpf} onChange={handleChange} required maxLength={14} className={inputClass} />
                        </div>
                        <div className="space-y-1">
                          <label className="text-xs uppercase text-gray-500 font-bold">Telefone</label>
                          <input name="phone" value={form.phone} onChange={handleChange} required maxLength={15} className={inputClass} />
                        </div>
                      </div>
                    </div>

                    {/* Endereço */}
                    <div className="space-y-6">
                      <h3 className="text-xl font-medium text-black uppercase tracking-tight border-b border-black pb-2">
                        Para onde enviamos seu pedido?
                      </h3>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div className="space-y-1">
                          <label className="text-xs uppercase text-gray-500 font-bold">CEP</label>
                          <input name="cep" value={form.cep} onChange={handleChange} required maxLength={9} className={inputClass} />
                        </div>
                        <div className="md:col-span-2 space-y-1">
                          <label className="text-xs uppercase text-gray-500 font-bold">Endereço</label>
                          <input name="address" value={form.address} onChange={handleChange} required className={inputClass} />
                        </div>
                      </div>
                      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                        <div className="space-y-1">
                          <label className="text-xs uppercase text-gray-500 font-bold">Número</label>
                          <input name="number" value={form.number} onChange={handleChange} required className={inputClass} />
                        </div>
                        <div className="space-y-1">
                          <label className="text-xs uppercase text-gray-500 font-bold">Complemento</label>
                          <input name="complement" value={form.complement} onChange={handleChange} className={inputClass} />
                        </div>
                        <div className="col-span-2 md:col-span-1 space-y-1">
                          <label className="text-xs uppercase text-gray-500 font-bold">Bairro</label>
                          <input name="neighborhood" value={form.neighborhood} onChange={handleChange} required className={inputClass} />
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-1">
                          <label className="text-xs uppercase text-gray-500 font-bold">Cidade</label>
                          <input name="city" value={form.city} onChange={handleChange} required className={inputClass} />
                        </div>
                        <div className="space-y-1">
                          <label className="text-xs uppercase text-gray-500 font-bold">Estado (UF)</label>
                          <input name="state" value={form.state} onChange={handleChange} required maxLength={2} className={inputClass} />
                        </div>
                      </div>
                    </div>

                    {/* Frete */}
                    <div className="space-y-6">
                      <h3 className="text-xl font-medium text-black uppercase tracking-tight border-b border-black pb-2">
                        Opções de entrega
                      </h3>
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
                    </div>
                    <div className="lg:hidden pb-10">
                      <div className="p-6 bg-gray-50 border-t border-gray-100">
                        <div className="flex justify-between text-base mb-4">
                          <span className="text-gray-500">Total</span>
                          <span className="text-black font-bold">R$ {total.toFixed(2).replace(".", ",")}</span>
                        </div>
                        <button
                          onClick={handleSubmit}
                          disabled={isProcessing}
                          className="w-full py-5 bg-black text-white text-base font-bold uppercase tracking-widest hover:bg-gray-800 transition-colors disabled:opacity-50"
                        >
                          {isProcessing ? "Processando..." : "Finalizar Pedido"}
                        </button>
                      </div>
                    </div>
                  </form>

                  {/* Summary - Right side (Desktop) */}
                  <div className="hidden lg:block w-[380px] p-10 bg-white">
                    <div className="sticky top-0 space-y-8">
                      <h3 className="text-xl font-medium text-black uppercase tracking-tight">
                        Resumo
                      </h3>
                      
                      <div className="space-y-4">
                        <div className="flex justify-between text-base">
                          <span className="text-gray-500">Subtotal</span>
                          <span className="text-black font-medium">R$ {subtotal.toFixed(2).replace(".", ",")}</span>
                        </div>
                        <div className="flex justify-between text-base">
                          <span className="text-gray-500">Frete estimado</span>
                          <span className="text-black font-medium">
                            {selectedShipping ? `R$ ${shippingCost.toFixed(2).replace(".", ",")}` : "--"}
                          </span>
                        </div>
                        <div className="pt-4 border-t border-gray-100 flex justify-between text-lg font-bold">
                          <span className="text-black">Total</span>
                          <span className="text-black">R$ {total.toFixed(2).replace(".", ",")}</span>
                        </div>
                      </div>

                      <div className="space-y-4">
                        {items.map(item => (
                          <div key={item.id} className="flex gap-4">
                            <div className="w-16 h-16 bg-[#F5F5F5] flex-shrink-0">
                               <img src={productImage} alt={item.name} className="w-full h-full object-cover" />
                            </div>
                            <div className="text-sm">
                              <p className="font-medium text-black">{item.name}</p>
                              <p className="text-gray-500">Qtd {item.quantity}</p>
                              <p className="text-black font-medium mt-1">R$ {(item.price * item.quantity).toFixed(2).replace(".", ",")}</p>
                            </div>
                          </div>
                        ))}
                      </div>

                      <button
                        onClick={handleSubmit}
                        disabled={isProcessing}
                        className="w-full py-5 bg-black text-white text-base font-bold uppercase tracking-widest hover:bg-gray-800 transition-colors disabled:opacity-50"
                      >
                        {isProcessing ? "Processando..." : "Finalizar Pedido"}
                      </button>

                      <div className="flex flex-col items-center gap-3 pt-6 border-t border-gray-100">
                        <div className="flex items-center gap-2 text-xs text-gray-400 font-medium">
                          <ShieldCheck className="w-4 h-4" />
                          Pagamento 100% seguro via Mercado Pago
                        </div>
                        <div className="flex gap-4 opacity-30 grayscale">
                          <CreditCard className="w-6 h-6" />
                          <Lock className="w-6 h-6" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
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
