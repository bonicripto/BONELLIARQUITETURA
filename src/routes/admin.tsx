import { ClientOnly, createFileRoute } from "@tanstack/react-router";
import Admin from "@/components/site/Admin";

/* O painel lê senha e dados do navegador, então só renderiza no cliente. */
export const Route = createFileRoute("/admin")({
  head: () => ({
    meta: [
      { title: "Painel — Bonelli Arquitetura" },
      { name: "description", content: "Painel do administrador: CRM e fluxo de caixa da Bonelli Arquitetura." },
      { property: "og:title", content: "Painel — Bonelli Arquitetura" },
      { property: "og:description", content: "CRM e fluxo de caixa do escritório." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: () => (
    <ClientOnly fallback={<div className="min-h-screen bg-ink" />}>
      <Admin />
    </ClientOnly>
  ),
});
