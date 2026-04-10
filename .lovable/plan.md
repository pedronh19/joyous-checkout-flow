

# Integrar Frete Real com Melhor Envio

## Situacao Atual
- O `ShippingCalculator` usa dados mockados (PAC R$18,90, SEDEX R$32,50, Mini Envios R$14,20)
- O token do Melhor Envio **nao esta salvo** nos secrets do projeto — precisaremos solicitar que voce o adicione novamente

## Plano

### 1. Salvar o token do Melhor Envio
- Solicitar o secret `MELHORENVIO_ACCESS_TOKEN` via ferramenta de secrets

### 2. Criar Edge Function `calculate-shipping`
- Nova funcao em `supabase/functions/calculate-shipping/index.ts`
- Recebe: CEP de destino, dimensoes/peso do produto
- Chama a API do Melhor Envio (`https://melhorenvio.com.br/api/v2/me/shipment/calculate`)
- CEP de origem fixo (do vendedor)
- Retorna lista de opcoes: nome, preco, prazo
- Inclui CORS headers e tratamento de erros

### 3. Atualizar ShippingCalculator
- Substituir mock por chamada real via `supabase.functions.invoke('calculate-shipping')`
- Enviar CEP digitado pelo usuario
- Exibir opcoes reais retornadas pela API
- Tratar erros (CEP invalido, API indisponivel)

### Detalhes Tecnicos

**Edge Function — payload enviado ao Melhor Envio:**
```
POST https://melhorenvio.com.br/api/v2/me/shipment/calculate
Authorization: Bearer {token}
Body: { from: { postal_code }, to: { postal_code }, products: [{ width, height, length, weight }] }
```

**Dados do produto (fixos):** dimensoes e peso do Shampoo Piocepse 200ml serao definidos como constantes na edge function.

**Ambiente:** Sera usado o endpoint de producao (`melhorenvio.com.br`). Se voce estiver em sandbox, usaremos `sandbox.melhorenvio.com.br`.

