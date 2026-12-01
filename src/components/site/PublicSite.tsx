import { ArrowDown, ArrowUpRight } from "lucide-react";
import { INSTAGRAM_URL, WHATSAPP_LINK } from "@/lib/site/whatsapp";
import { PublicPage } from "./site-chrome";

/* Página inicial — réplica fiel da versão Base44 do Vítor.
   Textos exatos do inventário; onde a versão dele está vazia (portfólio,
   depoimentos, foto do Sobre, estatísticas), o vazio é replicado com o
   mesmo aviso, sem inventar projetos, depoimentos ou números. */

const SECTION_LABEL = "text-xs font-bold uppercase tracking-[0.3em] text-stone-text";

function Hero() {
  return (
    <section className="mx-auto max-w-6xl px-4 pb-16 pt-16 sm:px-6 sm:pt-24">
      <p className="text-xs font-semibold uppercase tracking-[0.3em] text-stone-text">
        Bonelli Arquitetura — Caculé · BA
      </p>
      <h1 className="mt-6 font-editorial text-7xl font-light leading-none tracking-wide text-ink2 sm:text-8xl">
        SALA
      </h1>
      <p className="mt-6 max-w-xl text-lg leading-relaxed text-stone-text">
        Projetos pensados para unir identidade, funcionalidade e uma experiência única em cada
        espaço.
      </p>
      <div className="mt-8 flex flex-wrap items-center gap-4">
        <a
          href={WHATSAPP_LINK}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 rounded-full bg-ink2 px-6 py-3 text-xs font-bold uppercase tracking-[0.15em] text-sand-3 transition hover:bg-ink2-soft"
        >
          Vamos conversar <ArrowUpRight size={14} />
        </a>
        <a
          href="#projetos"
          className="inline-flex items-center gap-2 rounded-full border border-ink2 px-6 py-3 text-xs font-bold uppercase tracking-[0.15em] text-ink2 transition hover:bg-ink2 hover:text-sand-3"
        >
          Rolar para descobrir <ArrowDown size={14} />
        </a>
      </div>
      {/* Imagem do hero não renderizou na versão do Base44 — painel neutro,
          sem foto inventada. */}
      <div
        aria-hidden
        className="mt-12 aspect-[16/9] w-full rounded-2xl border border-line-sand bg-[repeating-linear-gradient(45deg,#efe9db_0_12px,#f5f1e8_12px_24px)]"
      />
      <nav
        aria-label="Seções"
        className="mt-8 flex flex-wrap items-center justify-center gap-x-8 gap-y-2 text-xs font-semibold uppercase tracking-[0.2em] text-stone-text"
      >
        <a href="#projetos" className="hover:text-ink2">
          Projetos
        </a>
        <a href="#servicos" className="hover:text-ink2">
          Serviços
        </a>
        <a href="#sobre" className="hover:text-ink2">
          Sobre
        </a>
        <a href="#metodo" className="hover:text-ink2">
          Método
        </a>
        <a href="#contato" className="hover:text-ink2">
          Contato
        </a>
      </nav>
    </section>
  );
}

const STATS: { label: string }[] = [
  { label: "Projetos desenvolvidos" },
  { label: "Cidades atendidas" },
  { label: "Projetos residenciais e comerciais" },
];

