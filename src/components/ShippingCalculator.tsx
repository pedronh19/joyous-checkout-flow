import { useState } from "react";
import { Truck, Loader2 } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { maskCEP } from "@/lib/masks";

interface ShippingOption {
  service_id?: number;
  name: string;
  company?: string;
  price: number;
  days: number;
}

interface ShippingCalculatorProps {
  cep?: string;
  onCepChange?: (cep: string) => void;
  onSelect: (option: ShippingOption) => void;
  selectedShipping: ShippingOption | null;
}

const ShippingCalculator = ({
  cep: externalCep,
  onCepChange,
  onSelect,
  selectedShipping,
}: ShippingCalculatorProps) => {
  const [localCep, setLocalCep] = useState(externalCep || "");
  const [options, setOptions] = useState<ShippingOption[]>([]);
  const [loading, setLoading] = useState(false);
  const [calculated, setCalculated] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Sync external cep if provided and different
  if (externalCep && externalCep !== localCep && externalCep.replace(/\D/g, "").length === 8) {
    setLocalCep(externalCep);
  }

  const handleCepInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const masked = maskCEP(e.target.value);
    setLocalCep(masked);
    onCepChange?.(masked);
  };

  const handleCalculate = async () => {
    const cleanCep = localCep.replace(/\D/g, "");
    if (cleanCep.length < 8) return;

    setLoading(true);
    setError(null);

    try {
      const invokeWithRetry = async () => {
        let lastErr: any = null;
        for (let i = 0; i < 2; i++) {
          const res = await supabase.functions.invoke("calculate-shipping", { body: { cep: cleanCep } });
          if (!res.error && !res.data?.error) return res;
          lastErr = res.error || new Error(res.data?.error);
          if (i === 0) await new Promise((r) => setTimeout(r, 800));
        }
        throw lastErr;
      };
      const { data, error: fnError } = await invokeWithRetry();

      if (fnError) throw fnError;


      if (data?.error) {
        setError(data.error);
        setOptions([]);
      } else if (data?.options?.length > 0) {
        const sorted = [...data.options].sort(
          (a: ShippingOption, b: ShippingOption) => a.price - b.price
        );
        setOptions(sorted);
      } else {
        setError("Nenhuma opção de frete disponível para este CEP.");
        setOptions([]);
      }
    } catch (err) {
      console.error("Erro ao calcular frete:", err);
      setError("Erro ao calcular frete. Tente novamente.");
      setOptions([]);
    } finally {
      setCalculated(true);
      setLoading(false);
    }
  };

  return (
    <div className="bg-card rounded-xl p-6 border border-border shadow-sm space-y-4">
      <h3 className="font-semibold text-lg text-foreground font-sans flex items-center gap-2">
        <Truck className="w-5 h-5 text-primary" />
        Calcular Frete
      </h3>

      <div className="flex gap-3">
        <input
          value={localCep}
          onChange={handleCepInput}
          placeholder="Digite seu CEP"
          maxLength={9}
          className="flex-1 px-4 py-3 rounded-lg border border-input bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
        />
        <button
          type="button"
          onClick={handleCalculate}
          disabled={loading || localCep.replace(/\D/g, "").length < 8}
          className="px-6 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:opacity-90 transition-opacity disabled:opacity-50 flex items-center gap-2"
        >
          {loading ? (
            <Loader2 className="w-4 h-4 animate-spin" />
          ) : (
            "Calcular"
          )}
        </button>
      </div>

      {error && calculated && (
        <p className="text-sm text-destructive">{error}</p>
      )}

      {calculated && options.length > 0 && (
        <div className="space-y-2">
          {options.map((opt) => {
            const isPickup = /package|ponto|agênc|agenc|retira/i.test(
              `${opt.name} ${opt.company || ""}`
            );
            return (
            <label
              key={opt.name}
              className={`flex items-center justify-between p-3 rounded-lg border cursor-pointer transition-colors ${
                selectedShipping?.name === opt.name
                  ? "border-primary bg-primary/5"
                  : "border-border hover:border-muted-foreground/30"
              }`}
            >
              <div className="flex items-center gap-3">
                <input
                  type="radio"
                  name="shipping"
                  checked={selectedShipping?.name === opt.name}
                  onChange={() => onSelect(opt)}
                  className="accent-primary"
                />
                <div className="flex flex-col">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-medium text-foreground">{opt.name}</span>
                    {opt.company && (
                      <span className="text-xs text-muted-foreground">
                        ({opt.company})
                      </span>
                    )}
                    <span className="text-sm text-muted-foreground">
                      {opt.days} dias úteis
                    </span>
                  </div>
                  <span className={`text-xs mt-0.5 ${isPickup ? "text-amber-700 font-medium" : "text-muted-foreground"}`}>
                    {isPickup
                      ? "Retirada em agência da transportadora"
                      : "Entrega no endereço informado"}
                  </span>
                </div>
              </div>
              <span className="font-semibold text-foreground">
                R$ {opt.price.toFixed(2).replace(".", ",")}
              </span>
            </label>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default ShippingCalculator;
