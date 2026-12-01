import { createFileRoute } from "@tanstack/react-router";
import { PublicPage } from "@/components/site/site-chrome";
import { WHATSAPP_LINK } from "@/lib/site/whatsapp";

export const Route = createFileRoute("/privacidade")({
  head: () => ({
    meta: [
      { title: "Privacidade | BONELLI ARQUITETURA" },
      {
        name: "description",
        content:
          "Política de Privacidade da Bonelli Arquitetura — como coletamos, usamos e protegemos seus dados pessoais.",
      },
      { property: "og:title", content: "Privacidade | BONELLI ARQUITETURA" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Privacidade,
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

function Privacidade() {
  return (
    <PublicPage>
      <main className="mx-auto max-w-2xl px-4 py-16 sm:px-6">
        <p className="text-xs font-bold uppercase tracking-[0.3em] text-stone-text">
          Última atualização: Julho de 2026
        </p>
        <h1 className="mt-4 font-editorial text-4xl font-medium leading-tight sm:text-5xl">
          Política de Privacidade
        </h1>
        <p className="mt-5 leading-relaxed text-stone-text">
          A Bonelli Arquitetura valoriza a sua privacidade. Esta política descreve como coletamos,
          usamos e protegemos seus dados pessoais.
        </p>

        <Section title="Dados que coletamos">
          <p>
            Coletamos apenas os dados que você nos informa após manifestar interesse em nossos
            serviços: nome, WhatsApp e e-mail (opcional). Não coletamos nenhum outro dado pessoal
            por meio deste site.
          </p>
        </Section>

        <Section title="Uso dos dados">
          <p>
            Usamos os seus dados somente para entrar em contato com você sobre o serviço que você
            solicitou: projeto arquitetônico, financiamento, reunião ou compra de terreno. Não
            usamos os seus dados para nenhuma outra finalidade.
          </p>
        </Section>

        <Section title="Compartilhamento">
          <p>
            Não compartilhamos os seus dados com loteamentos ou terceiros sem o seu consentimento
            explícito. No caso de leads de compra de terreno, os dados podem ser encaminhados ao
            loteamento parceiro somente com o seu consentimento.
          </p>
        </Section>

        <Section title="Consentimento">
          <p>
            Ao preencher os formulários deste site e aceitar o contato, você consente com a coleta e
            o uso dos seus dados nos termos desta política. Você pode retirar esse consentimento a
            qualquer momento.
          </p>
        </Section>

        <Section title="Seus direitos">
          <p>
            Você pode solicitar a correção ou a exclusão dos seus dados a qualquer momento, pelo
            WhatsApp do atendimento.
          </p>
        </Section>

        <Section title="Dados anônimos">
          <p>
            Coletamos dados anônimos de navegação — como sessão, página visitada e dispositivo —
            apenas para medir o desempenho do site. Esses dados não identificam você.
          </p>
        </Section>

        <p className="mt-12 border-t border-line-sand pt-6 text-sm leading-relaxed text-stone-text">
          Dúvidas sobre esta política? Fale com a gente no{" "}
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
