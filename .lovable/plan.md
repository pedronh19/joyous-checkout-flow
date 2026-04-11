

## Plano: Remover bolinhas decorativas da Seção 1

As bolinhas são dois elementos `motion.div` animados no fundo do `ProductHero.tsx` (linhas ~27-36). Eles não têm função, são apenas decoração.

### Opções

1. **Remover as duas bolinhas** — limpa a seção, mantém os efeitos de brilho grandes
2. **Manter como está** — se preferir deixar

### Mudança técnica

Remover os dois `motion.div` com classes `w-2 h-2` e `w-3 h-3` do bloco de "Animated background elements" em `src/components/ProductHero.tsx`. Nenhum outro arquivo é afetado.

