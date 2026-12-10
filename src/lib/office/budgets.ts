/* Orçamentos publicados no site (apêndice /orcamento/*).
   - As páginas de cliente são arquivos estáticos em public/orcamento/<slug>/,
     gerados a partir da plataforma de orçamentos da Muse (v6) e publicadas
     junto com o site no GitHub Pages. O editor/criador continua na Muse:
     o Baldo monta o orçamento a partir do briefing e publica a página aqui.
   - Este módulo é a fonte dos dados que a aba "Orçamentos" do /admin mostra
     (links diretos, valores, forma de pagamento). É também o ponto de
     costura para o futuro: quando os orçamentos ganharem backend (Supabase),
     estes mesmos campos viram a tabela `budgets` (ver
     workspace/your_files/orcamentos/login-admin-plano-supabase.md); o
     portal do cliente (conta do cliente após assinar, acompanhar o andamento)
     usa a mesma base — NÃO entra agora, só a arquitetura fica pronta.
   - As páginas de cliente NÃO aparecem no menu público do site: o acesso é
     só pelo link direto que o Vítor manda ao cliente. */

export interface BudgetService {
  nome: string;
  /** Valor no cartão (1x) em centavos. */
  valorCartaoCentavos: number;
  /** Valor à vista no Pix em centavos. */
  valorVistaCentavos: number;
}

export interface Budget {
  id: string;
  cliente: string;
  /** Final da rota: /orcamento/<slug> */
  slug: string;
  titulo: string;
  mes: string;
  validade: string;
  servicos: BudgetService[];
  /** "indisponivel": sem pagamento configurado (o botão do aceite avisa).
      "dinamico": o aceite gera o checkout na hora via API InfinitePay. */
  pagamento: "indisponivel" | "dinamico";
  /** Handle InfinitePay usada pelo checkout dinâmico. */
  handle?: string;
  /** Parcelamento exibido quando há proposta única (ex.: "3x de R$ 332"). */
  parcelas?: string;
}

export const BUDGETS: Budget[] = [
  {
    id: "ze-maria",
    cliente: "Zé Maria",
    slug: "ze-maria",
    titulo: "Projeto de Reforma + Mapeamento de Patologias",
    mes: "Setembro de 2026",
    validade: "14 dias úteis",
    servicos: [
      { nome: "Projeto completo — 3 pavimentos", valorCartaoCentavos: 99600, valorVistaCentavos: 99600 },
    ],
    pagamento: "indisponivel",
    parcelas: "3x de R$ 332",
  },
  {
    id: "posto-w3",
    cliente: "Posto W3",
    slug: "posto-w3",
    titulo: "Projeto Arquitetônico + Acompanhamento de Obra",
    mes: "Setembro de 2026",
    validade: "14 dias úteis",
    servicos: [
      { nome: "Projeto Arquitetônico", valorCartaoCentavos: 99700, valorVistaCentavos: 84700 },
      { nome: "Acompanhamento de Obra", valorCartaoCentavos: 99700, valorVistaCentavos: 84700 },
    ],
    pagamento: "dinamico",
    handle: "brabalab",
  },
  {
    id: "caio-nobre",
    cliente: "Caio Nobre",
    slug: "caio-nobre",
    titulo: "Projeto de Fachada + Acompanhamento de Obra de Interiores",
    mes: "Dezembro de 2026",
    validade: "14 dias úteis",
    servicos: [
      { nome: "Projeto de Fachada", valorCartaoCentavos: 58000, valorVistaCentavos: 49300 },
      { nome: "Acompanhamento de Obra", valorCartaoCentavos: 58000, valorVistaCentavos: 49300 },
    ],
    // Pix é QR fixo (não gateway); cartão: link enviado pelo Vítor após o
    // aceite — o checkout do gateway não desliga o Pix pelo navegador
    // (options.payment_methods_enabled exige API Key no servidor).
    pagamento: "dinamico",
    handle: "brabalab",
  },
];

/** URL pública da página do cliente (respeita o base do build). */
export function budgetUrl(slug: string): string {
  const base = import.meta.env.BASE_URL || "/";
  return `${base}orcamento/${slug}/`;
}
