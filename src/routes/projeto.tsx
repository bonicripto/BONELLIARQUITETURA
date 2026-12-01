import { useState } from "react";
import type { ReactNode } from "react";
import { Link, createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { FlowShell, OptionButton, OptionList } from "@/components/site/flow";
import type { FlowStep } from "@/components/site/flow";
import { addLead } from "@/lib/office/store";
import type { LeadTipo } from "@/lib/office/types";
import { WHATSAPP_LINK } from "@/lib/site/whatsapp";

export const Route = createFileRoute("/projeto")({
  head: () => ({
    meta: [
      { title: "Fluxo Projeto | BONELLI ARQUITETURA" },
      {
        name: "description",
        content: "Responda 9 perguntas rápidas e receba uma análise inicial do seu projeto.",
      },
      { property: "og:title", content: "Fluxo Projeto | BONELLI ARQUITETURA" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: ProjetoFlow,
});

/* ETAPA 1 é a única mapeada da versão Base44 do Vítor ("Onde fica o
   terreno?" — Caculé / Outra cidade). AS ETAPAS 2–9 ABAIXO FORAM
   DESENHADAS POR MIM como qualificação sensata de projeto
   arquitetônico — o Vítor precisa validar antes de considerar final. */

const TIPO_MAP: Record<string, LeadTipo> = {
  "Casa nova": "construção",
  Reforma: "reforma",
  Interiores: "interiores",
  Empreendimento: "outro",
};

const inputCls =
  "w-full rounded-xl border border-line-sand bg-sand-3 px-4 py-3.5 text-base text-ink2 outline-none placeholder:text-stone-text focus:border-ink2";

function ProjetoFlow() {
  const [a, setA] = useState<Record<string, string>>({});
  const [success, setSuccess] = useState<ReactNode | null>(null);

  const set = (key: string, value: string) => setA((prev) => ({ ...prev, [key]: value }));

  const isReformaOuInteriores = a.tipo === "Reforma" || a.tipo === "Interiores";

  const steps: FlowStep[] = [
    {
      question: "Onde fica o terreno?",
      body: (
        <div className="space-y-3">
          <OptionList>
            {["Caculé", "Outra cidade"].map((opt) => (
              <OptionButton
                key={opt}
                selected={a.terreno === opt}
                onClick={() => set("terreno", opt)}
              >
                {opt}
              </OptionButton>
            ))}
          </OptionList>
          {a.terreno === "Outra cidade" && (
            <input
              className={inputCls}
              value={a.cidade ?? ""}
              onChange={(e) => set("cidade", e.target.value)}
              placeholder="Qual cidade?"
              aria-label="Qual cidade?"
            />
          )}
        </div>
      ),
      valid:
        a.terreno === "Caculé" ||
        (a.terreno === "Outra cidade" && (a.cidade ?? "").trim().length >= 2),
    },
    {
      question: "O que você quer construir?",
      body: (
        <OptionList>
          {["Casa nova", "Reforma", "Interiores", "Empreendimento"].map((opt) => (
            <OptionButton key={opt} selected={a.tipo === opt} onClick={() => set("tipo", opt)}>
              {opt}
            </OptionButton>
          ))}
        </OptionList>
      ),
      valid: Boolean(a.tipo),
    },
    {
      question: isReformaOuInteriores
        ? "Qual o tamanho aproximado do imóvel?"
        : "Qual o tamanho aproximado do terreno?",
      body: (
        <OptionList>
          {[
            "Até 200 m²",
            "200 a 500 m²",
            "500 a 1.000 m²",
            "Mais de 1.000 m²",
            "Ainda não sei",
          ].map((opt) => (
            <OptionButton
              key={opt}
              selected={a.tamanho === opt}
              onClick={() => set("tamanho", opt)}
            >
              {opt}
            </OptionButton>
          ))}
        </OptionList>
      ),
      valid: Boolean(a.tamanho),
    },
    {
      question: "Quantos quartos o projeto deve ter?",
      body: (
        <OptionList>
          {["1", "2", "3", "4 ou mais", "Ainda não sei"].map((opt) => (
            <OptionButton
              key={opt}
              selected={a.quartos === opt}
              onClick={() => set("quartos", opt)}
            >
              {opt}
            </OptionButton>
          ))}
        </OptionList>
      ),
      valid: Boolean(a.quartos),
    },
    {
      question: "Qual o prazo para começar?",
      body: (
        <OptionList>
          {["O quanto antes", "Em até 3 meses", "Em até 6 meses", "Ainda estou planejando"].map(
            (opt) => (
              <OptionButton key={opt} selected={a.prazo === opt} onClick={() => set("prazo", opt)}>
                {opt}
              </OptionButton>
            ),
          )}
        </OptionList>
      ),
      valid: Boolean(a.prazo),
    },
    {
      question: "Você já tem um valor em mente para investir no projeto?",
      body: (
        <OptionList>
          {[
            "Até R$ 300 mil",
            "R$ 300 mil a R$ 600 mil",
            "R$ 600 mil a R$ 1 milhão",
            "Acima de R$ 1 milhão",
            "Prefiro não dizer",
          ].map((opt) => (
            <OptionButton
              key={opt}
              selected={a.investimento === opt}
              onClick={() => set("investimento", opt)}
            >
              {opt}
            </OptionButton>
          ))}
        </OptionList>
      ),
      valid: Boolean(a.investimento),
    },
    {
      question: "Qual é o seu nome completo?",
      body: (
        <input
          className={inputCls}
          value={a.nome ?? ""}
          onChange={(e) => set("nome", e.target.value)}
          placeholder="Ex.: Maria Silva"
          autoComplete="name"
        />
      ),
      valid: (a.nome ?? "").trim().length >= 2,
    },
    {
      question: "Qual é o seu WhatsApp?",
      body: (
        <input
          className={inputCls}
          value={a.whatsapp ?? ""}
          onChange={(e) => set("whatsapp", e.target.value)}
          placeholder="(77) 98869-0521"
          inputMode="tel"
          autoComplete="tel"
        />
      ),
      valid: (a.whatsapp ?? "").trim().length >= 8,
    },
    {
      question: "Quer deixar alguma observação sobre o projeto?",
      body: (
        <textarea
          className={`${inputCls} min-h-28 resize-y`}
          value={a.observacao ?? ""}
          onChange={(e) => set("observacao", e.target.value)}
          placeholder="Opcional — conte um pouco mais sobre o que você imagina..."
        />
      ),
      valid: true,
    },
  ];

  function finish() {
    const cidade = a.terreno === "Outra cidade" ? (a.cidade ?? "").trim() : "Caculé";
    const resumo = [
      `Terreno: ${a.terreno}${a.terreno === "Outra cidade" ? ` (${cidade})` : ""}`,
      `Tipo: ${a.tipo}`,
      `Tamanho: ${a.tamanho}`,
      `Quartos: ${a.quartos}`,
      `Investimento: ${a.investimento}`,
      a.observacao?.trim() ? `Observação: ${a.observacao.trim()}` : "",
    ]
      .filter(Boolean)
      .join(" | ");
    addLead({
      nome: (a.nome ?? "").trim(),
      telefone: (a.whatsapp ?? "").trim(),
      tipo: TIPO_MAP[a.tipo ?? ""] ?? "outro",
      cidade,
      ambiente: `Quartos: ${a.quartos ?? ""}`,
      prazo: a.prazo ?? "",
      mensagem: `[Fluxo /projeto] ${resumo}`,
      fotos: "",
    });
    const primeiroNome = (a.nome ?? "").trim().split(" ")[0] ?? "";
    setSuccess(
      <>
        <p className="text-xs font-bold uppercase tracking-[0.3em] text-stone-text">Recebido</p>
        <h1 className="mt-4 font-editorial text-4xl font-medium leading-tight sm:text-5xl">
          Recebemos suas respostas{primeiroNome ? `, ${primeiroNome}` : ""}!
        </h1>
        <p className="mx-auto mt-5 max-w-md leading-relaxed text-stone-text">
          Sua análise inicial do projeto está a caminho — o escritório entra em contato pelo
          WhatsApp.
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

  return (
    <FlowShell
      introTitle="Vamos criar o seu projeto?"
      introText="Responda 9 perguntas rápidas (2 minutos) e receba uma análise inicial do seu projeto."
      stepCount={9}
      steps={steps}
      onFinish={finish}
      finishLabel="Enviar"
      success={success}
    />
  );
}
