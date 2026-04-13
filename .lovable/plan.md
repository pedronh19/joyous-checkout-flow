

## Plano: Travar mapa sem mostrar África

### Problema
Os bounds atuais (`[[5.3, -73.99], [-33.75, -34.79]]`) correspondem exatamente ao contorno do Brasil. Como o mapa tem uma largura de viewport grande, ao arrastar para leste o usuário vê a costa da África antes do "elástico" travar.

### Solução
Apertar os bounds leste-oeste para que o mapa nunca consiga mostrar além do Brasil. Vou reduzir a margem leste (de `-34.79` para algo como `-28`) e oeste (de `-73.99` para `-76`), e também ajustar norte/sul com margem. Isso faz o `maxBoundsViscosity: 1.0` travar antes de mostrar outros continentes.

### Mudança

**`src/pages/Farmacias.tsx`** — linha 104:
```typescript
// De:
const BRAZIL_BOUNDS: L.LatLngBoundsExpression = [[5.3, -73.99], [-33.75, -34.79]];

// Para (bounds mais apertados):
const BRAZIL_BOUNDS: L.LatLngBoundsExpression = [[6, -75], [-35, -28]];
```

Isso garante que mesmo no zoom 4 com viewport de 1440px, a África e outros continentes não apareçam ao arrastar.

