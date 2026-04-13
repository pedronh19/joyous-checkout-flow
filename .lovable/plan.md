

## Plano: Mapa travado no Brasil sem nomes de países

### Problema
1. Os nomes dos países vizinhos aparecem no mapa (vêm dos tiles do OpenStreetMap)
2. O mapa permite arrastar/pan livremente, saindo do Brasil

### Solução

**1. Remover nomes de países — Trocar tile layer**

Substituir o tile do OpenStreetMap padrão por um tile sem labels (rótulos). Usar o **CartoDB Positron No Labels**:
```
https://{s}.basemaps.cartocdn.com/light_nolabels/{z}/{x}/{y}{r}.png
```
Isso remove TODOS os textos do mapa (países, cidades, ruas). Como as farmácias são identificadas pelos markers/popups, isso não é problema.

**2. Travar o mapa no Brasil — maxBounds + configurações**

- Definir `maxBounds` com as coordenadas extremas do Brasil com margem
- Aplicar `maxBoundsViscosity: 1.0` para impedir completamente o pan para fora
- Reduzir zoom inicial de 4 para algo como 4 ou 5 (ajuste fino)
- Manter `minZoom: 4` para não poder dar zoom out demais

### Mudanças no arquivo

**`src/pages/Farmacias.tsx`** — No `useEffect` de inicialização do mapa:
- Trocar URL do `L.tileLayer` para CartoDB no-labels
- Adicionar `maxBounds` com bounds do Brasil
- Adicionar `maxBoundsViscosity: 1.0`

