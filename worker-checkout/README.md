# Bonelli Checkout — Worker da InfinitePay com método travado

Worker que cria links de checkout da InfinitePay para as páginas de
orçamento do Bonelli Arquitetura, com o método de pagamento **travado** na
hora da criação — o golpe que o Vítor encontrou testando o Posto W3 (escolher
o valor de à vista e pagar no cartão por ele) fica impossível.

## Como trava

A página sempre envia o **preço cheio no cartão** (`amountCentavos`) + o
`method` escolhido no aceite (`"pix"` ou `"cartao"`). O Worker cria o link
assim:

| method | o que o Worker manda para a InfinitePay | resultado no checkout |
| --- | --- | --- |
| `"cartao"` | `options.payment_methods_enabled: { pix: false }` + `single_payment: true` | só cartão aparece; Pix nem existe no link |
| `"pix"` | `options.discounts: { pix: 15 }` + `single_payment: true`, preço cheio | Pix sai com 15% off (R$ 997 → R$ 847,45); cartão sai R$ 997 cheio |

O cartão não pode ser desligado — ele fica sempre ligado (doc oficial).
Travar o cartão é, portanto, desligar o Pix. No Pix não precisa desligar o
cartão: como o desconto é aplicado pela própria InfinitePay só no Pix, pagar
no cartão sai sempre pelo preço cheio.

## Rotas

- `GET /health` → `200 {ok: true, service: "bonelli-checkout"}`
- `POST /criar-checkout` com
  `{handle, order_nsu, description, amountCentavos, method}` →
  `200 {url, order_nsu, method}` ou erro `{error, message}`:
  - `400` `payload_invalido` / `handle_invalido` / `order_nsu_invalido` /
    `description_invalida` / `amount_invalido` / `method_invalido`
  - `403` `origin_nao_permitida` (origem fora da lista do CORS)
  - `502` `infinitepay_indisponivel` / `infinitepay_error`
  - `503` `api_key_nao_configurada` — **sem a chave, nada é criado**

CORS libera só `https://bonicripto.github.io` (+ localhost em dev), igual ao
Worker do cofre Centralboni. O endpoint é público por desenho; a proteção
real é a chave ficar só no servidor + `single_payment: true`.

## Desenvolvimento

```sh
cd worker-checkout
npm install
npm test        # node --test, sem rede (fetch da InfinitePay é falso injetado)
npm run typecheck
npm run dev     # wrangler dev (localhost)
```

## Deploy

**STATUS (2026-12-10 ~01:30): Worker pronto e testado, deploy BLOQUEADO por
autenticação — nada foi publicado.** Tentativas feitas:

- `wrangler deploy` a partir de `worker-checkout/`: travou num conflito de
  configuração — existe um `.wrangler/deploy/config.json` na raiz do repo
  (gerado pelo build do site, aponta para `.output/server/wrangler.json`).
  Ele é do site e **não deve ser apagado**. Contorno validado: rodar o
  deploy de fora da árvore do repo, com `--config` (ver abaixo).
- `wrangler whoami`: "You are not authenticated". Nesta VM não há login
  salvo (`~/.wrangler` não existe) nem `CLOUDFLARE_API_TOKEN` no ambiente.
  `wrangler deploy --dry-run` empacota OK (6,09 KiB, sem bindings) — só
  falta a autenticação.
- `wrangler deploy --temporary` (conta temporária) **não** foi usado: o
  Worker tem que nascer na conta Cloudflare do Vítor, igual ao Worker do
  cofre Centralboni.

Para terminar o deploy (precisa de uma sessão com acesso à conta
Cloudflare — `wrangler login` abre o navegador):

```sh
wrangler login   # ou: export CLOUDFLARE_API_TOKEN=<token com Workers:Write>
cd /tmp && wrangler deploy --config ~/workspace/bonelli-arquitetura-ad228164/worker-checkout/wrangler.toml
# (o --config de fora da árvore evita o conflito com o .wrangler do site)
```

Depois do deploy, configurar o segredo (mesmo login) e conferir o health:

```sh
cd /tmp && wrangler secret put INFINITE_PAY_API_KEY --config ~/workspace/bonelli-arquitetura-ad228164/worker-checkout/wrangler.toml
curl https://bonelli-checkout.<subdominio>.workers.dev/health
# tem que responder {"ok":true,"service":"bonelli-checkout"}
```

## Deploy (passo a passo original)

1. Criar a API Key no app da InfinitePay (ou Conta Web): **Configurações do
   Checkout → ativar "Checkout integrado" → criar API Key** (começa com
   `inchk_`, aparece uma só vez). Ela pertence à conta **brabalab** — os
   pagamentos caem nessa conta. Ver também: a handle continua sendo
   `brabalab`; a chave precisa ser da mesma conta, senão a API responde 403.
2. Configurar o segredo no Worker (nunca commitar, nunca colar no código):
   ```sh
   cd worker-checkout
   wrangler secret put INFINITE_PAY_API_KEY
   ```
   Colar a chave quando pedir.
3. Publicar e anotar a URL (ver STATUS acima — precisa de login; rode de
   fora da árvore do repo para evitar o conflito com o `.wrangler` do site):
   ```sh
   cd /tmp && wrangler deploy --config ~/workspace/bonelli-arquitetura-ad228164/worker-checkout/wrangler.toml
   ```
   URL esperada: `https://bonelli-checkout.<subdominio>.workers.dev`
   (o subdomínio é o da conta Cloudflare onde o deploy rodar).
4. Conferir: `curl https://bonelli-checkout.<subdominio>.workers.dev/health`
   tem que responder `{"ok":true,"service":"bonelli-checkout"}`.
5. Aplicar o patch da página (`PATCH-posto-w3.md`): trocar o fetch direto à
   InfinitePay pelo POST ao Worker, com a URL real no lugar do placeholder.
   Só então o fluxo travado vale na página ao vivo.

## O que falta para ligar tudo

Só a **API Key do Vítor** (passo 1 acima). Sem ela o Worker responde 503
`api_key_nao_configurada` e a página mostra "Não foi possível gerar o
checkout agora". Não existe sandbox na InfinitePay: o primeiro teste real
deve ser uma compra de valor baixo (mínimo R$ 1,00) com estorno depois pelo
app — nunca testar com o valor cheio de um orçamento.

## Incerteza documentada — `payment_methods_enabled`

A documentação oficial
(https://www.infinitepay.io/checkout-documentacao, lida em 2026-12-09)
afirma que o cartão fica sempre ligado e que em
`payment_methods_enabled` "você escolhe só se o Pix entra" — **sem mostrar
o formato JSON do campo**. Nenhuma busca pública trouxe um exemplo dele. O
Worker usa o formato mais provável por analogia com `discounts: {"pix": 5}`
(o outro campo de `options` com chaves por método): objeto com flags
booleanas, `{ pix: false }`. O ponto está marcado no código
(`src/index.ts`, comentário `INCERTEZA DOCUMENTADA`). Se a InfinitePay
recusar o link com 400 por causa desse campo, a primeira alternativa a
tentar é `{ pix: false, credit_card: true }` — e o caso `"pix"` (desconto)
não depende desse campo, então continua funcionando de qualquer jeito.
