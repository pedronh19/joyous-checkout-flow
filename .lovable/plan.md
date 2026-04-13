

## Plano: Mostrar nome completo dos estados no dropdown

### Problema
O dropdown de Estado mostra apenas a sigla (ex: "RJ") em vez do nome completo ("Rio de Janeiro").

### Solução
Criar um mapa de siglas para nomes completos e usá-lo no `SelectItem` do dropdown de estados.

### Mudança

**`src/pages/Farmacias.tsx`**:

1. Adicionar um objeto de mapeamento de siglas para nomes:
```ts
const stateNames: Record<string, string> = {
  RJ: "Rio de Janeiro",
  SP: "São Paulo",
  MG: "Minas Gerais",
  // etc — incluir todos os estados presentes nos dados
};
```

2. No `SelectItem` dos estados, trocar `{state}` por `{stateNames[state] || state}`:
```tsx
{states.map((state) => (
  <SelectItem key={state} value={state}>
    {stateNames[state] || state}
  </SelectItem>
))}
```

O `value` continua sendo a sigla para manter a lógica de filtragem inalterada.

