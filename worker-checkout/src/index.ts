// Bonelli Arquitetura — checkout travado da InfinitePay (Cloudflare Worker).
//
// Por que existe: a página de orçamento chamava a API da InfinitePay direto
// do navegador, sem chave e sem travar o método. O checkout da InfinitePay
// mostra Pix e cartão juntos — um cliente podia escolher o valor de à vista
// e pagar no cartão por esse valor (o golpe que o Vítor encontrou testando
// a página do Posto W3). Este Worker cria o link no servidor, com a chave
// guardada como segredo:
//
//   - method "cartao": o link nasce SEM Pix (só cartão aparece). O cartão
//     não pode ser desligado — ele fica sempre ligado (doc oficial) — então
//     travar o cartão é desligar o Pix.
//   - method "pix": o link nasce no preço CHEIO com options.discounts
//     {"pix": 15}: a própria InfinitePay aplica os 15% só no Pix. Pix sai
//     R$ 847,45 sobre R$ 997; cartão sai R$ 997 cheio. Pagar cartão no valor
//     de à vista fica impossível, porque o valor de à vista não existe mais
//     como preço — só como desconto dentro do checkout.
//
// A chave da API (inchk_...) vive como segredo do Worker
// (INFINITE_PAY_API_KEY) — nunca no repo, nunca no bundle do site, nunca
// nos logs. Sem ela, o Worker responde erro claro ("api_key_nao_configurada")
// e não cria nada.
//
// Rotas:
//   GET  /health          -> 200 {ok: true, service: "bonelli-checkout"}
//   POST /criar-checkout  {handle, order_nsu, description, amountCentavos, method}
//                         -> 200 {url, order_nsu, method} | 4xx/5xx {error, message}
//   OPTIONS *             -> 204 (preflight CORS)
//
// Segurança — mesmo desenho do Worker do cofre Centralboni: o endpoint é
// público por desenho e o CORS só libera o site no GitHub Pages (+ localhost
// em dev). A proteção real é (1) a chave ficar só no servidor e (2) o link
// nascer com single_payment: true (um pagamento só, depois o link morre).
// O Worker valida o formato do que vem do navegador, mas o desconto é
// aplicado pela InfinitePay, nunca pelo front-end.

export interface Env {
  INFINITE_PAY_API_KEY?: string;
}

export type PaymentMethod = "pix" | "cartao";

export interface CheckoutRequest {
  handle: string;
  order_nsu: string;
  description: string;
  amountCentavos: number;
  method: PaymentMethod;
}

// Origens que podem chamar a API a partir do navegador. O site no ar é o
// GitHub Pages; localhost só para desenvolvimento local.
const ALLOWED_ORIGINS = [
  "https://bonicripto.github.io",
  "http://localhost:5173",
  "http://localhost:4173",
  "http://127.0.0.1:5173",
];

const INFINITEPAY_LINKS_URL = "https://api.checkout.infinitepay.io/links";

// Desconto do Pix, em %. A InfinitePay aplica sobre o preço cheio, então
// R$ 997 vira R$ 847,45 no Pix e continua R$ 997 no cartão. Valor exato,
// sem arredondamento do nosso lado.
const PIX_DISCOUNT_PERCENT = 15;

// Valor mínimo que a InfinitePay cobra, em centavos (R$ 1,00).
const MIN_AMOUNT_CENTAVOS = 100;

function corsHeaders(origin: string | null): Record<string, string> {
  const allow = origin && ALLOWED_ORIGINS.includes(origin) ? origin : ALLOWED_ORIGINS[0];
  return {
    "Access-Control-Allow-Origin": allow,
    "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Access-Control-Max-Age": "86400",
  };
}

function isAllowedOrigin(origin: string | null): boolean {
  return origin === null || ALLOWED_ORIGINS.includes(origin);
}

function json(body: unknown, status: number, origin: string | null): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json", ...corsHeaders(origin) },
  });
}

type ValidationResult =
  | { ok: true; value: CheckoutRequest }
  | { ok: false; error: string; message: string };

function invalid(error: string, message: string): ValidationResult {
  return { ok: false, error, message };
}

export function validateCheckoutRequest(body: unknown): ValidationResult {
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return invalid(
      "payload_invalido",
      "Envie um JSON com handle, order_nsu, description, amountCentavos e method.",
    );
  }
  const b = body as Record<string, unknown>;

  const handle = typeof b.handle === "string" ? b.handle.trim() : "";
  if (!handle || /\s/.test(handle) || handle.length > 64) {
    return invalid("handle_invalido", "handle inválida: use a InfiniteTag sem '$' e sem espaços.");
  }

  const orderNsu = typeof b.order_nsu === "string" ? b.order_nsu.trim() : "";
  if (!orderNsu || orderNsu.length > 128) {
    return invalid("order_nsu_invalido", "order_nsu é obrigatório (até 128 caracteres).");
  }

  const description = typeof b.description === "string" ? b.description.trim() : "";
  if (!description || description.length > 255) {
    return invalid("description_invalida", "description é obrigatória (até 255 caracteres).");
  }

  const amount = b.amountCentavos;
  if (typeof amount !== "number" || !Number.isInteger(amount) || amount < MIN_AMOUNT_CENTAVOS) {
    return invalid(
      "amount_invalido",
      "amountCentavos tem que ser um inteiro em centavos, no mínimo 100 (R$ 1,00).",
    );
  }

  if (b.method !== "pix" && b.method !== "cartao") {
    return invalid("method_invalido", 'method tem que ser "pix" ou "cartao".');
  }

  return {
    ok: true,
    value: { handle, order_nsu: orderNsu, description, amountCentavos: amount, method: b.method },
  };
}

