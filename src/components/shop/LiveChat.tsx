import { MessageCircle, Send } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { useIsMobile } from "@/hooks/use-mobile";
import { useSession, useSupport } from "@/store";
import { useCustomer } from "@/hooks/use-shop";
import { startLiveChat } from "@/lib/shop-actions";
import { Panel } from "./Panel";

export function LiveChat() {
  const { t } = useTranslation();
  const mobile = useIsMobile();
  const [open, setOpen] = useState(false);
  const [text, setText] = useState("");
  const id = useSession((s) => s.liveChatId);
  const thread = useSupport((s) => s.threads.find((x) => x.id === id));
  const c = useCustomer();
  const end = useRef<HTMLDivElement>(null);
  useEffect(() => { end.current?.scrollIntoView({ block: "end" }); }, [thread?.messages.length, open]);
  const send = (e: React.FormEvent) => { e.preventDefault(); if (!text.trim()) return; startLiveChat(text.trim(), c?.name ?? "Guest"); setText(""); };
  return (
    <>
      <button type="button" onClick={() => setOpen(true)} aria-label={t("support.liveChat")} className="fixed bottom-[calc(4.5rem+env(safe-area-inset-bottom))] end-4 z-30 inline-flex size-14 items-center justify-center rounded bg-brand-gradient text-white shadow-lift md:bottom-6">
        <MessageCircle className="size-6" />
      </button>
      <Panel open={open} onOpenChange={setOpen} side={mobile ? "bottom" : "end"} title={t("support.liveChat")} width="w-full md:w-[380px]" className={mobile ? "h-[80dvh]" : ""}
        footer={<form onSubmit={send} className="flex gap-2"><label htmlFor="chat-in" className="sr-only">{t("chat.placeholder")}</label><input id="chat-in" value={text} onChange={(e) => setText(e.target.value)} className="field" placeholder={t("chat.placeholder")} /><button className="btn-primary px-3" aria-label={t("chat.send")}><Send className="size-4 rtl:rotate-180" /></button></form>}>
        <div className="space-y-2 p-4" aria-live="polite">
          <p className="rounded bg-ink-50 p-3 text-sm">{t("chat.welcome")}</p>
          {thread?.messages.map((m, i) => (
            <p key={i} className={`max-w-[85%] rounded p-3 text-sm ${m.from === "customer" ? "ms-auto bg-brand-50" : "bg-ink-50"}`}>{m.text}</p>
          ))}
          <div ref={end} />
        </div>
      </Panel>
    </>
  );
}
