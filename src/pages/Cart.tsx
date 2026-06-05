import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { 
  ShoppingBag, Trash2, Minus, Plus, ArrowRight, ShieldCheck, 
  Truck, CreditCard, Lock, CheckCircle2, ChevronRight, Loader2 
} from "lucide-react";
import { useCart } from "@/hooks/useCart";
import { maskCEP, maskCPF, maskPhone } from "@/lib/masks";
import ShippingCalculator from "@/components/ShippingCalculator";
import productImage from "@/assets/product-hero.png";
import InstitutionalLayout from "@/components/InstitutionalLayout";

type CheckoutStep = "bag" | "identification" | "payment" | "success";

const CartPage = () => {
  const navigate = useNavigate();
  const { items, updateQuantity, removeItem, subtotal, clearCart } = useCart();
  const [step, setStep] = useState<CheckoutStep>("bag");
  const [orderNumber, setOrderNumber] = useState<number | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  
  const [form, setForm] = useState({
    name: "", email: "", cpf: "", phone: "",
    cep: "", address: "", number: "", complement: "",
    neighborhood: "", city: "", state: "",
  });

  const [selectedShipping, setSelectedShipping] = useState<{
    name: string; price: number; days: number;
  } | null>(null);

  const shippingCost = selectedShipping?.price ?? 0;
  const total = subtotal + shippingCost;

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [step]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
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

  const goToIdentification = () => {
    if (items.length === 0) return;
    setStep("identification");
  };

  const goToPayment = (e: React.FormEvent) => {
    e.preventDefault();
    setStep("payment");
  };

  const handleFinalize = () => {
    setIsProcessing(true);
    // Simulating internal payment processing
    setTimeout(() => {
      const randomOrder = Math.floor(Math.random() * 1000) + 10;
      setOrderNumber(randomOrder);
      setStep("success");
      clearCart();
      setIsProcessing(false);
    }, 2000);
  };

  const inputClass = "w-full px-4 py-4 rounded-none border border-black bg-white text-black placeholder:text-gray-400 focus:outline-none focus:ring-1 focus:ring-black transition-all text-base";
  const labelClass = "text-xs uppercase text-gray-500 font-bold mb-1 block";

  if (step === "success") {
    return (
      <InstitutionalLayout>
        <div className="min-h-[70vh] flex flex-col items-center justify-center px-6 py-20 text-center">
          <div className="w-24 h-24 bg-green-50 rounded-full flex items-center justify-center mb-8">
            <CheckCircle2 className="w-12 h-12 text-green-500" />
          </div>
          <h1 className="text-4xl font-extrabold text-black uppercase tracking-tighter mb-4">
            Obrigado pela sua compra!
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-lg">
            Seu pedido foi recebido e já estamos preparando tudo com muito carinho.
          </p>
          <div className="bg-black text-white px-10 py-6 inline-block mb-10">
            <p className="text-sm uppercase tracking-widest opacity-70 mb-1">Código do pedido</p>
            <p className="text-3xl font-bold">#{orderNumber}</p>
          </div>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link 
              to="/" 
              className="px-10 py-5 bg-black text-white font-bold uppercase tracking-widest hover:bg-gray-800 transition-colors"
            >
              Voltar para a Home
            </Link>
            <Link 
              to="/vendas" 
              className="px-10 py-5 border border-black text-black font-bold uppercase tracking-widest hover:bg-gray-50 transition-colors"
            >
              Continuar Comprando
            </Link>
          </div>
        </div>
      </InstitutionalLayout>
    );
  }

  return (
    <InstitutionalLayout>
      <div className="bg-white min-h-screen pb-20">
        {/* Checkout Header / Stepper */}
        <div className="max-w-7xl mx-auto px-6 pt-10 pb-6 border-b border-gray-100 mb-10">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <h1 className="text-3xl font-extrabold text-black uppercase tracking-tighter">
              {step === "bag" ? "Sua Sacola" : "Finalizar Compra"}
            </h1>
            
            <div className="flex items-center gap-4 text-xs font-bold uppercase tracking-widest">
              <button 
                onClick={() => setStep("bag")}
                className={`flex items-center gap-2 ${step === "bag" ? "text-black" : "text-gray-300"}`}
              >
                <span className={`w-6 h-6 rounded-full flex items-center justify-center border-2 ${step === "bag" ? "border-black bg-black text-white" : "border-gray-300"}`}>1</span>
                Sacola
              </button>
              <ChevronRight className="w-4 h-4 text-gray-200" />
              <button 
                onClick={() => items.length > 0 && setStep("identification")}
                disabled={items.length === 0}
                className={`flex items-center gap-2 ${step === "identification" ? "text-black" : "text-gray-300"}`}
              >
                <span className={`w-6 h-6 rounded-full flex items-center justify-center border-2 ${step === "identification" ? "border-black bg-black text-white" : "border-gray-300"}`}>2</span>
                Identificação
              </button>
              <ChevronRight className="w-4 h-4 text-gray-200" />
              <button 
                disabled={step === "bag" || items.length === 0}
                className={`flex items-center gap-2 ${step === "payment" ? "text-black" : "text-gray-300"}`}
              >
                <span className={`w-6 h-6 rounded-full flex items-center justify-center border-2 ${step === "payment" ? "border-black bg-black text-white" : "border-gray-300"}`}>3</span>
                Pagamento
              </button>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col lg:flex-row gap-16">
            
            {/* Main Content Area */}
            <div className="flex-1">
              
              {/* Step 1: BAG */}
              {step === "bag" && (
                <div className="space-y-10">
                  {items.length === 0 ? (
                    <div className="text-center py-20 border-2 border-dashed border-gray-100">
                      <ShoppingBag className="w-16 h-16 mx-auto text-gray-200 mb-4" />
                      <p className="text-xl text-gray-400 font-medium mb-8">Sua sacola está vazia</p>
                      <Link 
                        to="/vendas" 
                        className="inline-block px-10 py-5 bg-black text-white font-bold uppercase tracking-widest hover:bg-gray-800 transition-colors"
                      >
                        Ver Produtos
                      </Link>
                    </div>
                  ) : (
                    <div className="space-y-8">
                      {items.map((item) => (
                        <div key={item.id} className="flex flex-col sm:flex-row gap-8 pb-8 border-b border-gray-100 last:border-0">
                          <div className="w-full sm:w-48 h-48 bg-[#F5F5F5] flex-shrink-0">
                            <img src={productImage} alt={item.name} className="w-full h-full object-cover" />
                          </div>
                          <div className="flex-1 flex flex-col justify-between py-2">
                            <div className="flex justify-between items-start">
                              <div>
                                <h3 className="text-xl font-bold text-black uppercase tracking-tight mb-1">{item.name}</h3>
                                <p className="text-gray-500 font-medium">Shampoo Natural</p>
                              </div>
                              <p className="text-xl font-bold text-black">
                                R$ {(item.price * item.quantity).toFixed(2).replace(".", ",")}
                              </p>
                            </div>
                            
                            <div className="flex items-center justify-between mt-8">
                              <div className="flex items-center border border-black">
                                <button 
                                  onClick={() => updateQuantity(item.id, -1)}
                                  className="p-3 hover:bg-gray-100 transition-colors"
                                >
                                  <Minus className="w-4 h-4" />
                                </button>
                                <span className="px-6 font-bold">{item.quantity}</span>
                                <button 
                                  onClick={() => updateQuantity(item.id, 1)}
                                  className="p-3 hover:bg-gray-100 transition-colors"
                                >
                                  <Plus className="w-4 h-4" />
                                </button>
                              </div>
                              <button 
                                onClick={() => removeItem(item.id)}
                                className="text-gray-400 hover:text-black transition-colors"
                              >
                                <Trash2 className="w-6 h-6" />
                              </button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* Step 2: IDENTIFICATION */}
              {step === "identification" && (
                <form id="checkout-form" onSubmit={goToPayment} className="space-y-12">
                  <div className="space-y-8">
                    <h2 className="text-2xl font-extrabold text-black uppercase tracking-tight border-b-2 border-black pb-2">
                      Dados Pessoais
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className={labelClass}>Nome Completo</label>
                        <input name="name" value={form.name} onChange={handleInputChange} required className={inputClass} />
                      </div>
                      <div>
                        <label className={labelClass}>E-mail</label>
                        <input name="email" type="email" value={form.email} onChange={handleInputChange} required className={inputClass} />
                      </div>
                      <div>
                        <label className={labelClass}>CPF</label>
                        <input name="cpf" value={form.cpf} onChange={handleInputChange} required className={inputClass} maxLength={14} />
                      </div>
                      <div>
                        <label className={labelClass}>Telefone</label>
                        <input name="phone" value={form.phone} onChange={handleInputChange} required className={inputClass} maxLength={15} />
                      </div>
                    </div>
                  </div>

                  <div className="space-y-8">
                    <h2 className="text-2xl font-extrabold text-black uppercase tracking-tight border-b-2 border-black pb-2">
                      Endereço de Entrega
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      <div>
                        <label className={labelClass}>CEP</label>
                        <input name="cep" value={form.cep} onChange={handleInputChange} required className={inputClass} maxLength={9} />
                      </div>
                      <div className="md:col-span-2">
                        <label className={labelClass}>Endereço</label>
                        <input name="address" value={form.address} onChange={handleInputChange} required className={inputClass} />
                      </div>
                      <div>
                        <label className={labelClass}>Número</label>
                        <input name="number" value={form.number} onChange={handleInputChange} required className={inputClass} />
                      </div>
                      <div>
                        <label className={labelClass}>Complemento</label>
                        <input name="complement" value={form.complement} onChange={handleInputChange} className={inputClass} />
                      </div>
                      <div>
                        <label className={labelClass}>Bairro</label>
                        <input name="neighborhood" value={form.neighborhood} onChange={handleInputChange} required className={inputClass} />
                      </div>
                      <div className="md:col-span-2">
                        <label className={labelClass}>Cidade</label>
                        <input name="city" value={form.city} onChange={handleInputChange} required className={inputClass} />
                      </div>
                      <div>
                        <label className={labelClass}>Estado (UF)</label>
                        <input name="state" value={form.state} onChange={handleInputChange} required maxLength={2} className={inputClass} />
                      </div>
                    </div>
                  </div>

                  <div className="space-y-8">
                    <h2 className="text-2xl font-extrabold text-black uppercase tracking-tight border-b-2 border-black pb-2">
                      Entrega
                    </h2>
                    <ShippingCalculator 
                      cep={form.cep}
                      onSelect={setSelectedShipping}
                      selectedShipping={selectedShipping}
                      onCepChange={(cep) => setForm(f => ({ ...f, cep }))}
                    />
                  </div>
                </form>
              )}

              {/* Step 3: PAYMENT */}
              {step === "payment" && (
                <div className="space-y-12">
                  <div className="space-y-8">
                    <h2 className="text-2xl font-extrabold text-black uppercase tracking-tight border-b-2 border-black pb-2">
                      Pagamento
                    </h2>
                    <div className="space-y-4">
                      <div className="p-6 border-2 border-black flex items-center justify-between cursor-pointer bg-gray-50">
                        <div className="flex items-center gap-4">
                          <CreditCard className="w-6 h-6" />
                          <span className="font-bold uppercase tracking-widest">Cartão de Crédito / Pix</span>
                        </div>
                        <div className="w-6 h-6 rounded-full border-2 border-black flex items-center justify-center">
                          <div className="w-3 h-3 bg-black rounded-full" />
                        </div>
                      </div>
                      <p className="text-sm text-gray-500 italic">
                        Processamento interno seguro e criptografado.
                      </p>
                    </div>
                  </div>
                  
                  <div className="p-8 bg-gray-50 space-y-4">
                    <h3 className="font-bold uppercase tracking-widest text-sm">Resumo do Envio</h3>
                    <p className="text-sm">
                      {form.name}<br />
                      {form.address}, {form.number} {form.complement}<br />
                      {form.neighborhood} - {form.city}, {form.state}<br />
                      CEP: {form.cep}
                    </p>
                    <button 
                      onClick={() => setStep("identification")}
                      className="text-xs font-bold uppercase underline underline-offset-4 hover:text-gray-600"
                    >
                      Alterar Endereço
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Order Summary Sidebar */}
            <div className="w-full lg:w-[450px]">
              <div className="sticky top-10 space-y-8 p-8 border border-gray-100 bg-white shadow-sm">
                <h2 className="text-2xl font-extrabold text-black uppercase tracking-tighter">Resumo do Pedido</h2>
                
                <div className="space-y-4 text-base">
                  <div className="flex justify-between">
                    <span className="text-gray-500">Subtotal</span>
                    <span className="font-bold">R$ {subtotal.toFixed(2).replace(".", ",")}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Frete</span>
                    <span className="font-bold">
                      {selectedShipping ? `R$ ${shippingCost.toFixed(2).replace(".", ",")}` : "Calculado no próximo passo"}
                    </span>
                  </div>
                  <div className="pt-4 border-t-2 border-black flex justify-between text-2xl font-extrabold">
                    <span>Total</span>
                    <span>R$ {total.toFixed(2).replace(".", ",")}</span>
                  </div>
                </div>

                {step === "bag" && (
                  <button 
                    onClick={goToIdentification}
                    disabled={items.length === 0}
                    className="w-full py-6 bg-black text-white font-extrabold uppercase tracking-widest hover:bg-gray-800 transition-all flex items-center justify-center gap-3 disabled:opacity-50"
                  >
                    Ir para Identificação
                    <ArrowRight className="w-5 h-5" />
                  </button>
                )}

                {step === "identification" && (
                  <button 
                    form="checkout-form"
                    type="submit"
                    className="w-full py-6 bg-black text-white font-extrabold uppercase tracking-widest hover:bg-gray-800 transition-all flex items-center justify-center gap-3"
                  >
                    Ir para Pagamento
                    <ArrowRight className="w-5 h-5" />
                  </button>
                )}

                {step === "payment" && (
                  <button 
                    onClick={handleFinalize}
                    disabled={isProcessing}
                    className="w-full py-6 bg-black text-white font-extrabold uppercase tracking-widest hover:bg-gray-800 transition-all flex items-center justify-center gap-3 disabled:opacity-50"
                  >
                    {isProcessing ? (
                      <>
                        <Loader2 className="w-5 h-5 animate-spin" />
                        Processando...
                      </>
                    ) : (
                      <>
                        Finalizar Pedido
                        <CheckCircle2 className="w-5 h-5" />
                      </>
                    )}
                  </button>
                )}

                <div className="pt-8 border-t border-gray-100 space-y-4">
                  <div className="flex items-center gap-3 text-xs font-bold uppercase text-gray-400">
                    <ShieldCheck className="w-5 h-5" />
                    <span>Compra 100% Segura</span>
                  </div>
                  <div className="flex items-center gap-3 text-xs font-bold uppercase text-gray-400">
                    <Lock className="w-5 h-5" />
                    <span>Dados Criptografados</span>
                  </div>
                  <div className="flex items-center gap-3 text-xs font-bold uppercase text-gray-400">
                    <Truck className="w-5 h-5" />
                    <span>Entrega Nacional</span>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </InstitutionalLayout>
  );
};

export default CartPage;