// ---------------------------------------------------------------------------
// INCERTEZA DOCUMENTADA — formato de options.payment_methods_enabled
// ---------------------------------------------------------------------------
// A documentação oficial (https://www.infinitepay.io/checkout-documentacao,
// lida em 2026-12-09) afirma apenas duas coisas sobre esse campo:
//
//   - "Não dá para desligar o cartão. Ele fica sempre ligado."
//   - "Em options.payment_methods_enabled, você escolhe só se o Pix entra."
//
// Ela NÃO mostra o formato JSON do campo, e nenhuma busca pública (docs de
// terceiros, drivers open source, exemplos de código) trouxe um exemplo dele.
// O formato implementado abaixo é o mais provável por analogia com o outro
// campo de options que usa chaves por método — discounts: {"pix": 5} (doc
// oficial, com as chaves aceitas "pix" e "credit_card") — ou seja, objeto
// com flags booleanas por método:
//
//   payment_methods_enabled: { pix: false }
//
// Se a InfinitePay recusar a criação do link (400) por causa desse campo,
// a primeira alternativa a tentar é { pix: false, credit_card: true }.
// NÃO foi inventado nenhum outro campo: só payment_methods_enabled, que é
// o campo que a documentação oficial nomeia para isso.
// ---------------------------------------------------------------------------

export function buildInfinitePayPayload(req: CheckoutRequest): Record<string, unknown> {
  const options: Record<string, unknown> = { single_payment: true };

  if (req.method === "cartao") {
    // Só cartão: desliga o Pix. O cartão fica sempre ligado por desenho
    // da InfinitePay — não existe como desligá-lo.
    options.payment_methods_enabled = { pix: false };
  } else {
    // Pix: preço cheio + desconto de 15% aplicado pela InfinitePay SÓ no
    // Pix. O cartão continua aparecendo, mas pelo preço cheio — o golpe
    // (cartão no valor de à vista) fica impossível.
    options.discounts = { pix: PIX_DISCOUNT_PERCENT };
  }

  return {
    handle: req.handle,
    order_nsu: req.order_nsu,
    items: [{ description: req.description, price: req.amountCentavos, quantity: 1 }],
    options,
  };
}

export async function handleCriarCheckout(
  env: Env,
  body: unknown,
  origin: string | null,
  fetchFn: typeof fetch = fetch,
): Promise<Response> {
  const parsed = validateCheckoutRequest(body);
  if (!parsed.ok) {
    return json({ error: parsed.error, message: parsed.message }, 400, origin);
  }

  const apiKey = env.INFINITE_PAY_API_KEY;
  if (!apiKey) {
    return json(
      {
        error: "api_key_nao_configurada",
        message:
          "Chave da InfinitePay não configurada no Worker. Configure o segredo INFINITE_PAY_API_KEY com: wrangler secret put INFINITE_PAY_API_KEY",
      },
      503,
      origin,
    );
  }

  const req = parsed.value;
  const payload = buildInfinitePayPayload(req);

  let upstream: Response;
  try {
    upstream = await fetchFn(INFINITEPAY_LINKS_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json", "X-Api-Key": apiKey },
      body: JSON.stringify(payload),
    });
  } catch {
    return json(
      {
        error: "infinitepay_indisponivel",
        message: "Não foi possível falar com a InfinitePay agora. Tente de novo.",
      },
      502,
      origin,
    );
  }

  const data = (await upstream.json().catch(() => ({}))) as Record<string, unknown>;
  if (!upstream.ok || typeof data.url !== "string" || !data.url) {
    const detail =
      typeof data.error === "string"
        ? data.error
        : typeof data.message === "string"
          ? data.message
          : null;
    return json(
      {
        error: "infinitepay_error",
        message:
          "A InfinitePay recusou a criação do checkout." + (detail ? ` (${detail})` : ""),
      },
      upstream.status >= 400 && upstream.status < 600 ? upstream.status : 502,
      origin,
    );
  }

  return json({ url: data.url, order_nsu: req.order_nsu, method: req.method }, 200, origin);
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    const origin = request.headers.get("Origin");

    // Preflight CORS.
    if (request.method === "OPTIONS") {
      if (!isAllowedOrigin(origin)) {
        return json({ error: "origin_nao_permitida" }, 403, origin);
      }
      return new Response(null, { status: 204, headers: corsHeaders(origin) });
    }

    if (!isAllowedOrigin(origin)) {
      return json(
        { error: "origin_nao_permitida", message: "Origem não autorizada a chamar este checkout." },
        403,
        origin,
      );
    }

    if (url.pathname === "/health" && request.method === "GET") {
      return json({ ok: true, service: "bonelli-checkout" }, 200, origin);
    }

    if (url.pathname === "/criar-checkout") {
      if (request.method !== "POST") {
        return json({ error: "metodo_nao_permitido" }, 405, origin);
      }
      const body: unknown = await request.json().catch(() => null);
      return handleCriarCheckout(env, body, origin);
    }

    return json({ error: "not_found" }, 404, origin);
  },
};
