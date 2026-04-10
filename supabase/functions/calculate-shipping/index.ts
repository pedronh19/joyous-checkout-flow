const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}

const MELHOR_ENVIO_URL = 'https://melhorenvio.com.br/api/v2/me/shipment/calculate'
const ORIGIN_CEP = '01001000' // CEP de origem do vendedor — ajuste conforme necessário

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

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders })
  }

  try {
    const token = Deno.env.get('MELHORENVIO_ACCESS_TOKEN')
    if (!token) {
      return new Response(JSON.stringify({ error: 'Token do Melhor Envio não configurado' }), {
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      })
    }

    const { cep } = await req.json()
    const cleanCep = (cep || '').replace(/\D/g, '')

    if (cleanCep.length !== 8) {
      return new Response(JSON.stringify({ error: 'CEP inválido' }), {
        status: 400,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      })
    }

    const payload = {
      from: { postal_code: ORIGIN_CEP },
      to: { postal_code: cleanCep },
      products: [PRODUCT],
    }

    const response = await fetch(MELHOR_ENVIO_URL, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
        'Accept': 'application/json',
        'User-Agent': 'Piocepse piocepse@email.com',
      },
      body: JSON.stringify(payload),
    })

    if (!response.ok) {
      const errorText = await response.text()
      console.error(`Melhor Envio API error [${response.status}]:`, errorText)
      return new Response(JSON.stringify({ error: 'Erro ao consultar frete' }), {
        status: 502,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      })
    }

    const data = await response.json()

    // Filter only services that have no errors and map to simple format
    const options = (Array.isArray(data) ? data : [])
      .filter((s: any) => !s.error && s.price && s.delivery_time)
      .map((s: any) => ({
        name: s.name,
        company: s.company?.name || '',
        price: parseFloat(s.price) || 0,
        days: s.delivery_time || 0,
      }))

    return new Response(JSON.stringify({ options }), {
      status: 200,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    })
  } catch (err) {
    console.error('calculate-shipping error:', err)
    return new Response(JSON.stringify({ error: 'Erro interno ao calcular frete' }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    })
  }
})
