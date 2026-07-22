## Problema

Você compartilhou novas credenciais de produção do Mercado Pago. Isso indica que as credenciais atuais podem estar desatualizadas/inválidas — o que explica falhas no recebimento dos pagamentos.

⚠️ **Importante:** você colou o Access Token e o Client Secret no chat. Recomendo **regenerá-los** no painel do Mercado Pago após atualizarmos, porque credenciais expostas em chat devem ser consideradas comprometidas.

## Plano

1. **Atualizar os secrets no backend** (via formulário seguro, não colando de novo):
   - `MERCADOPAGO_ACCESS_TOKEN` → novo `APP_USR-5670...`
   - `MERCADOPAGO_PUBLIC_KEY` → novo `APP_USR-f132...`
   - (Client ID e Client Secret não são usados pelo código atual — apenas necessários se implementarmos OAuth/split payments no futuro. Podemos guardá-los, mas não são urgentes.)

2. **Validar a nova conta** chamando a Edge Function `mp-account-info` para confirmar:
   - Nome/nickname da conta
   - CNPJ
   - `is_test_account: false` (conta real de produção)
   - Site: MLB (Brasil)

3. **Testar end-to-end** com uma cotação Pix de R$ 1,00 para garantir que:
   - `create-preference` / `process-payment` autenticam com o novo token
   - O QR Code Pix é gerado
   - `check-payment-status` retorna `approved` após pagamento

4. **Revisar logs recentes** das funções `process-payment` e `check-payment-status` para identificar se há algum erro específico além de credencial (ex: rejeição por bandeira, valor mínimo, etc.).

5. **Após confirmar funcionamento**, orientar você a revogar as credenciais coladas no chat e gerar novas no painel do MP → atualizamos os secrets novamente.

## Detalhes técnicos

- Os 3 Edge Functions que dependem do token (`create-preference`, `process-payment`, `check-payment-status`, `mp-account-info`) leem `Deno.env.get('MERCADOPAGO_ACCESS_TOKEN')` — a troca do secret é aplicada automaticamente no próximo cold-start (sem redeploy manual).
- A `MERCADOPAGO_PUBLIC_KEY` é servida pela função `get-mp-public-key` e usada no browser para tokenizar cartão via SDK v2 (já carregado no `index.html`).
- Nenhuma mudança de código é necessária — só rotação de secrets e validação.
