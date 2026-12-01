import { useState } from "react";
import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight } from "lucide-react";

/* Shell dos fluxos de qualificação (/projeto, /reuniao) — igual ao da
   versão Base44: sem menu, sem rodapé e sem chat. Tela de início com o
   aviso de aceite, depois uma pergunta por etapa, com progresso. */

export interface FlowStep {
  /** Título da pergunta, ex.: "Onde fica o terreno?" */
  question: string;
  /** Conteúdo da etapa (opções, campo de texto, etc.). */
  body: ReactNode;
  /** A etapa está respondida e pode avançar. */
  valid: boolean;
}

export function FlowShell({
  introTitle,
  introText,
  stepCount,
  steps,
  onFinish,
  finishLabel = "ENVIAR",
  success,
}: {
  introTitle: string;
  introText: string;
  stepCount: number;
  steps: FlowStep[];
  onFinish: () => void;
  finishLabel?: string;
  success: ReactNode | null;
}) {
  const [started, setStarted] = useState(false);
  const [step, setStep] = useState(0);

  if (success) {
    return (
      <div className="site-light flex min-h-screen items-center justify-center bg-sand px-4 py-16 font-sans text-ink2">
        <div className="w-full max-w-xl text-center">{success}</div>
      </div>
    );
  }

  if (!started) {
    return (
      <div className="site-light flex min-h-screen items-center justify-center bg-sand px-4 py-16 font-sans text-ink2">
        <div className="w-full max-w-xl text-center">
          <h1 className="font-editorial text-4xl font-medium leading-tight sm:text-5xl">
            {introTitle}
          </h1>
          <p className="mx-auto mt-5 max-w-md leading-relaxed text-stone-text">{introText}</p>
          <p className="mx-auto mt-6 max-w-md rounded-xl border border-line-sand bg-sand-3 px-4 py-3 text-sm leading-relaxed text-ink2-soft">
            ⚠️ Ao continuar, você aceita receber contato da Bonelli Arquitetura.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              to="/"
              className="inline-flex items-center gap-2 rounded-full border border-ink2 px-6 py-3 text-xs font-bold uppercase tracking-[0.15em] text-ink2 transition hover:bg-ink2 hover:text-sand-3"
            >
              <ArrowLeft size={14} /> Voltar ao site
            </Link>
            <button
              type="button"
              onClick={() => setStarted(true)}
              className="inline-flex items-center gap-2 rounded-full bg-ink2 px-8 py-3 text-xs font-bold uppercase tracking-[0.15em] text-sand-3 transition hover:bg-ink2-soft"
            >
              Começar <ArrowRight size={14} />
            </button>
          </div>
        </div>
      </div>
    );
  }

  const current = steps[step];
  if (!current) return null;
  const isLast = step === steps.length - 1;

  return (
    <div className="site-light flex min-h-screen flex-col bg-sand font-sans text-ink2">
      <div className="mx-auto flex w-full max-w-2xl flex-1 flex-col justify-center px-4 py-10 sm:px-6">
        <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-[0.2em] text-stone-text">
          <span>
            Etapa {step + 1} de {stepCount}
          </span>
          <Link to="/" className="hover:text-ink2">
            ← Voltar ao site
          </Link>
        </div>
        <div className="mt-3 h-1 w-full overflow-hidden rounded-full bg-line-sand">
          <div
            className="h-full bg-ink2 transition-all"
            style={{ width: `${((step + 1) / stepCount) * 100}%` }}
          />
        </div>
        <h1 className="mt-10 font-editorial text-3xl font-medium leading-tight sm:text-4xl">
          {current.question}
        </h1>
        <div className="mt-8">{current.body}</div>
        <div className="mt-10 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => setStep((s) => Math.max(0, s - 1))}
            disabled={step === 0}
            className="inline-flex items-center gap-2 rounded-full border border-ink2 px-5 py-2.5 text-xs font-bold uppercase tracking-[0.15em] text-ink2 transition hover:bg-ink2 hover:text-sand-3 disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-ink2"
          >
            <ArrowLeft size={14} /> Voltar
          </button>
          {isLast ? (
            <button
              type="button"
              onClick={onFinish}
              disabled={!current.valid}
              className="inline-flex items-center gap-2 rounded-full bg-ink2 px-7 py-2.5 text-xs font-bold uppercase tracking-[0.15em] text-sand-3 transition hover:bg-ink2-soft disabled:cursor-not-allowed disabled:opacity-40"
            >
              {finishLabel} <ArrowRight size={14} />
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setStep((s) => Math.min(steps.length - 1, s + 1))}
              disabled={!current.valid}
              className="inline-flex items-center gap-2 rounded-full bg-ink2 px-7 py-2.5 text-xs font-bold uppercase tracking-[0.15em] text-sand-3 transition hover:bg-ink2-soft disabled:cursor-not-allowed disabled:opacity-40"
            >
              Continuar <ArrowRight size={14} />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

/* Botão de opção de uma etapa (resposta única). */
export function OptionButton({
  selected,
  onClick,
  children,
}: {
  selected: boolean;
  onClick: () => void;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={selected}
      className={`w-full rounded-xl border px-5 py-4 text-left text-base transition ${
        selected
          ? "border-ink2 bg-ink2 font-semibold text-sand-3"
          : "border-line-sand bg-sand-3 text-ink2 hover:border-ink2"
      }`}
    >
      {children}
    </button>
  );
}

export function OptionList({ children }: { children: ReactNode }) {
  return <div className="grid gap-3">{children}</div>;
}
