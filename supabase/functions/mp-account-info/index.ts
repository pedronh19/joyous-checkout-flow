import { corsHeaders } from 'npm:@supabase/supabase-js@2/cors'

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders })
  }

  try {
    const accessToken = Deno.env.get('MERCADOPAGO_ACCESS_TOKEN')
    if (!accessToken) {
      return new Response(JSON.stringify({ error: 'Token não configurado' }), {
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      })
    }

    const res = await fetch('https://api.mercadopago.com/users/me', {
      headers: { Authorization: `Bearer ${accessToken}` },
    })

    if (!res.ok) {
      const errText = await res.text()
      return new Response(
        JSON.stringify({ error: 'Falha ao consultar conta', status: res.status, detail: errText }),
        { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      )
    }

    const user = await res.json()

    // Mask email for safety
    const maskEmail = (email: string | undefined) => {
      if (!email) return null
      const [local, domain] = email.split('@')
      return `${local.slice(0, 3)}***@${domain}`
    }

    const info = {
      nickname: user.nickname ?? null,
      first_name: user.first_name ?? null,
      last_name: user.last_name ?? null,
      email_masked: maskEmail(user.email),
      identification_type: user.identification?.type ?? null, // CPF ou CNPJ
      site_id: user.site_id ?? null,
      is_test_account: user.tags?.includes('test_user') ?? false,
      account_type: user.identification?.type === 'CNPJ' ? 'Pessoa Jurídica (CNPJ)' : 'Pessoa Física (CPF)',
    }

    return new Response(JSON.stringify(info), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      status: 200,
    })
  } catch (e) {
    return new Response(JSON.stringify({ error: String(e) }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    })
  }
})
