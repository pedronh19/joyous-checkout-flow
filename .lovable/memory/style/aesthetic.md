---
name: aesthetic
description: Unified navy/gold aesthetic across institutional + sales pages with serif headings, gradient hero backgrounds and gold CTAs
type: design
---
Estética visual unificada em **azul marinho profundo + dourado** aplicada em **todas as páginas** (institucionais e /vendas).

## Heróis (Hero sections)
- Background: `var(--gradient-hero)` (gradient navy escuro)
- Blobs animados: `bg-primary/20` e `bg-accent/15` com `blur-3xl` e animação de scale/opacity via framer-motion
- Heading: `font-serif` (Playfair Display), texto `text-primary-foreground`, palavra-chave em `text-gradient-gold`
- Subtítulo: `text-primary-foreground/60 font-light`
- Badges no hero: `glass-card` com texto `text-primary-foreground/90`

## CTAs principais
- Botão primário "Comprar online": gradiente dourado `var(--gradient-gold)`, `text-foreground`, `font-black`, `uppercase tracking-wide`, `shadow-2xl shadow-accent/30`
- Botão secundário (em fundo escuro): borda `border-primary-foreground/20`, hover `bg-primary-foreground/10`
- Botão secundário (em fundo claro): borda `border-border`, hover `border-primary/40 bg-primary/5`

## Seções de conteúdo
- Alternância: `bg-background` ↔ `bg-card`
- Headings de seção: `font-serif` + `text-3xl md:text-5xl`
- Cards de benefícios: `GlowCard` com `glowColor="blue"` (mesmo da página de vendas)
- Bullets em listas: `text-accent` (dourado)

## Header institucional
- Botão "Comprar online" com gradiente dourado (`var(--gradient-gold)`), uppercase, sombra
- Link de navegação ativo: `text-accent` (em vez de primary)

## Tokens centrais (HSL em index.css)
- `--gradient-hero`, `--gradient-gold`, `--gradient-accent`
- Cores: primary (navy), accent (gold), success (green)
