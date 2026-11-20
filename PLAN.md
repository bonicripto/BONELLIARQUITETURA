# Site do escritório Bonelli Arquitetura — PLANO

Pedido: 2026-11-20 ~05:40 (voz). Vítor está abrindo o escritório agora.

## Decisões confirmadas por ele
- **Design da Braba Lab** (não o preto+dourado da placa — o visual da Braba Lab).
- **Feito por mim no GitHub**, por conta própria.
- **Publicado no workspace Lovable do bonellando** (conta bonellando@gmail.com).
- **ZERO créditos da Lovable** — Lovable só para publicar, por cliques, como sempre.
- Inclui: **painel administrador de CRM** + **sistema de fluxo de caixa**.

## Design da Braba Lab (tokens lidos do espelho local `~/workspace/brabalab/src/styles.css`)
- Fundo escuro quase preto: `oklch(0.155 0.008 262)`; texto quase branco `oklch(0.965 0.005 250)`
- Primária azul viva: `oklch(0.7 0.18 250)`
- Display: **Sora**; corpo: **Manrope**; mono: **JetBrains Mono**
- Hero: `StudioHero` + `ShowcaseSection` (`src/components/marketing/studio-hero`)

## Perguntas em aberto
1. **RESOLVIDO 2026-11-20 ~05:43 (voz): "Melion" foi um lapso dele — NÃO é WMelon nem nenhum produto.** CRM é construído do zero, embutido no site. Braba Lab é referência SÓ de design; ele não passou referência de função.
2. **Fluxo de caixa**: receitas e despesas dos projetos, com saldo mensal — CONFIRMADO embutido, com função de administrador.
3. **Acento dourado?** A marca do escritório (placa) é preto premium + dourado; o design da Braba Lab é azul. Manter azul da Braba Lab ou dourado nos detalhes do escritório?
4. **Conteúdo/fotos**: usar projetos e fotos do Instagram @bonelliarquitetura? Quais projetos entram no portfólio?

## Estrutura proposta (site público)
- Hero: "Chega de projetos iguais! Sua rotina, sua casa" (copy da placa dele)
- Serviços: Reforma, Construção, Interiores (mesma qualificação do atendimento WhatsApp)
- Portfólio / Projetos (fotos — a definir com ele)
- Processo (como funciona: conversa → projeto → obra)
- Sobre Vítor / Bonelli Arquitetura
- Contato: WhatsApp (77) 98118-4371, Instagram @bonelliarquitetura
- Endereço: Travessa Senhor do Bonfim nº 05, térreo, Centro, Caculé BA

## Painel admin (/admin) — proposta
- **CRM**: leads com os campos do atendimento (Tipo, Cidade, Ambiente, Prazo, Fotos), clientes, projetos com etapas (orçamento → projeto → obra → entregue)
- **Fluxo de caixa**: receitas/despesas por projeto, categorias, saldo mensal, visão por mês
- **Auth**: login próprio (como Centralboni: cofre por senha-mestra) ou Supabase Auth — decidir na construção

## Conteúdo já conhecido (da memória)
- WhatsApp atendimento: (77) 98118-4371; Instagram: @bonelliarquitetura
- Endereço do escritório: Travessa Senhor do Bonfim nº 05, térreo, Centro, Caculé BA
- Aluguel R$ 800/mês; contrato finalizado 2026-11-19
- Atendimento WhatsApp: qualifica (reforma/construção/interiores + cidade) e manda resumo pro pessoal dele
- Placa 155 × 262 cm: versão dele (preto premium + dourado, foto grande dele, casa real à noite)

## Como publicar (padrão dele)
- Criar projeto em branco no Lovable da conta bonellando (por cliques, sem IA) → conectar GitHub (repo novo, ex.: bonicripto/bonelli-arquitetura) → push do código → Publish por cliques.
- Alternativa já usada (Pousada W3): ele cria as páginas genéricas na conta dele e manda os links.
- Se o painel precisar de backend (Supabase), seguir o padrão Braba Lab/Centralboni: tabelas + RLS + migrations versionadas no repo.

## Estado
- 2026-11-20 ~05:45: plano criado; aguardando a resposta sobre o "Melion" antes de construir (é o ponto que define a arquitetura: integrar WMelon ou construir CRM próprio).
- **2026-11-20 ~05:50: CONSTRUÍDO.** App Vite + React + TS + Tailwind em `~/workspace/bonelli-escritorio/` — site público + /admin (CRM + fluxo de caixa, localStorage) + migration Supabase `0001_office_crm.sql`. `npm run build` limpo (tsc 0 erros). Detalhes no README.md do projeto. Falta: publicar (GitHub → projeto em branco no Lovable do bonellando → Publish por cliques), fotos do portfólio e decisão do dourado.
