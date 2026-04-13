

## Plano: Labels do mapa em azul + nomes de ruas no zoom

### Problema
1. Os nomes de estados e cidades no mapa estão em cinza (cor padrão dos tiles CartoDB)
2. O usuário quer que esses textos fiquem na cor azul da marca
3. Nomes de ruas devem aparecer ao dar zoom (já funciona com `light_all`, mas vamos garantir)

### Solução

Usar **duas camadas de tiles** ao invés de uma:

1. **Base sem labels**: `light_nolabels` — mostra apenas o mapa limpo (terreno, estradas, fronteiras)
2. **Labels separados**: `light_only_labels` — camada somente com os textos

Na camada de labels, aplicar um **CSS filter** (`hue-rotate` + `saturate`) para transformar o cinza dos textos em azul. Isso é feito via a propriedade `className` do tile layer do Leaflet + uma classe CSS customizada.

### Mudanças

**`src/pages/Farmacias.tsx`**:
- Substituir o único `L.tileLayer("light_all")` por dois:
  - `L.tileLayer("light_nolabels")` como base
  - `L.tileLayer("light_only_labels")` com `className: "map-labels-blue"`

**`src/index.css`**:
- Adicionar regra CSS:
```css
.map-labels-blue {
  filter: hue-rotate(200deg) saturate(3) brightness(0.7);
}
```
- Ajustar os valores de filter até atingir um tom azul próximo à cor primária da marca

### Notas
- Os tiles `light_only_labels` do CartoDB incluem nomes de estados, cidades e ruas (ao dar zoom)
- O filtro CSS afeta toda a camada, mas como ela contém apenas texto/labels, o efeito visual é limpo
- A máscara GeoJSON preta sobre países vizinhos continua funcionando normalmente

