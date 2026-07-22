import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { 
  ShoppingBag, Trash2, Minus, Plus, ArrowRight, ShieldCheck, 
  Truck, CreditCard, Lock, CheckCircle2, ChevronRight, Loader2,
  Calendar, User, CreditCard as CardIcon, QrCode
} from "lucide-react";
import { useCart } from "@/hooks/useCart";
import { maskCEP, maskCPF, maskPhone, maskCardNumber, maskCardExpiry, maskCVC } from "@/lib/masks";
import ShippingCalculator from "@/components/ShippingCalculator";
import productImage from "@/assets/product-hero.png";
import InstitutionalLayout from "@/components/InstitutionalLayout";
import { motion, AnimatePresence } from "framer-motion";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "@/hooks/use-toast";

type CheckoutStep = "bag" | "identification" | "payment" | "success";

const CartPage = () => {
  const navigate = useNavigate();
  const { items, updateQuantity, removeItem, subtotal, clearCart } = useCart();
  const [step, setStep] = useState<CheckoutStep>("bag");
  const [orderNumber, setOrderNumber] = useState<number | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<"credit_card" | "pix">("credit_card");
  const [pixData, setPixData] = useState<{ qr_code: string; qr_code_base64: string; payment_id: number | string } | null>(null);
  const [mpInstance, setMpInstance] = useState<any>(null);
  
  const [form, setForm] = useState({
    name: "", email: "", cpf: "", phone: "",
    cep: "", address: "", number: "", complement: "",
    neighborhood: "", city: "", state: "",
  });

  const [cardForm, setCardForm] = useState({
    number: "", name: "", expiry: "", cvc: "", installments: "1"
  });

  const [selectedShipping, setSelectedShipping] = useState<{
    service_id?: number; name: string; price: number; days: number;
  } | null>(null);

  const shippingCost = selectedShipping?.price ?? 0;
  const total = subtotal + shippingCost;

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [step]);

  // Carrega o SDK do Mercado Pago com a chave pública vinda da Edge Function
  useEffect(() => {
    let cancelled = false;
    const init = async () => {
      try {
        const { data } = await supabase.functions.invoke("get-mp-public-key");
        const publicKey = data?.publicKey;
        if (!publicKey || cancelled) return;
        // @ts-expect-error MercadoPago é injetado via <script> em index.html
        if (typeof window.MercadoPago === "undefined") return;
        // @ts-expect-error
        const mp = new window.MercadoPago(publicKey, { locale: "pt-BR" });
        setMpInstance(mp);
      } catch (e) {
        console.error("Falha ao iniciar Mercado Pago:", e);
      }
    };
    init();
    return () => { cancelled = true; };
  }, []);

  // Cria o envio no Melhor Envio após pagamento aprovado
  const createShipment = async (paymentId: string | number) => {
    try {
      if (!selectedShipping?.service_id) {
        console.warn("Sem service_id de frete (provavelmente 'Retirar no local') — não criando envio");
        return;
      }
      const { data, error } = await supabase.functions.invoke("create-shipment", {
        body: {
          service_id: selectedShipping.service_id,
          buyer: {
            name: form.name,
            email: form.email,
            phone: form.phone,
            cpf: form.cpf,
            address: form.address,
            number: form.number,
            complement: form.complement,
            district: form.neighborhood,
            city: form.city,
            state: form.state,
            cep: form.cep,
          },
          items: items.map((i) => ({
            name: i.name,
            quantity: i.quantity,
            unitary_value: i.price,
          })),
          insurance_value: subtotal,
          payment_id: paymentId,
        },
      });
      if (error || data?.error) {
        console.error("Erro ao criar envio no Melhor Envio:", error || data?.error, data?.detail);
      } else {
        console.log("Envio criado no Melhor Envio:", data?.shipment);
      }
    } catch (e) {
      console.error("Falha ao chamar create-shipment:", e);
    }
  };

  // Polling do status do pagamento Pix
  useEffect(() => {
    if (!pixData?.payment_id) return;
    let stopped = false;
    const interval = setInterval(async () => {
      try {
        const { data, error } = await supabase.functions.invoke("check-payment-status", {
          body: { payment_id: pixData.payment_id },
        });
        if (error || stopped) return;
        if (data?.status === "approved") {
          stopped = true;
          clearInterval(interval);
          await createShipment(pixData.payment_id);
          setOrderNumber(Number(String(pixData.payment_id).slice(-6)));
          setPixData(null);
          clearCart();
          setStep("success");
        } else if (data?.status === "rejected" || data?.status === "cancelled") {
          stopped = true;
          clearInterval(interval);
          toast({
            title: "Pagamento não aprovado",
            description: data?.status_detail || "Tente novamente.",
            variant: "destructive",
          });
        }
      } catch (e) {
        console.error("Erro no polling do Pix:", e);
      }
    }, 3000);

    return () => {
      stopped = true;
      clearInterval(interval);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pixData?.payment_id]);


  const BLOCKED_CEP = "25610081";

  const handleCepValue = (rawValue: string) => {
    const masked = maskCEP(rawValue);
    setForm((prev) => ({ ...prev, cep: masked }));
    const cleanCep = rawValue.replace(/\D/g, "");
    if (cleanCep === BLOCKED_CEP) {
      toast({
        title: "CEP indisponível para entrega online",
        description:
          "Para o CEP 25610-081, entre em contato pelo WhatsApp para combinar a entrega direta com a Piocepse.",
        variant: "destructive",
      });
      return;
    }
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
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    if (name === "cep") {
      handleCepValue(value);
      return;
    }
    let masked = value;
    if (name === "cpf") masked = maskCPF(value);
    else if (name === "phone") masked = maskPhone(value);
    setForm((prev) => ({ ...prev, [name]: masked }));
  };

  const handleCardChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    let masked = value;
    if (name === "number") masked = maskCardNumber(value);
    else if (name === "expiry") masked = maskCardExpiry(value);
    else if (name === "cvc") masked = maskCVC(value);
    else if (name === "name") masked = value.toUpperCase().replace(/[^A-Za-zÀ-ÿ\s]/g, "");
    setCardForm(prev => ({ ...prev, [name]: masked }));
  };


  const goToIdentification = () => {
    if (items.length === 0) return;
    setStep("identification");
  };

  const goToPayment = (e: React.FormEvent) => {
    e.preventDefault();
    if (form.cep.replace(/\D/g, "") === BLOCKED_CEP) {
      toast({
        title: "CEP indisponível para entrega online",
        description: "Entre em contato pelo WhatsApp para combinar a entrega.",
        variant: "destructive",
      });
      return;
    }
    if (!selectedShipping) {
      const el = document.getElementById("shipping-section");
      el?.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }
    setStep("payment");
  };

  const handleFinalize = async () => {
    if (items.length === 0) return;
    if (form.cep.replace(/\D/g, "") === BLOCKED_CEP) {
      toast({
        title: "CEP indisponível para entrega online",
        description: "Entre em contato pelo WhatsApp para combinar a entrega.",
        variant: "destructive",
      });
      setStep("identification");
      return;
    }
    if (!selectedShipping) {
      toast({ title: "Escolha um método de envio", variant: "destructive" });
      setStep("identification");
      return;
    }
    const requiredFields = ["name", "email", "cpf", "phone", "cep", "address", "number", "neighborhood", "city", "state"] as const;
    const missing = requiredFields.filter((f) => !form[f]?.trim());
    if (missing.length > 0) {
      toast({ title: "Preencha todos os dados de identificação", variant: "destructive" });
      setStep("identification");
      return;
    }

    const [firstName, ...rest] = form.name.trim().split(" ");
    const lastName = rest.join(" ") || firstName;
    const cpfDigits = form.cpf.replace(/\D/g, "");

    setIsProcessing(true);
    try {
      let body: Record<string, unknown> = {
        transaction_amount: total,
        description: `Pedido Piocepse (${items.reduce((s, i) => s + i.quantity, 0)} itens)`,
        payer: {
          email: form.email,
          first_name: firstName,
          last_name: lastName,
          identification: { type: "CPF", number: cpfDigits },
        },
      };

      if (paymentMethod === "credit_card") {
        if (!mpInstance) {
          toast({ title: "Pagamento ainda inicializando", description: "Aguarde um instante e tente novamente.", variant: "destructive" });
          setIsProcessing(false);
          return;
        }
        const [expMonth, expYearRaw] = cardForm.expiry.split("/");
        if (!expMonth || !expYearRaw) {
          toast({ title: "Validade do cartão inválida", description: "Use o formato MM/AA.", variant: "destructive" });
          setIsProcessing(false);
          return;
        }
        const expYear = expYearRaw.length === 2 ? `20${expYearRaw}` : expYearRaw;

        let tokenResp: any;
        try {
          tokenResp = await mpInstance.createCardToken({
            cardNumber: cardForm.number.replace(/\s/g, ""),
            cardholderName: cardForm.name,
            cardExpirationMonth: expMonth.trim(),
            cardExpirationYear: expYear.trim(),
            securityCode: cardForm.cvc,
            identificationType: "CPF",
            identificationNumber: cpfDigits,
          });
        } catch (e: any) {
          console.error("Erro ao tokenizar cartão:", e);
          toast({ title: "Dados do cartão inválidos", description: "Confira número, validade e CVC.", variant: "destructive" });
          setIsProcessing(false);
          return;
        }

        // Detecta a bandeira para enviar payment_method_id correto
        let paymentMethodId: string | undefined;
        try {
          const bin = cardForm.number.replace(/\D/g, "").slice(0, 8);
          const pm = await mpInstance.getPaymentMethods({ bin });
          paymentMethodId = pm?.results?.[0]?.id;
        } catch {}

        body = {
          ...body,
          payment_method: "credit_card",
          token: tokenResp.id,
          installments: Number(cardForm.installments),
          payment_method_id: paymentMethodId,
        };
      } else {
        body = { ...body, payment_method: "pix" };
      }

      let data: any = null;
      let error: any = null;
      for (let i = 0; i < 2; i++) {
        const res = await supabase.functions.invoke("process-payment", { body });
        data = res.data; error = res.error;
        if (!error && !data?.error) break;
        if (i === 0) await new Promise((r) => setTimeout(r, 800));
      }
      if (error) throw error;
      if (data?.error) throw new Error(data.error);


      if (paymentMethod === "pix") {
        if (!data?.qr_code_base64) throw new Error("QR Code Pix não recebido");
        setPixData({ qr_code: data.qr_code, qr_code_base64: data.qr_code_base64, payment_id: data.id });
        toast({ title: "Pix gerado!", description: "Escaneie o QR Code ou copie o código. Aguardando confirmação..." });
      } else {
        if (data.status === "approved") {
          await createShipment(data.id);
          setOrderNumber(Number(String(data.id).slice(-6)));
          clearCart();
          setStep("success");
        } else {
          toast({
            title: "Pagamento não aprovado",
            description: data.status_detail || "Tente outro cartão ou use Pix.",
            variant: "destructive",
          });
        }
      }
    } catch (err: any) {
      console.error("Erro ao processar pagamento:", err);
      toast({
        title: "Não foi possível processar o pagamento",
        description: err?.message || "Tente novamente em instantes.",
        variant: "destructive",
      });
    } finally {
      setIsProcessing(false);
    }
  };


  const inputClass = "w-full px-5 py-4 rounded-xl border border-gray-200 bg-white text-foreground placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-base";
  const labelClass = "text-[11px] uppercase text-gray-400 font-bold mb-1.5 ml-1 block tracking-wider";

  if (step === "success") {
    return (
      <InstitutionalLayout>
        <div className="min-h-[calc(100vh-4rem)] flex flex-col items-center justify-center px-4 py-6 text-center bg-background/30">
          <motion.div 
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="w-16 h-16 bg-success/10 rounded-full flex items-center justify-center mb-4"
          >
            <CheckCircle2 className="w-8 h-8 text-success" />
          </motion.div>
          <motion.h1 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-2xl md:text-4xl font-serif text-foreground mb-2"
          >
            Pedido Confirmado!
          </motion.h1>
          <motion.p 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-sm md:text-base text-muted-foreground mb-5 max-w-lg"
          >
            Ficamos felizes com sua escolha. Você receberá um e-mail com todos os detalhes e o código de rastreamento em breve.
          </motion.p>
          
          <motion.div 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="bg-white border border-border rounded-2xl px-6 py-4 shadow-sm mb-6 min-w-[260px]"
          >
            <p className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground font-bold mb-1">Código do seu pedido</p>
            <p className="text-3xl md:text-4xl font-extrabold text-primary tracking-tighter">#{orderNumber}</p>
          </motion.div>

          <motion.div 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="flex flex-col sm:flex-row gap-3 w-full max-w-md"
          >
            <Link 
              to="/" 
              className="flex-1 px-6 py-3.5 bg-primary text-white font-extrabold rounded-xl shadow-xl shadow-primary/20 hover:scale-[1.02] active:scale-[0.98] transition-all uppercase text-xs tracking-wider"
            >
              Voltar para Início
            </Link>
            <Link 
              to="/vendas" 
              className="flex-1 px-6 py-3.5 border border-primary text-primary font-extrabold rounded-xl hover:bg-primary/5 transition-all uppercase text-xs tracking-wider"
            >
              Ver Outros Produtos
            </Link>
          </motion.div>
        </div>
      </InstitutionalLayout>
    );
  }

  return (
    <InstitutionalLayout>
      <div className="bg-background/50 min-h-screen pb-24">
        {/* Progress Stepper */}
        <div className="bg-white border-b border-gray-100 sticky top-0 z-30">
          <div className="max-w-7xl mx-auto px-6 h-20 md:h-24 flex items-center justify-between">
            <h1 className="text-2xl md:text-3xl font-serif text-foreground hidden sm:block">
              {step === "bag" ? "Sua Sacola" : "Finalizar Compra"}
            </h1>
            
            <div className="flex items-center gap-2 md:gap-8 overflow-x-auto no-scrollbar py-2">
              <button 
                onClick={() => setStep("bag")}
                className={`flex items-center gap-2 whitespace-nowrap transition-all ${step === "bag" ? "text-primary" : "text-gray-400"}`}
              >
                <span className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold border-2 transition-all ${step === "bag" ? "border-primary bg-primary text-white" : "border-gray-200"}`}>1</span>
                <span className="text-xs font-bold uppercase tracking-wider">Sacola</span>
              </button>
              <ChevronRight className="w-4 h-4 text-gray-200 flex-shrink-0" />
              <button 
                onClick={() => items.length > 0 && setStep("identification")}
                disabled={items.length === 0}
                className={`flex items-center gap-2 whitespace-nowrap transition-all ${step === "identification" ? "text-primary" : "text-gray-400"}`}
              >
                <span className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold border-2 transition-all ${step === "identification" ? "border-primary bg-primary text-white" : "border-gray-200"}`}>2</span>
                <span className="text-xs font-bold uppercase tracking-wider">Identificação</span>
              </button>
              <ChevronRight className="w-4 h-4 text-gray-200 flex-shrink-0" />
              <button 
                disabled={step === "bag" || items.length === 0}
                className={`flex items-center gap-2 whitespace-nowrap transition-all ${step === "payment" ? "text-primary" : "text-gray-400"}`}
              >
                <span className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold border-2 transition-all ${step === "payment" ? "border-primary bg-primary text-white" : "border-gray-200"}`}>3</span>
                <span className="text-xs font-bold uppercase tracking-wider">Pagamento</span>
              </button>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-6 mt-12">
          <div className="flex flex-col lg:flex-row gap-12 lg:gap-20">
            
            <div className="flex-1">
              <AnimatePresence mode="wait">
                {step === "bag" && (
                  <motion.div 
                    key="bag"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    className="space-y-10"
                  >
                    {items.length === 0 ? (
                      <div className="text-center py-24 bg-white rounded-[2rem] border border-dashed border-gray-200 shadow-sm">
                        <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-6">
                          <ShoppingBag className="w-10 h-10 text-gray-300" />
                        </div>
                        <p className="text-xl text-muted-foreground font-serif mb-8">Sua sacola está aguardando você.</p>
                        <Link 
                          to="/vendas" 
                          className="inline-flex items-center gap-2 px-10 py-5 bg-primary text-white font-extrabold rounded-2xl shadow-xl shadow-primary/20 hover:scale-[1.02] transition-all uppercase text-sm tracking-wider"
                        >
                          Explorar Produtos <ArrowRight className="w-4 h-4" />
                        </Link>
                      </div>
                    ) : (
                      <div className="space-y-8">
                        {items.map((item) => (
                          <div key={item.id} className="group bg-white rounded-3xl p-6 md:p-8 flex flex-col md:flex-row gap-8 shadow-sm border border-border/50 hover:shadow-md transition-shadow">
                            <div className="w-full md:w-44 h-44 bg-secondary/30 rounded-2xl overflow-hidden flex-shrink-0 relative">
                              <img src={productImage} alt={item.name} className="w-full h-full object-contain p-4 group-hover:scale-110 transition-transform duration-500" />
                            </div>
                            <div className="flex-1 flex flex-col justify-between">
                              <div className="flex justify-between items-start">
                                <div>
                                  <h3 className="text-2xl font-serif text-foreground mb-1">{item.name}</h3>
                                  <p className="text-sm text-muted-foreground uppercase tracking-widest font-bold">Shampoo Piocepse</p>
                                </div>
                                <p className="text-xl font-extrabold text-primary">
                                  R$ {(item.price * item.quantity).toFixed(2).replace(".", ",")}
                                </p>
                              </div>
                              
                              <div className="flex items-center justify-between mt-8">
                                <div className="flex items-center bg-background rounded-full p-1 border border-border">
                                  <button 
                                    onClick={() => updateQuantity(item.id, -1)}
                                    className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-white hover:shadow-sm transition-all"
                                  >
                                    <Minus className="w-4 h-4" />
                                  </button>
                                  <span className="w-12 text-center font-extrabold">{item.quantity}</span>
                                  <button 
                                    onClick={() => updateQuantity(item.id, 1)}
                                    className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-white hover:shadow-sm transition-all"
                                  >
                                    <Plus className="w-4 h-4" />
                                  </button>
                                </div>
                                <button 
                                  onClick={() => removeItem(item.id)}
                                  className="w-12 h-12 flex items-center justify-center rounded-full text-gray-300 hover:text-destructive hover:bg-destructive/5 transition-all"
                                >
                                  <Trash2 className="w-5 h-5" />
                                </button>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </motion.div>
                )}

                {step === "identification" && (
                  <motion.form 
                    key="id"
                    id="checkout-form" 
                    onSubmit={goToPayment}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    className="space-y-12"
                  >
                    <div className="bg-white rounded-[2rem] p-8 md:p-12 shadow-sm border border-border space-y-10">
                      <div>
                        <h2 className="text-2xl font-serif text-foreground mb-8 flex items-center gap-3">
                          <User className="w-6 h-6 text-primary" />
                          Dados de Contato
                        </h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div className="md:col-span-2">
                            <label className={labelClass}>Nome Completo</label>
                            <input name="name" value={form.name} onChange={handleInputChange} required className={inputClass} placeholder="Digite seu nome completo" />
                          </div>
                          <div>
                            <label className={labelClass}>E-mail</label>
                            <input name="email" type="email" value={form.email} onChange={handleInputChange} required className={inputClass} placeholder="email@exemplo.com" />
                          </div>
                          <div>
                            <label className={labelClass}>CPF</label>
                            <input name="cpf" value={form.cpf} onChange={handleInputChange} required className={inputClass} maxLength={14} placeholder="000.000.000-00" />
                          </div>
                          <div>
                            <label className={labelClass}>Telefone / WhatsApp</label>
                            <input name="phone" value={form.phone} onChange={handleInputChange} required className={inputClass} maxLength={15} placeholder="(00) 00000-0000" />
                          </div>
                        </div>
                      </div>

                      <div className="pt-10 border-t border-gray-50">
                        <h2 className="text-2xl font-serif text-foreground mb-8 flex items-center gap-3">
                          <Truck className="w-6 h-6 text-primary" />
                          Endereço de Entrega
                        </h2>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                          <div>
                            <label className={labelClass}>CEP</label>
                            <input name="cep" value={form.cep} onChange={handleInputChange} required className={inputClass} maxLength={9} placeholder="00000-000" />
                          </div>
                          <div className="md:col-span-2">
                            <label className={labelClass}>Rua / Avenida</label>
                            <input name="address" value={form.address} onChange={handleInputChange} required className={inputClass} placeholder="Nome da rua" />
                          </div>
                          <div>
                            <label className={labelClass}>Número</label>
                            <input name="number" value={form.number} onChange={handleInputChange} required className={inputClass} placeholder="123" />
                          </div>
                          <div>
                            <label className={labelClass}>Complemento</label>
                            <input name="complement" value={form.complement} onChange={handleInputChange} className={inputClass} placeholder="Apto, Bloco..." />
                          </div>
                          <div>
                            <label className={labelClass}>Bairro</label>
                            <input name="neighborhood" value={form.neighborhood} onChange={handleInputChange} required className={inputClass} placeholder="Seu bairro" />
                          </div>
                          <div className="md:col-span-2">
                            <label className={labelClass}>Cidade</label>
                            <input name="city" value={form.city} onChange={handleInputChange} required className={inputClass} placeholder="Sua cidade" />
                          </div>
                          <div>
                            <label className={labelClass}>Estado (UF)</label>
                            <input name="state" value={form.state} onChange={handleInputChange} required maxLength={2} className={inputClass} placeholder="UF" />
                          </div>
                        </div>
                      </div>

                      <div id="shipping-section" className="pt-10 border-t border-gray-50">
                        <h2 className="text-2xl font-serif text-foreground mb-2">Opção de Envio</h2>
                        <p className="text-sm text-muted-foreground mb-6">Selecione um método de envio para continuar.</p>
                        <ShippingCalculator 
                          cep={form.cep}
                          onSelect={setSelectedShipping}
                          selectedShipping={selectedShipping}
                          onCepChange={(cep) => handleCepValue(cep)}
                        />

                        <label
                          className={`mt-3 flex items-center justify-between p-3 rounded-lg border cursor-pointer transition-colors ${
                            selectedShipping?.name === "Frete grátis (teste)"
                              ? "border-primary bg-primary/5"
                              : "border-dashed border-amber-400 hover:border-amber-500 bg-amber-50/40"
                          }`}
                        >
                          <div className="flex items-center gap-3">
                            <input
                              type="radio"
                              name="shipping"
                              checked={selectedShipping?.name === "Frete grátis (teste)"}
                              onChange={() => setSelectedShipping({ name: "Frete grátis (teste)", price: 0, days: 0 })}
                              className="accent-primary"
                            />
                            <div className="flex flex-col">
                              <span className="font-medium text-foreground">Frete grátis (teste)</span>
                              <span className="text-xs text-amber-700">Opção temporária para validar o pagamento</span>
                            </div>
                          </div>
                          <span className="font-semibold text-foreground">R$ 0,00</span>
                        </label>

                        {!selectedShipping && (
                          <p className="text-sm text-destructive mt-4">É necessário escolher uma opção de envio antes de prosseguir.</p>
                        )}
                      </div>

                    </div>
                  </motion.form>
                )}

                {step === "payment" && (
                  <motion.div 
                    key="payment"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    className="space-y-10"
                  >
                    <div className="bg-white rounded-[2rem] p-8 md:p-12 shadow-sm border border-border">
                      <h2 className="text-2xl font-serif text-foreground mb-8 flex items-center gap-3">
                        <CreditCard className="w-6 h-6 text-primary" />
                        Método de Pagamento
                      </h2>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-10">
                        <button 
                          onClick={() => setPaymentMethod("credit_card")}
                          className={`flex items-center justify-between p-6 rounded-2xl border-2 transition-all ${paymentMethod === "credit_card" ? "border-primary bg-primary/5" : "border-gray-100 hover:border-gray-200"}`}
                        >
                          <div className="flex items-center gap-4">
                            <CardIcon className={`w-6 h-6 ${paymentMethod === "credit_card" ? "text-primary" : "text-gray-400"}`} />
                            <div className="text-left">
                              <p className="font-extrabold text-sm uppercase tracking-wider">Cartão de Crédito</p>
                              <p className="text-xs text-muted-foreground">Em até 2x sem juros</p>
                            </div>
                          </div>
                          <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${paymentMethod === "credit_card" ? "border-primary" : "border-gray-200"}`}>
                            {paymentMethod === "credit_card" && <div className="w-3 h-3 bg-primary rounded-full" />}
                          </div>
                        </button>

                        <button 
                          onClick={() => setPaymentMethod("pix")}
                          className={`flex items-center justify-between p-6 rounded-2xl border-2 transition-all ${paymentMethod === "pix" ? "border-primary bg-primary/5" : "border-gray-100 hover:border-gray-200"}`}
                        >
                          <div className="flex items-center gap-4">
                            <QrCode className={`w-6 h-6 ${paymentMethod === "pix" ? "text-primary" : "text-gray-400"}`} />
                            <div className="text-left">
                              <p className="font-extrabold text-sm uppercase tracking-wider">Pix</p>
                              <p className="text-xs text-muted-foreground">Aprovação imediata</p>
                            </div>
                          </div>
                          <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${paymentMethod === "pix" ? "border-primary" : "border-gray-200"}`}>
                            {paymentMethod === "pix" && <div className="w-3 h-3 bg-primary rounded-full" />}
                          </div>
                        </button>
                      </div>

                      {paymentMethod === "credit_card" ? (
                        <div className="space-y-6">
                          <div className="space-y-4">
                            <div>
                              <label className={labelClass}>Número do Cartão</label>
                              <div className="relative">
                                <input name="number" value={cardForm.number} onChange={handleCardChange} placeholder="0000 0000 0000 0000" inputMode="numeric" autoComplete="cc-number" maxLength={23} className={inputClass} />
                                <div className="absolute right-4 top-1/2 -translate-y-1/2 flex gap-1 opacity-40">
                                  <div className="w-8 h-5 bg-gray-200 rounded" />
                                  <div className="w-8 h-5 bg-gray-200 rounded" />
                                </div>
                              </div>
                            </div>
                            <div>
                              <label className={labelClass}>Nome Impresso no Cartão</label>
                              <input name="name" value={cardForm.name} onChange={handleCardChange} placeholder="NOME COMO NO CARTÃO" autoComplete="cc-name" className={inputClass} />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                              <div>
                                <label className={labelClass}>Validade</label>
                                <input name="expiry" value={cardForm.expiry} onChange={handleCardChange} placeholder="MM/AA" inputMode="numeric" autoComplete="cc-exp" maxLength={5} className={inputClass} />
                              </div>
                              <div>
                                <label className={labelClass}>CVC</label>
                                <input name="cvc" value={cardForm.cvc} onChange={handleCardChange} placeholder="123" inputMode="numeric" autoComplete="cc-csc" maxLength={4} className={inputClass} />
                              </div>
                            </div>

                            <div>
                              <label className={labelClass}>Parcelamento</label>
                              <select 
                                name="installments" 
                                value={cardForm.installments} 
                                onChange={handleCardChange}
                                className={inputClass}
                              >
                                {[1,2].map(n => (
                                  <option key={n} value={n}>
                                    {n}x de R$ {(total/n).toFixed(2).replace(".", ",")} sem juros
                                  </option>
                                ))}
                              </select>
                            </div>
                          </div>
                        </div>
                      ) : (
                        pixData ? (
                          <div className="bg-background rounded-2xl p-8 text-center space-y-4">
                            <img
                              src={`data:image/png;base64,${pixData.qr_code_base64}`}
                              alt="QR Code Pix"
                              className="w-56 h-56 mx-auto rounded-xl shadow-sm border border-border bg-white p-2"
                            />
                            <p className="text-sm text-muted-foreground">Escaneie o QR Code com o app do seu banco ou copie o código abaixo:</p>
                            <div className="bg-white border border-border rounded-xl p-3 text-left break-all text-xs font-mono">
                              {pixData.qr_code}
                            </div>
                            <button
                              type="button"
                              onClick={() => {
                                navigator.clipboard.writeText(pixData.qr_code);
                                toast({ title: "Código Pix copiado!" });
                              }}
                              className="px-6 py-3 bg-primary text-white text-xs font-extrabold uppercase tracking-wider rounded-xl hover:opacity-90"
                            >
                              Copiar Código
                            </button>
                            <p className="text-xs text-muted-foreground pt-2">Após o pagamento, seu pedido será confirmado automaticamente.</p>
                          </div>
                        ) : (
                          <div className="bg-background rounded-2xl p-8 text-center space-y-4">
                            <div className="w-48 h-48 bg-white p-4 mx-auto rounded-xl shadow-sm border border-border flex items-center justify-center">
                              <QrCode className="w-32 h-32 text-gray-200" />
                            </div>
                            <p className="text-sm text-muted-foreground">O código Pix será gerado após você clicar em "Finalizar Pedido".</p>
                          </div>
                        )
                      )}

                    </div>

                    <div className="bg-primary/5 rounded-[2rem] p-8 border border-primary/10">
                      <div className="flex justify-between items-start mb-4">
                        <h3 className="font-bold uppercase tracking-widest text-xs text-primary">Resumo da Entrega</h3>
                        <button 
                          onClick={() => setStep("identification")}
                          className="text-xs font-bold uppercase underline underline-offset-4 text-primary hover:opacity-80"
                        >
                          Alterar
                        </button>
                      </div>
                      <p className="text-sm text-foreground/80 leading-relaxed">
                        <span className="font-bold">{form.name}</span><br />
                        {form.address}, {form.number} {form.complement}<br />
                        {form.neighborhood} - {form.city}, {form.state}<br />
                        CEP: {form.cep}
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Order Summary Sidebar */}
            <div className="w-full lg:w-[420px]">
              <div className="sticky top-32 bg-white rounded-[2.5rem] p-8 md:p-10 shadow-xl shadow-gray-200/50 border border-border">
                <h2 className="text-2xl font-serif text-foreground mb-8">Resumo do Pedido</h2>
                
                <div className="space-y-4 mb-8">
                  <div className="flex justify-between text-base">
                    <span className="text-muted-foreground">Subtotal</span>
                    <span className="font-bold text-foreground">R$ {subtotal.toFixed(2).replace(".", ",")}</span>
                  </div>
                  <div className="flex justify-between text-base">
                    <span className="text-muted-foreground">Frete</span>
                    <span className="font-bold text-foreground">
                      {selectedShipping ? `R$ ${shippingCost.toFixed(2).replace(".", ",")}` : "Calcular no frete"}
                    </span>
                  </div>
                  <div className="pt-6 border-t border-border flex justify-between items-end">
                    <div>
                      <span className="text-sm text-muted-foreground uppercase tracking-widest font-bold block mb-1">Total</span>
                      <span className="text-3xl font-extrabold text-primary tracking-tighter">R$ {total.toFixed(2).replace(".", ",")}</span>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  {step === "bag" && (
                    <button 
                      onClick={goToIdentification}
                      disabled={items.length === 0}
                      className="w-full py-6 bg-primary text-white font-extrabold rounded-2xl shadow-xl shadow-primary/20 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-3 disabled:opacity-50 uppercase text-sm tracking-wider"
                    >
                      Identificação
                      <ArrowRight className="w-5 h-5" />
                    </button>
                  )}

                  {step === "identification" && (
                    <button 
                      form="checkout-form"
                      type="submit"
                      className="w-full py-6 bg-primary text-white font-extrabold rounded-2xl shadow-xl shadow-primary/20 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-3 uppercase text-sm tracking-wider"
                    >
                      Ir para Pagamento
                      <ArrowRight className="w-5 h-5" />
                    </button>
                  )}

                  {step === "payment" && (
                    <button 
                      onClick={handleFinalize}
                      disabled={isProcessing || !!pixData}
                      className="w-full py-6 bg-primary text-white font-extrabold rounded-2xl shadow-xl shadow-primary/20 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-3 disabled:opacity-50 disabled:hover:scale-100 uppercase text-sm tracking-wider"
                    >
                      {isProcessing ? (
                        <>
                          <Loader2 className="w-5 h-5 animate-spin" />
                          Processando...
                        </>
                      ) : pixData ? (
                        <>
                          <Loader2 className="w-5 h-5 animate-spin" />
                          Aguardando pagamento Pix...
                        </>
                      ) : (
                        <>
                          Finalizar Pedido
                          <CheckCircle2 className="w-5 h-5" />
                        </>
                      )}
                    </button>
                  )}
                </div>

                <div className="mt-8 pt-8 border-t border-gray-50 grid grid-cols-2 gap-4">
                  <div className="flex flex-col items-center text-center gap-2">
                    <div className="w-10 h-10 rounded-xl bg-primary/5 flex items-center justify-center text-primary">
                      <ShieldCheck className="w-5 h-5" />
                    </div>
                    <span className="text-[10px] font-bold uppercase tracking-tight text-gray-400">Pagamento Seguro</span>
                  </div>
                  <div className="flex flex-col items-center text-center gap-2">
                    <div className="w-10 h-10 rounded-xl bg-primary/5 flex items-center justify-center text-primary">
                      <Truck className="w-5 h-5" />
                    </div>
                    <span className="text-[10px] font-bold uppercase tracking-tight text-gray-400">Entrega em sua porta</span>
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