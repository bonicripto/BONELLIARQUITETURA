# Caio Nobre — QR codes Pix (verificados 2026-12-10 ~03:23)

Os dois links do Banco do Brasil enviados antes (~03:15 e ~03:19) FALHARAM:
a página do BB responde "solicitação não encontrada" nos dois ambientes de
navegador testados. NÃO usar aqueles links. Os QRs válidos são os dois
abaixo, enviados pelo Vítor como imagem + código copia-e-cola, conferidos
campo a campo com CRC16 válido.

Recebedor (ambos): VITOR SANTOS BONELLI (nome truncado em 25 caracteres no
BR Code), Pix chave +55 77 98118-4371, cidade CACULE, moeda 986 (BRL).

## 1) COMBO — fachada + acompanhamento — R$ 887,40
Arquivo: `qr-combo-88740.png` (primeiro QR enviado pelo Vítor, o de cima)
Descrição no BR Code: "Fachada + Acompanhamento de execucao do Escritorio - Caio N..."
TxId: mpflGCKHSqozHGDZKoYtkiNZe | CRC: B432 (OK)

Copia-e-cola (campo 54 = 887.40):
```
00020126990014br.gov.bcb.pix0114+55779811843710259Fachada_+_Acompanhamento_de_execucao_do_Escritorio_-_Caio_N5204000053039865406887.405802BR5925VITOR_SANTOS_BONELLI_REBO6006CACULE62290525mpflGCKHSqozHGDZKoYtkiNZe6304B432
```

Valores: base 580 + 580 = 1.160 (cartão) → Pix 15% = 986 → cupom 10% = 887,40.
Cada projeto sai por R$ 443,70 (580 × 0,85 × 0,90; desconto total 23,5%).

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
- Quando marca OS DOIS: aparece um só QR, o do combo de R$ 887,40.
- Debaixo do preço do combo (já com os 10% descontados), mostrar o valor
  que sai cada projeto: **R$ 443,70 cada** (15% Pix + 10% cupom).
- Debaixo de cada QR, caixinha de texto de UMA LINHA SÓ para o copia-e-cola:
  mostra o início do código com reticências (não uma caixa grandona), com
  botão de copiar que copia o código completo.
- Cartão continua como link de pagamento; à vista é só por esses QRs fixos.
