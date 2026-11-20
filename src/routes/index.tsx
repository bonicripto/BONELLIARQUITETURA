import { createFileRoute } from "@tanstack/react-router";
import PublicSite from "@/components/site/PublicSite";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Bonelli Arquitetura — Reforma, Construção e Interiores" },
      { name: "description", content: "Bonelli Arquitetura — reforma, construção e interiores em Caculé, BA. Chega de projetos iguais! Sua rotina, sua casa." },
      { property: "og:title", content: "Bonelli Arquitetura — Reforma, Construção e Interiores" },
      { property: "og:description", content: "Reforma, construção e interiores em Caculé, BA. Sua rotina, sua casa." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: PublicSite,
});
