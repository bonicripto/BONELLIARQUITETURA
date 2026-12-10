# Caio Nobre — QR codes Pix (verificados 2026-12-10 ~03:23)

Os dois links do Banco do Brasil enviados antes (~03:15 e ~03:19) FALHARAM:
a página do BB responde "solicitação não encontrada" nos dois ambientes de
navegador testados. NÃO usar aqueles links. Os QRs válidos são os dois
abaixo, enviados pelo Vítor como imagem + código copia-e-cola, conferidos
campo a campo com CRC16 válido.

Recebedor (ambos): VITOR SANTOS BONELLI (nome truncado em 25 caracteres no
BR Code), Pix chave +55 77 98118-4371, cidade CACULE, moeda 986 (BRL).

## 1) COMBO — fachada + acompanhamento — R$ 870,00
Arquivo: `qr-combo-870.png` (QR novo enviado pelo Vítor em 2026-12-10 ~11:36; substitui o de R$ 887,40)
Descrição no BR Code: "Fachada + Acompanhamento (COMBO_A_VISTA_NO_PIX)"
TxId: esWJDl9MeQiJ19npPAA7odDvU | CRC: EFB0 (OK)

Copia-e-cola (campo 54 = 870.00):
```
00020126870014br.gov.bcb.pix0114+55779811843710247Fachada_+_Acompanhamento_(COMBO_A_VISTA_NO_PIX)5204000053039865406870.005802BR5925VITOR_SANTOS_BONELLI_REBO6006CACULE62290525esWJDl9MeQiJ19npPAA7odDvU6304EFB0
```

Valores: base 580 + 580 = 1.160 (cartão) → desconto somativo 25% (15% Pix + 10% combo) = 870,00. No cartão, os dois juntos também ganham os 10% do combo: R$ 1.044,00.
Cada projeto sai por R$ 435,00 (580 × 0,75).

## 2) INDIVIDUAL — um serviço só — R$ 493,00
Arquivo: `qr-individual-493.png` (segundo QR enviado pelo Vítor, o de baixo)
Descrição no BR Code: "Fachada_no_PIX" (rótulo só da fachada, mas o QR de
493 serve para QUALQUER um dos dois serviços individuais — mesmo valor,
mesmo recebedor).
TxId: VqsQWHvuoSjZNxZfu9fa5IZQS | CRC: 4062 (OK)

Copia-e-cola (campo 54 = 493.00):
```
00020126540014br.gov.bcb.pix0114+55779811843710214Fachada_no_PIX5204000053039865406493.005802BR5925VITOR_SANTOS_BONELLI_REBO6006CACULE62290525VqsQWHvuoSjZNxZfu9fa5IZQS63044062
```

Valores: base 580 → Pix 15% = 493,00.

## Regras da página (ordens do Vítor, ligação 2026-12-10 ~03:15–03:26)

- Página: `/orcamento/caio-nobre/` — duas propostas independentes, 1º fachada,
  2º acompanhamento de obra de interiores (não é administração de obra; RRT
  à parte; 3 visitas/semana; diligência com fornecedores incluída).
- Dentro do cartãozinho de aceite, a ordem é: primeiro o UNITÁRIO e depois
  À VISTA (o combo). Atenção: a ordem de envio no chat foi o contrário
  (combo primeiro, unitário depois) — não confundir com a ordem da página.
- Quando o cliente marca UM serviço: aparece o QR individual de R$ 493,00.
- Quando marca OS DOIS: aparece um só QR, o do combo de R$ 870,00.
- Debaixo do preço do combo (já com os 25% descontados), mostrar o valor
  que sai cada projeto: **R$ 435,00 cada** (15% Pix + 10% cupom = 25%).
- Debaixo de cada QR, caixinha de texto de UMA LINHA SÓ para o copia-e-cola:
  mostra o início do código com reticências (não uma caixa grandona), com
  botão de copiar que copia o código completo.
- Cartão continua como link de pagamento; à vista é só por esses QRs fixos.

- RESOLVIDO (2026-12-10 ~11:52): link do combo no cartão recriado via API do Checkout Integrado (POST /links, handle brabalab, sem chave — só handle + items; preço em centavos 104400), conferido na página do checkout (104400 + descrição). Novo link no cfg.linksCartao.combo. O antigo de R$ 1.160 foi substituído.
