const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

interface RequestBody {
  payment_method: 'credit_card' | 'pix';
  transaction_amount: number;
  description?: string;
  // Card-only
  token?: string;
  installments?: number;
  payment_method_id?: string; // visa, master, etc.
  issuer_id?: string;
  // Common
  payer: {
    email: string;
    first_name?: string;
    last_name?: string;
    identification: { type: string; number: string };
  };
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: corsHeaders });

  try {
    const accessToken = Deno.env.get('MERCADOPAGO_ACCESS_TOKEN');
    if (!accessToken) throw new Error('MERCADOPAGO_ACCESS_TOKEN não configurado');

    const body: RequestBody = await req.json();

    if (!body.payment_method || !body.transaction_amount || !body.payer?.email) {
      return new Response(JSON.stringify({ error: 'Dados de pagamento incompletos' }), {
        status: 400,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    const payload: Record<string, unknown> = {
      transaction_amount: Number(body.transaction_amount.toFixed(2)),
      description: body.description || 'Compra Piocepse',
      payer: {
        email: body.payer.email,
        first_name: body.payer.first_name,
        last_name: body.payer.last_name,
        identification: body.payer.identification,
      },
    };

    if (body.payment_method === 'credit_card') {
      if (!body.token) {
        return new Response(JSON.stringify({ error: 'Token do cartão ausente' }), {
          status: 400,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        });
      }
      payload.token = body.token;
      payload.installments = body.installments || 1;
      if (body.payment_method_id) payload.payment_method_id = body.payment_method_id;
      if (body.issuer_id) payload.issuer_id = body.issuer_id;
    } else if (body.payment_method === 'pix') {
      payload.payment_method_id = 'pix';
    }

    const idempotencyKey = crypto.randomUUID();

    const response = await fetch('https://api.mercadopago.com/v1/payments', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${accessToken}`,
        'Content-Type': 'application/json',
        'X-Idempotency-Key': idempotencyKey,
      },
      body: JSON.stringify(payload),
    });

    const data = await response.json();

    if (!response.ok) {
      console.error('MP /v1/payments error:', JSON.stringify(data));
      return new Response(
        JSON.stringify({
          error: data.message || 'Falha ao processar pagamento',
          cause: data.cause,
          status_code: response.status,
        }),
        { status: response.status, headers: { ...corsHeaders, 'Content-Type': 'application/json' } },
      );
    }

    const pix = data?.point_of_interaction?.transaction_data;

    return new Response(
      JSON.stringify({
        id: data.id,
        status: data.status, // approved | pending | rejected | in_process
        status_detail: data.status_detail,
        payment_method_id: data.payment_method_id,
        qr_code: pix?.qr_code || null,
        qr_code_base64: pix?.qr_code_base64 || null,
        ticket_url: pix?.ticket_url || null,
      }),
      { status: 200, headers: { ...corsHeaders, 'Content-Type': 'application/json' } },
    );
  } catch (error: unknown) {
    console.error('process-payment error:', error);
    const message = error instanceof Error ? error.message : 'Erro desconhecido';
    return new Response(JSON.stringify({ error: message }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }
});
