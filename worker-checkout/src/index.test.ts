// Testes do Worker bonelli-checkout — sem rede: o fetch da InfinitePay é
// injetado como falso. Roda com: npm test   (node --test, igual ao Worker
// do cofre Centralboni).
import test from "node:test";
import assert from "node:assert/strict";
import worker, {
  buildInfinitePayPayload,
  handleCriarCheckout,
  validateCheckoutRequest,
  type CheckoutRequest,
  type Env,
} from "./index.ts";

const BASE: CheckoutRequest = {
  handle: "brabalab",
  order_nsu: "posto-w3-projeto-arquitetonico-pix-123",
  description: "Projeto Arquitetônico — à vista no Pix",
  amountCentavos: 99700,
  method: "pix",
};

function fakeFetch(capture: { url?: string; init?: RequestInit }, status = 200, body: unknown = {}) {
  return (async (url: string, init: RequestInit) => {
    capture.url = url;
    capture.init = init;
    return new Response(JSON.stringify(body), { status });
  }) as unknown as typeof fetch;
}

test("pix: preço cheio + desconto de 15% só no Pix, sem desligar nada", () => {
  const payload = buildInfinitePayPayload(BASE);
  assert.equal(payload.handle, "brabalab");
  assert.deepEqual(payload.items, [
    { description: "Projeto Arquitetônico — à vista no Pix", price: 99700, quantity: 1 },
  ]);
  assert.deepEqual(payload.options, { single_payment: true, discounts: { pix: 15 } });
});

test("cartao: Pix desligado, sem desconto, single_payment sempre", () => {
  const payload = buildInfinitePayPayload({ ...BASE, method: "cartao", amountCentavos: 199400 });
  assert.deepEqual(payload.items, [
    { description: "Projeto Arquitetônico — à vista no Pix", price: 199400, quantity: 1 },
  ]);
  assert.deepEqual(payload.options, {
    single_payment: true,
    payment_methods_enabled: { pix: false },
  });
});

test("validação rejeita method, valor e campos obrigatórios", () => {
  assert.equal(validateCheckoutRequest({ ...BASE, method: "boleto" }).ok, false);
  assert.equal(validateCheckoutRequest({ ...BASE, method: undefined }).ok, false);
  assert.equal(validateCheckoutRequest({ ...BASE, amountCentavos: 99 }).ok, false);
  assert.equal(validateCheckoutRequest({ ...BASE, amountCentavos: 997.5 }).ok, false);
  assert.equal(validateCheckoutRequest({ ...BASE, amountCentavos: "99700" }).ok, false);
  assert.equal(validateCheckoutRequest({ ...BASE, handle: "" }).ok, false);
  assert.equal(validateCheckoutRequest({ ...BASE, handle: "braba lab" }).ok, false);
  assert.equal(validateCheckoutRequest({ ...BASE, order_nsu: "" }).ok, false);
  assert.equal(validateCheckoutRequest({ ...BASE, description: "" }).ok, false);
  assert.equal(validateCheckoutRequest(null).ok, false);
  assert.equal(validateCheckoutRequest({ ...BASE }).ok, true);
});

test("sem chave: 503 api_key_nao_configurada e NENHUMA chamada à InfinitePay", async () => {
  const capture: { url?: string; init?: RequestInit } = {};
  const res = await handleCriarCheckout({}, BASE, null, fakeFetch(capture));
  assert.equal(res.status, 503);
  const body = (await res.json()) as Record<string, unknown>;
  assert.equal(body.error, "api_key_nao_configurada");
  assert.equal(capture.url, undefined);
});

test("com chave: chama a InfinitePay com X-Api-Key e devolve a URL", async () => {
  const capture: { url?: string; init?: RequestInit } = {};
  const env: Env = { INFINITE_PAY_API_KEY: "inchk_teste_falso" };
  const res = await handleCriarCheckout(
    env,
    BASE,
    "https://bonicripto.github.io",
    fakeFetch(capture, 200, { url: "https://checkout.infinitepay.io/abc123" }),
  );
  assert.equal(res.status, 200);
  const body = (await res.json()) as Record<string, unknown>;
  assert.equal(body.url, "https://checkout.infinitepay.io/abc123");
  assert.equal(body.method, "pix");
  assert.equal(capture.url, "https://api.checkout.infinitepay.io/links");
  const headers = new Headers(capture.init?.headers);
  assert.equal(headers.get("X-Api-Key"), "inchk_teste_falso");
  const sent = JSON.parse(String(capture.init?.body)) as Record<string, unknown>;
  assert.deepEqual(sent.options, { single_payment: true, discounts: { pix: 15 } });
  assert.equal(res.headers.get("Access-Control-Allow-Origin"), "https://bonicripto.github.io");
});

test("InfinitePay recusando: repassa o status e o código, sem vazar nada", async () => {
  const env: Env = { INFINITE_PAY_API_KEY: "inchk_teste_falso" };
  const res = await handleCriarCheckout(
    env,
    BASE,
    null,
    fakeFetch({}, 403, { error: "external_checkout_not_enabled" }),
  );
  assert.equal(res.status, 403);
  const body = (await res.json()) as Record<string, unknown>;
  assert.equal(body.error, "infinitepay_error");
  assert.match(String(body.message), /external_checkout_not_enabled/);
  assert.doesNotMatch(JSON.stringify(body), /inchk_/);
});

test("GET /health responde ok", async () => {
  const res = await worker.fetch(new Request("https://worker/health"), {});
  assert.equal(res.status, 200);
  assert.deepEqual(await res.json(), { ok: true, service: "bonelli-checkout" });
});

test("origem fora da lista é barrada no POST", async () => {
  const req = new Request("https://worker/criar-checkout", {
    method: "POST",
    headers: { Origin: "https://site-malicioso.example", "Content-Type": "application/json" },
    body: JSON.stringify(BASE),
  });
  const res = await worker.fetch(req, { INFINITE_PAY_API_KEY: "inchk_teste_falso" });
  assert.equal(res.status, 403);
  assert.equal(((await res.json()) as Record<string, unknown>).error, "origin_nao_permitida");
});

test("rota desconhecida dá 404", async () => {
  const res = await worker.fetch(new Request("https://worker/nao-existe"), {});
  assert.equal(res.status, 404);
});
