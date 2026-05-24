## O que fazer

Adicionar nos 3 cards da seção "Como funciona?" (em `src/pages/Home.tsx`, ~linhas 290-320) um badge dourado flutuante "PASSO 01/02/03" posicionado no topo-esquerdo do card, sobreposto à borda.

## Detalhes técnicos

- Inserir dentro do `motion.div` do card, antes do bloco de texto, um `<span>` com:
  - Posição: `absolute top-0 left-6 -translate-y-1/2 z-10`
  - Visual: `bg-accent text-accent-foreground px-3 py-1 rounded-full shadow-lg`
  - Tipografia: `text-[10px] font-bold tracking-[0.2em] uppercase`
  - Conteúdo: `Passo {s.num}`
- Ajustar o padding superior do bloco de texto de `p-4 md:p-5 pb-1` para `pt-6 md:pt-7` (para o badge não colidir com o título).
- Usar tokens semânticos (`bg-accent`, `text-accent-foreground`) — sem cores hardcoded.
- Manter todo o resto da estrutura intacta (imagem, animações, hover).
