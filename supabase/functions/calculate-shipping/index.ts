const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}

// Tenta produção primeiro; se o token for sandbox, usa sandbox
const MELHOR_ENVIO_URLS = [
  'https://melhorenvio.com.br/api/v2/me/shipment/calculate',
  'https://sandbox.melhorenvio.com.br/api/v2/me/shipment/calculate',
]
const ORIGIN_CEP = '25610081'

// Dimensões do Shampoo Piocepse 200ml
const PRODUCT = {
  id: 'shampoo-piocepse-200ml',
  width: 6,
  height: 18,
  length: 6,
  weight: 0.25,
  insurance_value: 26.90,
  quantity: 1,
}

async function callMelhorEnvio(token: string, payload: Record<string, unknown>) {
  const headers = {
    'Authorization': `Bearer ${token}`,
    'Content-Type': 'application/json',
    'Accept': 'application/json',
    'User-Agent': 'Piocepse piocepse@email.com',
  }
  const body = JSON.stringify(payload)

  for (const url of MELHOR_ENVIO_URLS) {
    const response = await fetch(url, { method: 'POST', headers, body })

    if (response.ok) {
      return { ok: true, data: await response.json() }
    }

    const errorText = await response.text()
    console.error(`Melhor Envio [${url}] error [${response.status}]:`, errorText)

    // If 401/403, try next URL (might be wrong environment)
    if (response.status === 401 || response.status === 403) continue

    // For 422 validation errors, also try next URL (sandbox vs prod mismatch)
    if (response.status === 422) continue

    // Other errors, stop trying
    return { ok: false, error: errorText }
  }

  return { ok: false, error: 'Nenhuma URL do Melhor Envio respondeu com sucesso' }
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders })
  }

  try {
    const token = Deno.env.get('MELHORENVIO_ACCESS_TOKEN')
    if (!token) {
      return new Response(JSON.stringify({ error: 'Token do Melhor Envio não configurado', options: [] }), {
        status: 200,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      })
    }

    const { cep } = await req.json()
    const cleanCep = (cep || '').replace(/\D/g, '')

    if (cleanCep.length !== 8) {
      return new Response(JSON.stringify({ error: 'CEP inválido', options: [] }), {
        status: 200,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      })
    }

    const payload = {
      from: { postal_code: ORIGIN_CEP },
      to: { postal_code: cleanCep },
      products: [PRODUCT],
    }

    const result = await callMelhorEnvio(token, payload)

    if (!result.ok) {
      console.error('Melhor Envio failed:', result.error)
      const errorMsg = typeof result.error === 'string' && result.error.includes('cep_destino')
        ? 'CEP de destino não encontrado. Verifique o CEP informado.'
        : 'Erro ao consultar frete. Tente novamente.'
      return new Response(JSON.stringify({ error: errorMsg, options: [] }), {
        status: 200,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      })
    }

    const data = result.data
    console.log('[calculate-shipping] raw first item:', JSON.stringify(Array.isArray(data) ? data[0] : data))
    const options = (Array.isArray(data) ? data : [])
      .filter((s: any) => !s.error && s.price && s.delivery_time)
      .map((s: any) => ({
        service_id: s.id,
        name: s.name,
        company: s.company?.name || '',
        price: parseFloat(s.price) || 0,
        days: s.delivery_time || 0,
      }))

    return new Response(JSON.stringify({ options, _debug: Array.isArray(data) ? data[0] : data }), {
      status: 200,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    })
  } catch (err) {
    console.error('calculate-shipping error:', err)
    return new Response(JSON.stringify({ error: 'Erro interno ao calcular frete', options: [] }), {
      status: 200,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    })
  }
})
