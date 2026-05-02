Remover os ícones (círculos com símbolos do WhatsApp e e-mail) dos dois botões de contato na seção "Fale Conosco" da página `/contato`.

## Mudanças em `src/pages/Contato.tsx`

Nos dois cards (`<motion.a>` do WhatsApp e do E-mail) dentro do hero:

- Remover o `<div>` com a bolinha de fundo e o ícone (`MessageCircle` e `Mail`).
- Remover o `gap-4` e o layout `flex-row items-center` deixando apenas o bloco de texto alinhado à esquerda.
- Remover o import `MessageCircle` e `Mail` de `lucide-react` (mantendo `Send` que é usado no botão do formulário).

Resultado: cards mais limpos, apenas com título ("WhatsApp" / "E-mail"), contato e a linha de destaque ("Resposta rápida" / "Envie um e-mail"), preservando o hover, borda e sombra atuais.

Nada mais é alterado (formulário, hero, animações permanecem iguais).