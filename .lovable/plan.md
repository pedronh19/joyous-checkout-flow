

## Plano: Dropdown de cidades aparecendo atrás do mapa

### Problema
O componente `SelectContent` usa um Radix Portal que renderiza no `<body>` com `z-index: 50` (classe `z-50`). O mapa Leaflet tem painéis com z-index na faixa de 200-800. Como os filtros estão logo acima do mapa, o dropdown abre para baixo e os itens depois dos 2 primeiros (Barra Mansa e Pinheiral) ficam escondidos atrás do mapa.

O `z-[1000]` que adicionamos no container dos filtros não ajuda porque o Radix Portal renderiza fora desse container, diretamente no `<body>`.

### Solução
Passar uma classe de z-index alto nos dois `SelectContent` da página de farmácias para que o portal fique acima do mapa.

### Mudança

**`src/pages/Farmacias.tsx`** — nos dois `<SelectContent>`:

Adicionar `className="z-[9999]"` em ambos os `<SelectContent>`, garantindo que o portal do dropdown fique acima de qualquer camada do Leaflet.

