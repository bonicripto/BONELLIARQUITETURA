import { useState } from "react";
import type { ReactNode } from "react";
import { Link, createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { FlowShell, OptionButton, OptionList } from "@/components/site/flow";
import type { FlowStep } from "@/components/site/flow";
import { addLead } from "@/lib/office/store";
import { WHATSAPP_LINK } from "@/lib/site/whatsapp";

export const Route = createFileRoute("/reuniao")({
  head: () => ({
    meta: [
      { title: "Marcar Reuniao | BONELLI ARQUITETURA" },
      {
        name: "description",
        content: "Responda 4 perguntas rápidas para agendarmos a sua reunião.",
      },
      { property: "og:title", content: "Marcar Reuniao | BONELLI ARQUITETURA" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: ReuniaoFlow,
});

/* ETAPA 1 é a única mapeada da versão Base44 do Vítor ("Sobre o que você
   quer conversar?" — Projeto arquitetônico / Financiamento / Compra de
   terreno). AS ETAPAS 2–4 ABAIXO FORAM DESENHADAS POR MIM como
   agendamento sensato — o Vítor precisa validar antes de considerar
   final. */

const inputCls =
  "w-full rounded-xl border border-line-sand bg-sand-3 px-4 py-3.5 text-base text-ink2 outline-none placeholder:text-stone-text focus:border-ink2";

function ReuniaoFlow() {
  const [a, setA] = useState<Record<string, string>>({});
  const [success, setSuccess] = useState<ReactNode | null>(null);

  const set = (key: string, value: string) => setA((prev) => ({ ...prev, [key]: value }));

  const today = new Date().toISOString().slice(0, 10);

  const steps: FlowStep[] = [
    {
      question: "Sobre o que você quer conversar?",
      body: (
        <OptionList>
          {["Projeto arquitetônico", "Financiamento", "Compra de terreno"].map((opt) => (
            <OptionButton
              key={opt}
              selected={a.assunto === opt}
              onClick={() => set("assunto", opt)}
            >
              {opt}
            </OptionButton>
          ))}
        </OptionList>
      ),
      valid: Boolean(a.assunto),
    },
    {
      question: "Qual o melhor dia para a reunião?",
      body: (
        <input
          className={inputCls}
          type="date"
          min={today}
          value={a.dia ?? ""}
          onChange={(e) => set("dia", e.target.value)}
          aria-label="Qual o melhor dia para a reunião?"
        />
      ),
      valid: Boolean(a.dia),
    },
    {
      question: "Qual o melhor horário?",
      body: (
        <OptionList>
          {["Manhã (8h às 12h)", "Tarde (13h às 17h)", "Noite (18h às 20h)"].map((opt) => (
            <OptionButton
              key={opt}
              selected={a.horario === opt}
              onClick={() => set("horario", opt)}
            >
              {opt}
            </OptionButton>
          ))}
        </OptionList>
      ),
      valid: Boolean(a.horario),
    },
    {
      question: "Seus dados para confirmar o agendamento",
      body: (
        <div className="space-y-4">
          <div>
            <label
              className="mb-1.5 block text-xs font-bold uppercase tracking-[0.15em] text-ink2-soft"
              htmlFor="reu-nome"
            >
              Nome completo *
            </label>
            <input
              id="reu-nome"
              className={inputCls}
              value={a.nome ?? ""}
              onChange={(e) => set("nome", e.target.value)}
              placeholder="Ex.: Maria Silva"
              autoComplete="name"
            />
          </div>
          <div>
            <label
              className="mb-1.5 block text-xs font-bold uppercase tracking-[0.15em] text-ink2-soft"
              htmlFor="reu-tel"
            >
              WhatsApp *
            </label>
            <input
              id="reu-tel"
              className={inputCls}
              value={a.whatsapp ?? ""}
              onChange={(e) => set("whatsapp", e.target.value)}
              placeholder="(77) 98869-0521"
              inputMode="tel"
              autoComplete="tel"
            />
          </div>
        </div>
      ),
      valid: (a.nome ?? "").trim().length >= 2 && (a.whatsapp ?? "").trim().length >= 8,
    },
  ];

  function finish() {
    const diaFmt = a.dia ? new Date(`${a.dia}T12:00:00`).toLocaleDateString("pt-BR") : "";
    addLead({
      nome: (a.nome ?? "").trim(),
      telefone: (a.whatsapp ?? "").trim(),
      tipo: "outro",
      cidade: "",
      ambiente: a.assunto ?? "",
      prazo: `${diaFmt} — ${a.horario ?? ""}`,
      mensagem: `[Fluxo /reuniao] Assunto: ${a.assunto} | Dia: ${diaFmt} | Horário: ${a.horario}`,
      fotos: "",
    });
    const primeiroNome = (a.nome ?? "").trim().split(" ")[0] ?? "";
    setSuccess(
      <>
        <p className="text-xs font-bold uppercase tracking-[0.3em] text-stone-text">Recebido</p>
        <h1 className="mt-4 font-editorial text-4xl font-medium leading-tight sm:text-5xl">
          Reunião solicitada{primeiroNome ? `, ${primeiroNome}` : ""}!
        </h1>
        <p className="mx-auto mt-5 max-w-md leading-relaxed text-stone-text">
          Pedido registrado para {diaFmt}, {a.horario}. O escritório confirma o agendamento pelo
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
      introTitle="Vamos conversar?"
      introText="Responda 4 perguntas rápidas para agendarmos a sua reunião."
      stepCount={4}
      steps={steps}
      onFinish={finish}
      finishLabel="Confirmar reunião"
      success={success}
    />
  );
}
