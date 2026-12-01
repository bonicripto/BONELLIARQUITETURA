import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import { MessageCircle, Send, X } from "lucide-react";
import { WHATSAPP_LINK } from "@/lib/site/whatsapp";

/* Chat flutuante "Suporte Bonelli" — presente em todas as páginas
   públicas (inicial, privacidade, termos). Sem back-end: a conversa é
   local e a resposta direciona para o WhatsApp.
   O botão "Suporte" do rodapé abre o chat via evento
   "bonelli:open-support". */
export default function SupportChat() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [sent, setSent] = useState(false);

  useEffect(() => {
    const handler = () => setOpen(true);
    window.addEventListener("bonelli:open-support", handler);
    return () => window.removeEventListener("bonelli:open-support", handler);
  }, []);

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (input.trim().length === 0) return;
    setInput("");
    setSent(true);
  }

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3">
      {open && (
        <div className="w-[320px] overflow-hidden rounded-2xl border border-line-sand bg-sand-3 shadow-2xl">
          <div className="flex items-start justify-between bg-ink2 px-4 py-3 text-sand-3">
            <div>
              <p className="font-semibold">Suporte Bonelli</p>
              <p className="text-xs opacity-70">Respondemos em breve</p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Fechar chat"
              className="rounded p-1 hover:bg-white/10"
            >
              <X size={16} />
            </button>
          </div>
          <div className="space-y-3 px-4 py-4 text-sm leading-relaxed text-ink2-soft">
            <p className="rounded-xl rounded-tl-none bg-sand-2 px-3 py-2">
              Olá! Como podemos ajudar? Conte sobre seu projeto, financiamento ou tire suas dúvidas.
            </p>
            {sent && (
              <p className="rounded-xl rounded-tl-none bg-sand-2 px-3 py-2">
                Obrigado pela mensagem! Para uma resposta mais rápida, fale com a gente direto no
                WhatsApp.
              </p>
            )}
          </div>
          {sent ? (
            <div className="border-t border-line-sand px-4 py-3">
              <a
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noreferrer"
                className="block rounded-lg bg-ink2 px-4 py-2.5 text-center text-sm font-bold text-sand-3 transition hover:bg-ink2-soft"
              >
                Conversar no WhatsApp
              </a>
            </div>
          ) : (
            <form
              onSubmit={onSubmit}
              className="flex items-center gap-2 border-t border-line-sand px-3 py-2"
            >
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Digite sua mensagem..."
                aria-label="Digite sua mensagem"
                className="min-w-0 flex-1 bg-transparent px-1 py-2 text-sm text-ink2 outline-none placeholder:text-stone-text"
              />
              <button
                type="submit"
                aria-label="Enviar mensagem"
                className="rounded-full bg-ink2 p-2 text-sand-3 transition hover:bg-ink2-soft"
              >
                <Send size={15} />
              </button>
            </form>
          )}
        </div>
      )}
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? "Fechar suporte" : "Abrir suporte"}
        className="flex h-14 w-14 items-center justify-center rounded-full bg-ink2 text-sand-3 shadow-xl transition hover:bg-ink2-soft"
      >
        {open ? <X size={22} /> : <MessageCircle size={22} />}
      </button>
    </div>
  );
}
