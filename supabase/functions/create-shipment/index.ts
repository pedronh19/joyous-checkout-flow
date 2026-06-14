const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

const ME_URLS = [
  'https://melhorenvio.com.br/api/v2/me/cart',
  'https://sandbox.melhorenvio.com.br/api/v2/me/cart',
];

// Remetente (Piocepse)
const FROM = {
  name: '64.163.161 PEDRO NOVAIS HARTE - ME',
  phone: '24998647969',
  email: 'vendas@piocepse.com.br',
  company_document: '64163161000189', // CNPJ
  address: 'Rua Marechal Floriano Peixoto',
  complement: 'Apartamento 204',
  number: '303',
  district: 'Centro',
  city: 'Petrópolis',
  state_abbr: 'RJ',
  country_id: 'BR',
  postal_code: '25610081',
};

// Dimensões do Shampoo Piocepse 200ml
const VOLUME = { height: 18, width: 6, length: 6, weight: 0.25 };

interface Body {
  service_id: number;
  buyer: {
    name: string;
    email: string;
    phone: string;
    cpf: string; // só dígitos
    address: string;
    number: string;
    complement?: string;
    district: string;
    city: string;
    state: string;
    cep: string; // só dígitos
  };
  items: { name: string; quantity: number; unitary_value: number }[];
  insurance_value: number;
  payment_id?: string | number;
}

async function callME(token: string, payload: Record<string, unknown>) {
  const headers = {
    Authorization: `Bearer ${token}`,
    'Content-Type': 'application/json',
    Accept: 'application/json',
    'User-Agent': 'Piocepse vendas@piocepse.com.br',
  };
  const attempts: Array<{ url: string; status: number; body: string }> = [];
  for (const url of ME_URLS) {
    const r = await fetch(url, { method: 'POST', headers, body: JSON.stringify(payload) });
    const text = await r.text();
    console.log(`[create-shipment] ${url} -> ${r.status}: ${text.slice(0, 500)}`);
    if (r.ok) {
      try {
        return { ok: true, data: JSON.parse(text), attempts };
      } catch {
        return { ok: true, data: text, attempts };
      }
    }
    attempts.push({ url, status: r.status, body: text });
    if (r.status === 401 || r.status === 403 || r.status === 422) continue;
    return { ok: false, error: text, status: r.status, attempts };
  }
  return { ok: false, error: 'Falha em todas as URLs do Melhor Envio', attempts };
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: corsHeaders });

  try {
    const token = Deno.env.get('MELHORENVIO_ACCESS_TOKEN');
    if (!token) {
      return new Response(JSON.stringify({ error: 'Token Melhor Envio não configurado' }), {
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    const body: Body = await req.json();

    if (!body.service_id || !body.buyer?.cep || !body.items?.length) {
      return new Response(JSON.stringify({ error: 'Dados de envio incompletos' }), {
        status: 400,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    // Se o CEP de destino for igual ao de origem, o Melhor Envio bloqueia
    // (remetente == destinatário). Tratamos como entrega local/manual.
    const destCep = body.buyer.cep.replace(/\D/g, '');
    if (destCep === FROM.postal_code) {
      console.log('[create-shipment] CEP destino == origem, entrega local sinalizada');
      return new Response(
        JSON.stringify({
          success: true,
          local_delivery: true,
          message:
            'Entrega local: pedido será entregue diretamente pela Piocepse (mesmo CEP do remetente).',
          shipment: null,
        }),
        { status: 200, headers: { ...corsHeaders, 'Content-Type': 'application/json' } },
      );
    }

    const totalQty = body.items.reduce((s, i) => s + i.quantity, 0);
    const volumes = Array.from({ length: totalQty }, () => ({ ...VOLUME }));

    const payload = {
      service: body.service_id,
      from: FROM,
      to: {
        name: body.buyer.name,
        phone: body.buyer.phone.replace(/\D/g, ''),
        email: body.buyer.email,
        document: body.buyer.cpf.replace(/\D/g, ''),
        address: body.buyer.address,
        complement: body.buyer.complement || '',
        number: body.buyer.number,
        district: body.buyer.district,
        city: body.buyer.city,
        state_abbr: body.buyer.state.toUpperCase().slice(0, 2),
        country_id: 'BR',
        postal_code: body.buyer.cep.replace(/\D/g, ''),
      },
      products: body.items.map((i) => ({
        name: i.name,
        quantity: i.quantity,
        unitary_value: Number(i.unitary_value.toFixed(2)),
      })),
      volumes,
      options: {
        insurance_value: Number((body.insurance_value || 0).toFixed(2)),
        receipt: false,
        own_hand: false,
        reverse: false,
        non_commercial: true,
      },
    };

    const result = await callME(token, payload);

    if (!result.ok) {
      return new Response(JSON.stringify({ error: 'Falha ao criar envio', detail: result.error, attempts: result.attempts }), {
        status: 200,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    return new Response(JSON.stringify({ success: true, shipment: result.data }), {
      status: 200,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  } catch (err) {
    console.error('create-shipment error:', err);
    const msg = err instanceof Error ? err.message : 'erro';
    return new Response(JSON.stringify({ error: msg }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }
});
