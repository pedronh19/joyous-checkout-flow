## Objetivo
Fazer o vídeo do YouTube (`https://youtu.be/hDb5wWW97qU`) tocar inline na seção 5 da página de vendas, no lugar do thumbnail atual com botão de play.

## Mudanças

**Arquivo:** `src/components/VideoSection.tsx`

1. Adicionar estado `isPlaying` (useState).
2. Enquanto `isPlaying === false`: manter o card atual (imagem do produto + botão de play dourado + legenda). Clicar no card seta `isPlaying = true`.
3. Quando `isPlaying === true`: substituir o conteúdo do card por um `<iframe>` do YouTube ocupando 100% do card (mantendo o `aspect-video` e `rounded-3xl overflow-hidden`):
   - `src="https://www.youtube.com/embed/hDb5wWW97qU?autoplay=1&rel=0&modestbranding=1"`
   - `title="Vídeo Piocepse"`
   - `allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"`
   - `allowFullScreen`
4. Remover a legenda "Vídeo em breve".
5. Manter todas as animações, gradiente de fundo e layout em duas colunas existentes.

## Detalhes técnicos
- ID do vídeo extraído da URL curta: `hDb5wWW97qU`.
- Sem novas dependências; usa `<iframe>` nativo.
- Sem mudanças em outros arquivos.