## Objetivo
Trocar as 5 linhas retas atuais (que estão poluindo o layout) por **curvas Bézier suaves**, finas e discretas, que saiam do centro do shampoo e terminem exatamente ao lado de cada título dos benefícios.

## Mudanças em `src/pages/Home.tsx`

No bloco SVG dentro de "Center — shampoo with SVG connectors" (linhas ~158-172):

- Remover os 5 `<line>` retos.
- Substituir por 5 `<path>` com curvas Bézier quadráticas (`Q`), partindo do centro do shampoo (240, 390) até pontos próximos a cada título:
  - Esquerda topo → curva para (0, 100)
  - Esquerda meio → curva para (0, 390)
  - Esquerda base → curva para (0, 680)
  - Direita topo → curva para (480, 230)
  - Direita base → curva para (480, 550)
- Estilo de cada curva:
  - `stroke="hsl(var(--accent))"`
  - `strokeWidth="0.8"`
  - `opacity="0.25"`
  - `fill="none"`
  - `strokeLinecap="round"`
- Adicionar um pequeno ponto dourado (`<circle r="2">`) na extremidade de cada curva, junto ao título, para dar acabamento elegante.

## Detalhes técnicos
- Pontos de controle das Bézier escolhidos para criar curvatura natural (control point puxado para fora horizontalmente), evitando ângulos retos.
- SVG mantém `viewBox="0 0 480 780"` e `preserveAspectRatio="none"` para acompanhar o container.
- Continua oculto em mobile (`hidden lg:block`) e sem capturar mouse (`pointer-events-none`).

Nenhum outro arquivo é tocado.