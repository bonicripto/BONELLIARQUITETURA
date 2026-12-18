import { Link } from "@tanstack/react-router";
import {
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
  OFFICE_ADDRESS,
  WHATSAPP_LINK,
  WHATSAPP_NUMBER,
} from "@/lib/site/whatsapp";
import SupportChat from "./support-chat";

/* Menu interno (rotas) + botão WhatsApp — igual ao da versão Base44. */
export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-line-sand bg-sand/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <Link to="/" className="flex items-baseline gap-2">
          <span className="font-editorial text-2xl font-semibold tracking-wide text-ink2">
            BONELLI
          </span>
          <span className="text-[10px] font-semibold uppercase tracking-[0.35em] text-stone-text">
            Arquitetura
          </span>
        </Link>
        <nav className="hidden items-center gap-6 text-xs font-semibold uppercase tracking-[0.18em] text-ink2-soft md:flex">
          <Link to="/" className="hover:text-ink2">
            Início
          </Link>
          <Link to="/projeto" className="hover:text-ink2">
            Projeto
          </Link>
          <Link to="/financiamento" className="hover:text-ink2">
            Financiamento
          </Link>
          <Link to="/reuniao" className="hover:text-ink2">
            Reunião
          </Link>
        </nav>
        <a
          href={WHATSAPP_LINK}
          target="_blank"
          rel="noreferrer"
          className="rounded-full border border-ink2 px-4 py-2 text-xs font-bold uppercase tracking-[0.15em] text-ink2 transition hover:bg-ink2 hover:text-sand-3"
        >
          Vamos conversar
        </a>
      </div>
    </header>
  );
}

/* Rodapé preto — textos exatos da versão Base44. */
export function SiteFooter() {
  return (
    <footer className="bg-ink2 text-sand-3">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-3">
        <div>
          <p className="font-editorial text-2xl font-semibold tracking-wide">BONELLI ARQUITETURA</p>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-sand/70">
            Escritório de arquiteto em Caculé, BA. Projetos arquitetônicos e de interiores que
            transformam necessidades em espaços para viver.
          </p>
        </div>
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-sand/60">Navegação</p>
          <ul className="mt-4 space-y-2 text-sm">
            <li>
              <Link to="/" hash="projetos" className="hover:underline">
                Projetos
              </Link>
            </li>
            <li>
              <Link to="/" hash="servicos" className="hover:underline">
                Serviços
              </Link>
            </li>
            <li>
              <Link to="/" hash="sobre" className="hover:underline">
                Sobre
              </Link>
            </li>
            <li>
              <Link to="/" hash="metodo" className="hover:underline">
                Método
              </Link>
            </li>
            <li>
              <Link to="/" hash="contato" className="hover:underline">
                Contato
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-sand/60">Contato</p>
          <ul className="mt-4 space-y-2 text-sm">
            <li>
              <a href={WHATSAPP_LINK} target="_blank" rel="noreferrer" className="hover:underline">
                Conversar no WhatsApp — {WHATSAPP_NUMBER}
              </a>
            </li>
            <li>
              <a href={INSTAGRAM_URL} target="_blank" rel="noreferrer" className="hover:underline">
                Instagram — {INSTAGRAM_HANDLE}
              </a>
            </li>
            <li>{OFFICE_ADDRESS}</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-4 text-xs text-sand/60 sm:px-6">
          <span>© 2026 BONELLI ARQUITETURA — Projetos Arquitetônicos</span>
          <div className="flex items-center gap-5">
            <Link to="/privacidade" className="hover:underline">
              Política de Privacidade
            </Link>
            <Link to="/termos" className="hover:underline">
              Termos de Uso
            </Link>
            <button
              type="button"
              onClick={() => window.dispatchEvent(new Event("bonelli:open-support"))}
              className="hover:underline"
            >
              Suporte
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}

/* Envoltório das páginas públicas com menu/rodapé/chat. */
export function PublicPage({ children }: { children: React.ReactNode }) {
  return (
    <div className="site-light min-h-screen bg-sand font-sans text-ink2">
      <SiteHeader />
      {children}
      <SiteFooter />
      <SupportChat />
    </div>
  );
}
