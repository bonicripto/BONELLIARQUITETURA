import { createFileRoute } from "@tanstack/react-router";
import PublicSite from "@/components/site/PublicSite";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "BONELLI ARQUITETURA" },
      {
        name: "description",
        content:
          "Projetos arquitetônicos e de interiores que transformam necessidades em espaços para viver.",
      },
      { property: "og:title", content: "BONELLI ARQUITETURA" },
      {
        property: "og:description",
        content:
          "Projetos pensados para unir identidade, funcionalidade e uma experiência única em cada espaço.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: PublicSite,
});
