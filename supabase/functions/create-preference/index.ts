const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
}

interface RequestBody {
  items: CartItem[];
  payer: {
    name: string;
    email: string;
    phone: string;
    cpf: string;
  };
  shipping: {
    cost: number;
    address: {
      zip_code: string;
      street_name: string;
      street_number: string;
      neighborhood: string;
      city: string;
      state: string;
    };
  } | null;
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }

  try {
    const accessToken = Deno.env.get('MERCADOPAGO_ACCESS_TOKEN');
    if (!accessToken) {
      throw new Error('MERCADOPAGO_ACCESS_TOKEN is not configured');
    }

    const body: RequestBody = await req.json();

    if (!body.items || body.items.length === 0) {
      return new Response(
        JSON.stringify({ error: 'Items are required' }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    const mpItems = body.items.map((item) => ({
      id: item.id,
      title: item.name,
      quantity: item.quantity,
      unit_price: item.price,
      currency_id: 'BRL',
    }));

    // Add shipping as an item if present
    if (body.shipping && body.shipping.cost > 0) {
      mpItems.push({
        id: 'shipping',
        title: 'Frete',
        quantity: 1,
        unit_price: body.shipping.cost,
        currency_id: 'BRL',
      });
    }

    const [firstName, ...lastNameParts] = (body.payer?.name || '').split(' ');

    const preference = {
      items: mpItems,
      payer: {
        name: firstName || '',
        surname: lastNameParts.join(' ') || '',
        email: body.payer?.email || '',
        phone: {
          number: body.payer?.phone || '',
        },
        identification: {
          type: 'CPF',
          number: (body.payer?.cpf || '').replace(/\D/g, ''),
        },
      },
      shipments: body.shipping?.address ? {
        receiver_address: {
          zip_code: body.shipping.address.zip_code,
          street_name: body.shipping.address.street_name,
          street_number: parseInt(body.shipping.address.street_number) || 0,
          city_name: body.shipping.address.city,
          state_name: body.shipping.address.state,
        },
      } : undefined,
      back_urls: {
        success: `${req.headers.get('origin') || 'https://id-preview--fd669262-d7a1-4813-9742-63dc95d52c0f.lovable.app'}/?payment=success`,
        failure: `${req.headers.get('origin') || 'https://id-preview--fd669262-d7a1-4813-9742-63dc95d52c0f.lovable.app'}/?payment=failure`,
        pending: `${req.headers.get('origin') || 'https://id-preview--fd669262-d7a1-4813-9742-63dc95d52c0f.lovable.app'}/?payment=pending`,
      },
      auto_return: 'approved',
      statement_descriptor: 'PIOCEPSE',
    };

    const response = await fetch('https://api.mercadopago.com/checkout/preferences', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${accessToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(preference),
    });

    const data = await response.json();

    if (!response.ok) {
      console.error('Mercado Pago error:', JSON.stringify(data));
      throw new Error(`Mercado Pago API error [${response.status}]: ${JSON.stringify(data)}`);
    }

    return new Response(
      JSON.stringify({
        init_point: data.init_point,
        sandbox_init_point: data.sandbox_init_point,
        id: data.id,
      }),
      {
        status: 200,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      }
    );
  } catch (error: unknown) {
    console.error('Error creating preference:', error);
    const message = error instanceof Error ? error.message : 'Unknown error';
    return new Response(
      JSON.stringify({ error: message }),
      {
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      }
    );
  }
});