function Stats() {
  return (
    <section className="border-y border-line-sand bg-sand-2/60">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 text-center sm:grid-cols-3 sm:px-6">
        {STATS.map((s) => (
          <div key={s.label}>
            <p className="font-editorial text-3xl font-light italic text-stone-text">EDITÁVEL</p>
            <p className="mt-2 text-xs font-semibold uppercase tracking-[0.2em] text-ink2-soft">
              {s.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

function Projects() {
  return (
    <section id="projetos" className="mx-auto max-w-6xl scroll-mt-24 px-4 py-20 sm:px-6">
      <p className={SECTION_LABEL}>Nossos projetos</p>
      <h2 className="mt-4 max-w-2xl font-editorial text-4xl font-medium leading-tight sm:text-5xl">
        Cada projeto nasce de uma história diferente.
      </h2>
      <p className="mt-4 max-w-2xl leading-relaxed text-stone-text">
        Arquitetura desenvolvida a partir das necessidades, possibilidades e identidade de cada
        cliente.
      </p>
      <p className="mt-10 rounded-xl border border-dashed border-line-sand bg-sand-3 px-6 py-10 text-center text-sm leading-relaxed text-stone-text">
        Projetos em breve. Cadastre-os no painel (Admin → Projetos).
      </p>
    </section>
  );
}

const SERVICES: { n: string; title: string; desc: string }[] = [
  {
    n: "01",
    title: "Projeto Arquitetônico",
    desc: "Projetos desenvolvidos para organizar espaços, fluxos, usos e identidade arquitetônica de forma funcional e estética.",
  },
  {
    n: "02",
    title: "Arquitetura de Interiores",
    desc: "Criação de ambientes que conectam arquitetura, materiais, iluminação, mobiliário e identidade em uma experiência única.",
  },
  {
    n: "03",
    title: "Visualização 3D",
    desc: "Modelagem tridimensional e imagens realistas que permitem compreender o projeto, seus materiais e sua atmosfera antes de construir.",
  },
  {
    n: "04",
    title: "Projetos para Empreendimentos",
    desc: "Soluções arquitetônicas e estudos voltados à valorização de imóveis, terrenos, loteamentos e novos empreendimentos.",
  },
];

function Services() {
  return (
    <section id="servicos" className="mx-auto max-w-6xl scroll-mt-24 px-4 py-20 sm:px-6">
      <p className={SECTION_LABEL}>O que fazemos</p>
      <h2 className="mt-4 font-editorial text-4xl font-medium leading-tight sm:text-5xl">
        Serviços
      </h2>
      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {SERVICES.map((s) => (
          <article key={s.n} className="rounded-2xl border border-line-sand bg-sand-3 p-6">
            <p className="font-editorial text-2xl font-light text-stone-text">{s.n}.</p>
            <h3 className="mt-3 text-lg font-bold text-ink2">{s.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-stone-text">{s.desc}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="sobre" className="mx-auto max-w-6xl scroll-mt-24 px-4 py-20 sm:px-6">
      <div className="grid gap-10 md:grid-cols-2 md:items-start">
        <div>
          <p className={SECTION_LABEL}>Sobre</p>
          <h2 className="mt-4 font-editorial text-4xl font-medium leading-tight sm:text-5xl">
            Projetar é entender antes de desenhar.
          </h2>
          <p className="mt-6 leading-relaxed text-stone-text">
            Na Bonelli Arquitetura, cada projeto parte da compreensão das pessoas, do espaço e das
            possibilidades — para criar uma arquitetura que responde à vida real, com clareza,
            proporção e identidade.
          </p>
          <p className="mt-8 font-editorial text-xl font-medium text-ink2">Vitor Bonelli</p>
          <p className="text-sm text-stone-text">Arquiteto e Urbanista</p>
        </div>
        <div className="flex aspect-[4/3] flex-col items-center justify-center rounded-2xl border border-dashed border-line-sand bg-sand-3 px-6 text-center">
          <p className="text-sm leading-relaxed text-stone-text">
            Imagem em configuração (Admin → Editar Site → Imagens)
          </p>
        </div>
      </div>
    </section>
  );
}

const METHOD_STEPS: { n: string; title: string; desc: string }[] = [
  {
    n: "01",
    title: "Briefing",
    desc: "Entendemos o espaço, a rotina, as necessidades, referências e objetivos do projeto.",
  },
  {
    n: "02",
    title: "Conceito e organização",
    desc: "As informações do briefing começam a se transformar em soluções de arquitetura, organização dos ambientes e identidade do projeto.",
  },
  {
    n: "03",
    title: "Projeto",
    desc: "Desenvolvemos a solução arquitetônica com atenção à funcionalidade, proporção, estética e viabilidade de execução.",
  },
  {
    n: "04",
    title: "Visualização 3D",
    desc: "O projeto ganha volume, materiais, iluminação e imagens realistas para que cada decisão possa ser compreendida com clareza.",
  },
  {
    n: "05",
    title: "Detalhamento e próximos passos",
    desc: "De acordo com o escopo contratado, o projeto pode avançar para documentação, detalhamentos complementares e suporte à execução.",
  },
];

function Method() {
  return (
    <section id="metodo" className="border-y border-line-sand bg-sand-2/60">
      <div className="mx-auto max-w-6xl scroll-mt-24 px-4 py-20 sm:px-6">
        <p className={SECTION_LABEL}>O método</p>
        <h2 className="mt-4 max-w-2xl font-editorial text-4xl font-medium leading-tight sm:text-5xl">
          Da primeira conversa à visualização do projeto.
        </h2>
        <p className="mt-4 max-w-2xl leading-relaxed text-stone-text">
          Um processo claro para transformar necessidades em arquitetura.
        </p>
        <ol className="mt-10 space-y-6">
          {METHOD_STEPS.map((s) => (
            <li key={s.n} className="flex gap-5 rounded-2xl border border-line-sand bg-sand-3 p-6">
              <span className="font-editorial text-3xl font-light text-stone-text">{s.n}.</span>
              <div>
                <h3 className="text-lg font-bold text-ink2">{s.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-stone-text">{s.desc}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Testimonials() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-20 text-center sm:px-6">
      <p className={SECTION_LABEL}>Experiências</p>
      <h2 className="mx-auto mt-4 max-w-2xl font-editorial text-4xl font-medium leading-tight sm:text-5xl">
        O que nossos clientes dizem.
      </h2>
      <p className="mx-auto mt-4 max-w-xl leading-relaxed text-stone-text">
        Em breve, depoimentos reais de clientes ocuparão este espaço.
      </p>
      <p className="mx-auto mt-8 inline-block rounded-full border border-dashed border-line-sand bg-sand-3 px-5 py-2 text-xs font-bold uppercase tracking-[0.2em] text-stone-text">
        Cadastre em Admin → Depoimentos
      </p>
    </section>
  );
}

function Contact() {
  return (
    <section
      id="contato"
      className="mx-auto max-w-6xl scroll-mt-24 px-4 pb-24 pt-4 text-center sm:px-6"
    >
      <p className={SECTION_LABEL}>Entre em contato</p>
      <h2 className="mx-auto mt-4 max-w-2xl font-editorial text-4xl font-medium leading-tight sm:text-5xl">
        Todo projeto começa por uma conversa.
      </h2>
      <p className="mx-auto mt-4 max-w-xl leading-relaxed text-stone-text">
        Conte um pouco sobre o que você pretende criar. A partir daí, podemos entender seu projeto e
        definir os próximos passos.
      </p>
      <a
        href={WHATSAPP_LINK}
        target="_blank"
        rel="noreferrer"
        className="mt-8 inline-flex items-center gap-2 rounded-full bg-ink2 px-8 py-3.5 text-xs font-bold uppercase tracking-[0.15em] text-sand-3 transition hover:bg-ink2-soft"
      >
        Vamos conversar <ArrowUpRight size={14} />
      </a>
      <p className="mt-6 text-sm text-stone-text">
        Prefere ver os projetos?{" "}
        <a
          href={INSTAGRAM_URL}
          target="_blank"
          rel="noreferrer"
          className="font-semibold text-ink2 underline"
        >
          Instagram
        </a>
      </p>
    </section>
  );
}

export default function PublicSite() {
  return (
    <PublicPage>
      <main>
        <Hero />
        <Stats />
        <Projects />
        <Services />
        <About />
        <Method />
        <Testimonials />
        <Contact />
      </main>
    </PublicPage>
  );
}
