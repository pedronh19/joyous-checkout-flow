

## Plan: Add input masks for CEP, CPF, and Phone

### What changes
Create mask formatting functions and apply them to all CEP, CPF, and phone input fields across three components.

### Implementation

**1. Create a utility file `src/lib/masks.ts`** with three pure functions:
- `maskCEP(value)` → `00000-000` (max 9 chars)
- `maskCPF(value)` → `000.000.000-00` (max 14 chars)  
- `maskPhone(value)` → `(00) 00000-0000` (max 15 chars)

Each strips non-digits, then inserts punctuation at the right positions.

**2. Update `src/components/ShippingCalculator.tsx`**
- Import `maskCEP`, apply it in `handleCepInput` so `localCep` is always formatted
- Update `maxLength` to 9

**3. Update `src/components/CheckoutSection.tsx`**
- Apply `maskCEP` to the CEP field in both `handleChange` and `onCepChange`
- Apply `maskCPF` to the CPF field
- Apply `maskPhone` to the phone field

**4. Update `src/components/CartDrawer.tsx`**
- Same masks applied to CEP, CPF, and phone fields in the checkout form

### Technical notes
- ViaCEP lookups and shipping calculation already strip non-digits (`replace(/\D/g, "")`), so masks won't break existing logic
- All formatting is done on the display value only; raw digits are extracted when needed for API calls

