import { createFileRoute } from "@tanstack/react-router";
import { PublicPage } from "@/components/site/site-chrome";
import { WHATSAPP_LINK } from "@/lib/site/whatsapp";

export const Route = createFileRoute("/termos")({
  head: () => ({
    meta: [
      { title: "Termos | BONELLI ARQUITETURA" },
      {
        name: "description",
        content: "Termos de Uso da Bonelli Arquitetura.",
      },
      { property: "og:title", content: "Termos | BONELLI ARQUITETURA" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Termos,
});

/* Texto conforme o mapeamento da versão Base44 do Vítor — seções e
   conteúdo fiéis ao inventário. */

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-10">
      <h2 className="font-editorial text-2xl font-medium text-ink2">{title}</h2>
      <div className="mt-3 space-y-3 leading-relaxed text-stone-text">{children}</div>
    </section>
  );
}

function Termos() {
  return (
    <PublicPage>
      <main className="mx-auto max-w-2xl px-4 py-16 sm:px-6">
        <p className="text-xs font-bold uppercase tracking-[0.3em] text-stone-text">
          Última atualização: Julho de 2026
        </p>
        <h1 className="mt-4 font-editorial text-4xl font-medium leading-tight sm:text-5xl">
          Termos de Uso
        </h1>
        <p className="mt-5 leading-relaxed text-stone-text">
          Ao utilizar esta plataforma, você concorda com os termos descritos abaixo.
        </p>

        <Section title="Serviços oferecidos">
          <p>
            Esta plataforma oferece informações e fluxos de qualificação para projetos de
            arquitetura, orientação sobre financiamento da construção, encaminhamento a loteamentos
            parceiros e agendamento de reuniões com a Bonelli Arquitetura.
          </p>
        </Section>

        <Section title="Financiamento">
          <p>
            As informações sobre financiamento apresentadas aqui são preliminares e orientativas.
            Elas não representam a CAIXA nem garantem a aprovação de nenhum financiamento. Taxas,
            condições e valores dependem das regras vigentes, da análise de crédito, da documentação
            e da engenharia.
          </p>
        </Section>

        <Section title="Projetos arquitetônicos">
          <p>
            Os modelos 3D apresentados são ilustrativos. Cada projeto é exclusivo, desenvolvido
            conforme o lote, a rotina e as preferências de cada cliente.
          </p>
        </Section>

        <Section title="Encaminhamento a loteamentos">
          <p>
            O encaminhamento a loteamentos parceiros é uma cortesia. As condições de compra são
            tratadas diretamente com o loteamento.
          </p>
        </Section>

        <Section title="Consentimento">
          <p>
            Ao utilizar os fluxos desta plataforma, você consente com o contato da Bonelli
            Arquitetura para fins de atendimento, nos termos da nossa Política de Privacidade.
          </p>
        </Section>

        <p className="mt-12 border-t border-line-sand pt-6 text-sm leading-relaxed text-stone-text">
          Dúvidas sobre estes termos? Fale com a gente no{" "}
          <a
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noreferrer"
            className="font-semibold text-ink2 underline"
          >
            WhatsApp
          </a>
          .
        </p>
      </main>
    </PublicPage>
  );
}
