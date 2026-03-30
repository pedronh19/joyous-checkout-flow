import { useState } from "react";
import { Truck, Loader2 } from "lucide-react";

interface ShippingOption {
  name: string;
  price: number;
  days: number;
}

interface ShippingCalculatorProps {
  cep: string;
  onSelect: (option: ShippingOption) => void;
  selectedShipping: ShippingOption | null;
}

// Dados simulados enquanto a integração real não está ativa
const mockShippingOptions: ShippingOption[] = [
  { name: "PAC", price: 18.9, days: 8 },
  { name: "SEDEX", price: 32.5, days: 3 },
  { name: "Mini Envios", price: 14.2, days: 12 },
];

const ShippingCalculator = ({
  cep,
  onSelect,
  selectedShipping,
}: ShippingCalculatorProps) => {
  const [options, setOptions] = useState<ShippingOption[]>([]);
  const [loading, setLoading] = useState(false);
  const [calculated, setCalculated] = useState(false);

  const handleCalculate = async () => {
    if (!cep || cep.replace(/\D/g, "").length < 8) return;

    setLoading(true);
    // TODO: Substituir por chamada real à API do Melhor Envio via edge function
    await new Promise((resolve) => setTimeout(resolve, 1200));
    setOptions(mockShippingOptions);
    setCalculated(true);
    setLoading(false);
  };

  return (
    <div className="bg-card rounded-xl p-6 border border-border shadow-sm space-y-4">
      <h3 className="font-semibold text-lg text-foreground font-sans flex items-center gap-2">
        <Truck className="w-5 h-5 text-primary" />
        Calcular Frete
      </h3>

      <div className="flex gap-3">
        <input
          value={cep}
          readOnly
          placeholder="Digite o CEP acima"
          className="flex-1 px-4 py-3 rounded-lg border border-input bg-muted text-foreground placeholder:text-muted-foreground"
        />
        <button
          type="button"
          onClick={handleCalculate}
          disabled={loading || !cep || cep.replace(/\D/g, "").length < 8}
          className="px-6 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:opacity-90 transition-opacity disabled:opacity-50 flex items-center gap-2"
        >
          {loading ? (
            <Loader2 className="w-4 h-4 animate-spin" />
          ) : (
            "Calcular"
          )}
        </button>
      </div>

      {calculated && options.length > 0 && (
        <div className="space-y-2">
          {options.map((opt) => (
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
                <div>
                  <span className="font-medium text-foreground">{opt.name}</span>
                  <span className="text-sm text-muted-foreground ml-2">
                    {opt.days} dias úteis
                  </span>
                </div>
              </div>
              <span className="font-semibold text-foreground">
                R$ {opt.price.toFixed(2).replace(".", ",")}
              </span>
            </label>
          ))}
        </div>
      )}
    </div>
  );
};

export default ShippingCalculator;
