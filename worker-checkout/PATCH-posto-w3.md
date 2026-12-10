# Patch — checkout travado na página do Posto W3

**Status: patch pronto, NÃO aplicado.** A página ao vivo
(`public/orcamento/posto-w3/index.html`) está intacta — `git status` mostra
só a pasta nova `worker-checkout/` como não rastreada, nenhum arquivo
rastreador modificado. O Zé Maria não foi tocado (não tem pagamento).

Arquivo do patch: `posto-w3-checkout-worker.patch` (nesta mesma pasta).

## O que o patch muda (4 pontos, só no `<script>` do aceite)

1. **Nova constante `CHECKOUT_API_URL`** antes do handler do botão — aponta
   para `https://bonelli-checkout.<SUBDOMINIO>.workers.dev/criar-checkout`.
   O `<SUBDOMINIO>` é placeholder: trocar pela URL real depois do deploy.
2. **`var total = t.cartao`** — sempre o preço cheio no cartão. Antes era
   `method === "pix" ? t.pix : t.cartao` (o preço de à vista ia no `price`
   do link — era esse o furo).
3. **Payload novo + fetch ao Worker** — sai o `POST` direto para
   `https://api.checkout.infinitepay.io/links` com `items:[{price}]` e entra
   `POST CHECKOUT_API_URL` com
   `{handle, order_nsu, description, amountCentavos, method}`.
4. **Mensagem de aceite mostra o valor que o cliente vai pagar de fato**
   (`valorPago`: no Pix, 85% do cheio; no cartão, o cheio).

Nada muda no visual da página, no fluxo do aceite (projetos → forma →
nome → "Li e confirmo" → botão) nem nos valores exibidos nos cards.

## Verificações feitas

- `patch --dry-run -p1` aplica limpo sobre a página atual.
- `node --check` no `<script>` com o patch: sintaxe OK.
- Depois do patch não resta nenhum `fetch` direto à InfinitePay na página.

## Como aplicar (só depois do deploy do Worker + segredo)

```sh
# 1. Trocar <SUBDOMINIO> pela URL real do Worker dentro do .patch
#    (ou na página, depois de aplicar).
# 2. Aplicar:
cd ~/workspace/bonelli-arquitetura-ad228164
git apply worker-checkout/posto-w3-checkout-worker.patch
# 3. Conferir no navegador e depois commit + push (GitHub Pages).
```

## Atenção — R$ 847 exibido vs R$ 847,45 cobrado (decisão do Vítor)

A página hoje exibe **R$ 847** à vista (`data-vista="847"`, valor que está na
proposta em PDF). Com o desconto de 15% exato aplicado pela InfinitePay
sobre R$ 997, o Pix passa a cobrar **R$ 847,45**. Nos dois projetos juntos:
exibe R$ 1.694, cobra **R$ 1.694,90**. A mensagem de confirmação do aceite
já mostra o valor exato (R$ 847,45), então depois do patch a caixa do aceite
e a mensagem vão divergir em R$ 0,45.

Opções (não incluídas neste patch, aguardando decisão):

- **(a)** Trocar `data-vista="847"` por `data-vista="847.45"` nos dois
  serviços — a página passa a exibir R$ 847,45 e tudo bate com a cobrança
  (mas diverge R$ 0,45 do PDF original).
- **(b)** Manter R$ 847 exibido e aceitar a diferença de R$ 0,45 na hora do
  pagamento — o cliente vê R$ 847,45 só dentro do checkout da InfinitePay.

O desconto de 15% exato foi mantido por ordem da tarefa (sem arredondar):
arredondar para 15,05% ou outro valor para fechar R$ 847,00 seria inventar
um desconto diferente do combinado.
