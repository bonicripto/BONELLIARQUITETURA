import { createFileRoute } from "@tanstack/react-router";
import PublicSite from "@/components/site/PublicSite";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Bonelli Arquitetura — Arquiteto em Caculé, BA" },
      {
        name: "description",
        content:
          "Bonelli Arquitetura, escritório de arquiteto em Caculé, BA: projetos arquitetônicos residenciais e comerciais, arquitetura de interiores e visualização 3D. Atendimento em Caculé e região.",
      },
      { property: "og:title", content: "Bonelli Arquitetura — Arquiteto em Caculé, BA" },
      {
        property: "og:description",
        content:
          "Projetos arquitetônicos, interiores e visualização 3D em Caculé, BA, pensados para unir identidade, funcionalidade e uma experiência única em cada espaço.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: PublicSite,
});
