

## Plano: Reestruturar o site para multi-page institucional + página de vendas

### Resumo

O site atual de vendas será movido para `/vendas`. Uma nova estrutura institucional será criada com Home, Produto, Blog, Farmácias, Depoimentos e Contato — todas interligadas por uma navbar institucional fixa com botão "Comprar online" que leva a `/vendas`.

### Estrutura de rotas

```text
/                          → Home institucional (NOVA)
/produto                   → Página do produto (NOVA)
/blog                      → Blog com artigos (NOVA)
/farmacias                 → Farmácias parceiras (NOVA)
/depoimentos               → Depoimentos (NOVA)
/contato                   → Página de contato (NOVA)
/vendas                    → Site de vendas atual (MOVER Index.tsx para cá)
/politica-de-privacidade   → Já existe
/termos-de-uso             → Já existe
```

### O que NÃO muda

- Toda a página de vendas atual (Header, ProductHero, BenefitsSection, CartDrawer, etc.) permanece intacta, apenas movida para a rota `/vendas`
- Páginas de Política de Privacidade e Termos de Uso continuam funcionando

### Novos componentes e páginas

**1. Layout institucional (`InstitutionalLayout.tsx`)**
- Navbar fixa com logo + links: Início, Produto, Blog, Farmácias, Depoimentos, Contato
- Botão destacado "Comprar online" que navega para `/vendas`
- Footer institucional compartilhado (reutilizando dados do footer atual)
- Design clean, profissional, paleta azul

**2. Home (`/`) — `pages/Home.tsx`**
- Hero com imagem do produto + frase de impacto + CTA "Saiba mais"
- Seção de 3-5 benefícios principais (cards)
- Seção "Como funciona" (passo a passo)
- Seção de segurança e eficácia
- Prévia de depoimentos (3 cards com link para /depoimentos)
- CTA final

**3. Produto (`/produto`) — `pages/Produto.tsx`**
- Descrição completa do shampoo
- Benefícios detalhados
- Diferenciais (seguro, eficaz, não agride)
- Indicação de uso
- Seção de ingredientes/tecnologia (Extrato de Neem)
- FAQ do produto

**4. Blog (`/blog`) — `pages/Blog.tsx`**
- Lista de artigos com título, resumo, imagem placeholder e data
- Artigos sobre piolhos, cuidados capilares, prevenção
- Layout em grid organizado

**5. Farmácias (`/farmacias`) — `pages/Farmacias.tsx`**
- Lista de farmácias parceiras (nome, localização)
- Layout simples e confiável
- Mensagem sobre presença no mercado

**6. Depoimentos (`/depoimentos`) — `pages/Depoimentos.tsx`**
- Lista completa de avaliações (reutilizando dados do TestimonialsSection)
- Layout estilo reviews com nome + comentário + estrelas

**7. Contato (`/contato`) — `pages/Contato.tsx`**
- Formulário: nome, email, mensagem
- Botão WhatsApp
- Informações de contato (email, telefone)

### Alterações em arquivos existentes

- **`src/App.tsx`**: Adicionar todas as novas rotas
- **`src/pages/Index.tsx`**: Renomear/mover para `src/pages/Vendas.tsx` (mantém tudo igual internamente)

### Arquivos novos (~10)

- `src/components/InstitutionalLayout.tsx` (navbar + footer institucional)
- `src/pages/Home.tsx`
- `src/pages/Produto.tsx`
- `src/pages/Blog.tsx`
- `src/pages/Farmacias.tsx`
- `src/pages/Depoimentos.tsx`
- `src/pages/Contato.tsx`
- `src/pages/Vendas.tsx` (atual Index.tsx movido)

### Detalhes técnicos

- A navbar institucional usará `react-router-dom` `Link`/`NavLink` para navegação entre páginas
- O botão "Comprar online" usará `<Link to="/vendas">` 
- A página `/vendas` continuará com seu próprio Header (o atual), independente do layout institucional
- Framer Motion será usado nas novas páginas para consistência visual
- Paleta de cores azul já existente será mantida
- Layout totalmente responsivo (mobile + desktop)
- Sem carrinho ou checkout nas páginas institucionais

