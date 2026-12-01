import { useState } from "react";
import type { FormEvent, ReactNode } from "react";
import { Link, createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { addLead } from "@/lib/office/store";
import { WHATSAPP_LINK } from "@/lib/site/whatsapp";

export const Route = createFileRoute("/financiamento")({
  head: () => ({
    meta: [
      { title: "Fluxo Financiamento | BONELLI ARQUITETURA" },
      {
        name: "description",
        content:
          "Simule o financiamento da sua construção — responda as perguntas e entenda o valor e as condições ideais.",
      },
      { property: "og:title", content: "Fluxo Financiamento | BONELLI ARQUITETURA" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: FinanciamentoForm,
});

/* Formulário único — TODOS os campos são os mapeados na versão Base44
   do Vítor. Nada foi acrescentado nem removido. */

const inputCls =
  "w-full rounded-xl border border-line-sand bg-sand-3 px-4 py-3 text-sm text-ink2 outline-none placeholder:text-stone-text focus:border-ink2";
const labelCls = "mb-1.5 block text-xs font-bold uppercase tracking-[0.15em] text-ink2-soft";

function Choice({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: string[];
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <fieldset>
      <legend className={labelCls}>{label}</legend>
      <div className="flex flex-wrap gap-2">
        {options.map((opt) => (
          <button
            key={opt}
            type="button"
            aria-pressed={value === opt}
            onClick={() => onChange(opt)}
            className={`rounded-full border px-4 py-2 text-sm transition ${
              value === opt
                ? "border-ink2 bg-ink2 font-semibold text-sand-3"
                : "border-line-sand bg-sand-3 text-ink2 hover:border-ink2"
            }`}
          >
            {opt}
          </button>
        ))}
      </div>
    </fieldset>
  );
}

function FinanciamentoForm() {
  const [terreno, setTerreno] = useState("");
  const [ondeTerreno, setOndeTerreno] = useState("");
  const [cidadeTerreno, setCidadeTerreno] = useState("");
  const [nome, setNome] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [email, setEmail] = useState("");
  const [renda, setRenda] = useState("");
  const [entrada, setEntrada] = useState("");
  const [valorEntrada, setValorEntrada] = useState("");
  const [profissao, setProfissao] = useState("");
  const [dividas, setDividas] = useState("");
  const [cidadeConstrucao, setCidadeConstrucao] = useState("");
  const [conversouBanco, setConversouBanco] = useState("");
  const [dataInicio, setDataInicio] = useState("");
  const [duvida, setDuvida] = useState("");
  const [fgts, setFgts] = useState("");
  const [aceite, setAceite] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState<ReactNode | null>(null);

  const mostraValorEntrada = entrada === "Sim, tenho" || entrada === "Não, mas consigo juntar";

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (nome.trim().length < 2) {
      setError("Conta pra gente o seu nome completo.");
      return;
    }
    if (whatsapp.trim().length < 8) {
      setError("Deixa um WhatsApp válido pra gente te responder.");
      return;
    }
    if (!aceite) {
      setError("É preciso concordar com a Política de Privacidade e autorizar o contato.");
      return;
    }
    const resumo = [
      `Já tem o terreno: ${terreno}`,
      `Onde está o terreno: ${ondeTerreno}${ondeTerreno === "Outra cidade" && cidadeTerreno.trim() ? ` (${cidadeTerreno.trim()})` : ""}`,
      `Renda familiar mensal: ${renda}`,
      `Possui entrada: ${entrada}${mostraValorEntrada && valorEntrada.trim() ? ` (${valorEntrada.trim()})` : ""}`,
      `Profissão: ${profissao}`,
      `Possui dívidas ativas: ${dividas}`,
      `Já conversou com algum banco: ${conversouBanco}`,
      `Data pretendida para início da obra: ${dataInicio}`,
      `Possui FGTS para usar na construção: ${fgts}`,
      duvida.trim() ? `Maior dúvida: ${duvida.trim()}` : "",
    ]
      .filter(Boolean)
      .join(" | ");
    addLead({
      nome: nome.trim(),
      telefone: whatsapp.trim(),
      tipo: "outro",
      cidade: cidadeConstrucao.trim(),
      ambiente: "",
      prazo: dataInicio,
      mensagem: `[Fluxo /financiamento] ${resumo}${email.trim() ? ` | E-mail: ${email.trim()}` : ""}`,
      fotos: "",
    });
    setError("");
    const primeiroNome = nome.trim().split(" ")[0] ?? "";
    setSuccess(
      <>
        <p className="text-xs font-bold uppercase tracking-[0.3em] text-stone-text">Recebido</p>
        <h1 className="mt-4 font-editorial text-4xl font-medium leading-tight sm:text-5xl">
          Solicitação enviada{primeiroNome ? `, ${primeiroNome}` : ""}!
        </h1>
        <p className="mx-auto mt-5 max-w-md leading-relaxed text-stone-text">
          Vamos analisar o seu perfil e simular o valor e as condições ideais do financiamento — o
          escritório entra em contato pelo WhatsApp.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-ink2 px-6 py-3 text-xs font-bold uppercase tracking-[0.15em] text-sand-3 transition hover:bg-ink2-soft"
          >
            Chamar no WhatsApp <ArrowUpRight size={14} />
          </a>
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-full border border-ink2 px-6 py-3 text-xs font-bold uppercase tracking-[0.15em] text-ink2 transition hover:bg-ink2 hover:text-sand-3"
          >
            Voltar ao site
          </Link>
        </div>
      </>,
    );
  }

  if (success) {
    return (
      <div className="site-light flex min-h-screen items-center justify-center bg-sand px-4 py-16 font-sans text-ink2">
        <div className="w-full max-w-xl text-center">{success}</div>
      </div>
    );
  }

  return (
    <div className="site-light min-h-screen bg-sand px-4 py-10 font-sans text-ink2 sm:px-6">
      <div className="mx-auto w-full max-w-2xl">
        <Link
          to="/"
          className="text-xs font-semibold uppercase tracking-[0.2em] text-stone-text hover:text-ink2"
        >
          ← Voltar ao site
        </Link>
        <h1 className="mt-6 font-editorial text-4xl font-medium leading-tight sm:text-5xl">
          Simule o financiamento da sua construção
        </h1>
        <p className="mt-4 max-w-xl leading-relaxed text-stone-text">
          Responda as perguntas abaixo para entendermos o seu perfil e simularmos o valor e as
          condições ideais do seu financiamento.
        </p>
        <form
          onSubmit={onSubmit}
          className="mt-10 space-y-6 rounded-2xl border border-line-sand bg-sand-3 p-6 sm:p-8"
        >
          <Choice
            label="Você já tem o terreno?"
            options={["Sim", "Não", "Estou procurando"]}
            value={terreno}
            onChange={setTerreno}
          />
          <div>
            <Choice
              label="Onde está o terreno?"
              options={["Caculé", "Outra cidade"]}
              value={ondeTerreno}
              onChange={setOndeTerreno}
            />
            {ondeTerreno === "Outra cidade" && (
              <input
                className={`${inputCls} mt-3`}
                value={cidadeTerreno}
                onChange={(e) => setCidadeTerreno(e.target.value)}
                placeholder="Qual cidade?"
                aria-label="Qual cidade?"
              />
            )}
          </div>
          <div>
            <label className={labelCls} htmlFor="fin-nome">
              Nome completo *
            </label>
            <input
              id="fin-nome"
              className={inputCls}
              value={nome}
              onChange={(e) => setNome(e.target.value)}
              placeholder="Ex.: Maria Silva"
              autoComplete="name"
            />
          </div>
          <div>
            <label className={labelCls} htmlFor="fin-tel">
              WhatsApp *
            </label>
            <input
              id="fin-tel"
              className={inputCls}
              value={whatsapp}
              onChange={(e) => setWhatsapp(e.target.value)}
              placeholder="(77) 98869-0521"
              inputMode="tel"
              autoComplete="tel"
            />
          </div>
          <div>
            <label className={labelCls} htmlFor="fin-email">
              E-mail (opcional)
            </label>
            <input
              id="fin-email"
              className={inputCls}
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="voce@email.com"
              autoComplete="email"
            />
          </div>
          <Choice
            label="Renda familiar mensal"
            options={[
              "Até R$ 3 mil",
              "R$ 3 mil a R$ 5 mil",
              "R$ 5 mil a R$ 8 mil",
              "R$ 8 mil a R$ 12 mil",
              "Acima de R$ 12 mil",
            ]}
            value={renda}
            onChange={setRenda}
          />
          <div>
            <Choice
              label="Possui entrada?"
              options={["Sim, tenho", "Não, mas consigo juntar", "Não tenho entrada"]}
              value={entrada}
              onChange={setEntrada}
            />
            {mostraValorEntrada && (
              <div className="mt-3">
                <label className={labelCls} htmlFor="fin-entrada">
                  Valor da entrada
                </label>
                <input
                  id="fin-entrada"
                  className={inputCls}
                  value={valorEntrada}
                  onChange={(e) => setValorEntrada(e.target.value)}
                  placeholder="R$ 0,00"
                  inputMode="decimal"
                />
              </div>
            )}
          </div>
          <div>
            <label className={labelCls} htmlFor="fin-profissao">
              Profissão
            </label>
            <input
              id="fin-profissao"
              className={inputCls}
              value={profissao}
              onChange={(e) => setProfissao(e.target.value)}
              placeholder="Ex.: professora, pedreiro, comerciante"
            />
          </div>
          <Choice
            label="Possui dívidas ativas?"
            options={["Sim", "Não"]}
            value={dividas}
            onChange={setDividas}
          />
          <div>
            <label className={labelCls} htmlFor="fin-cidade">
              Cidade de construção
            </label>
            <input
              id="fin-cidade"
              className={inputCls}
              value={cidadeConstrucao}
              onChange={(e) => setCidadeConstrucao(e.target.value)}
              placeholder="Ex.: Caculé"
            />
          </div>
          <Choice
            label="Já conversou com algum banco?"
            options={["Sim", "Não"]}
            value={conversouBanco}
            onChange={setConversouBanco}
          />
          <div>
            <label className={labelCls} htmlFor="fin-data">
              Data pretendida para início da obra
            </label>
            <input
              id="fin-data"
              className={inputCls}
              type="month"
              value={dataInicio}
              onChange={(e) => setDataInicio(e.target.value)}
            />
          </div>
          <div>
            <label className={labelCls} htmlFor="fin-duvida">
              Qual a sua maior dúvida sobre o financiamento?
            </label>
            <textarea
              id="fin-duvida"
              className={`${inputCls} min-h-24 resize-y`}
              value={duvida}
              onChange={(e) => setDuvida(e.target.value)}
              placeholder="Conte aqui a sua maior dúvida..."
            />
          </div>
          <Choice
            label="Possui FGTS para usar na construção?"
            options={["Sim", "Não", "Não sei"]}
            value={fgts}
            onChange={setFgts}
          />
          <label className="flex cursor-pointer items-start gap-3 text-sm leading-relaxed text-ink2-soft">
            <input
              type="checkbox"
              checked={aceite}
              onChange={(e) => setAceite(e.target.checked)}
              className="mt-0.5 h-4 w-4 shrink-0 accent-[#1c1a17]"
            />
            Li e concordo com a Política de Privacidade e autorizo o contato da Bonelli Arquitetura
            para fins de atendimento.
          </label>
          {error && <p className="text-sm font-medium text-red-800">{error}</p>}
          <button
            type="submit"
            className="w-full rounded-full bg-ink2 px-6 py-3.5 text-xs font-bold uppercase tracking-[0.15em] text-sand-3 transition hover:bg-ink2-soft sm:w-auto"
          >
            Enviar solicitação
          </button>
          <p className="text-xs leading-relaxed text-stone-text">
            Ao enviar, você aceita nossa{" "}
            <Link to="/privacidade" className="font-semibold text-ink2 underline">
              Política de Privacidade
            </Link>
            .
          </p>
        </form>
      </div>
    </div>
  );
}
