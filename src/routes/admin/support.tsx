import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { useSupport } from "@/store";
import { can } from "@/auth/rbac";
import { Guard, PageHeader, Tabs, useStaffRole } from "@/components/admin/ui";
import { formatDate } from "@/lib/format";
import { useLang } from "@/hooks/use-shop";

export const Route = createFileRoute("/admin/support")({ component: () => <Guard module="supportInbox"><Inbox /></Guard> });

function Inbox() {
  const { t } = useTranslation();
  const lang = useLang();
  const role = useStaffRole();
  const { threads, addMessage, setStatus } = useSupport();
  const [f, setF] = useState<"open" | "resolved">("open");
  const [sel, setSel] = useState<string | null>(null);
  const [text, setText] = useState("");
  const list = threads.filter((x) => x.status === f);
  const th = threads.find((x) => x.id === sel);
  return (
    <div>
      <PageHeader title={t("admin.supportInbox")} module="supportInbox" />
      <Tabs tabs={[{ key: "open", label: `${t("inbox.open")} (${threads.filter((x) => x.status === "open").length})` }, { key: "resolved", label: t("inbox.resolved") }]} value={f} onChange={setF} />
      <div className="grid gap-4 lg:grid-cols-[320px_minmax(0,1fr)]">
        <ul className="divide-y divide-ink-200 rounded border border-ink-200 bg-white">{list.map((x) => (
          <li key={x.id}><button className={`w-full p-3 text-start ${sel === x.id ? "bg-brand-50" : ""}`} onClick={() => setSel(x.id)}>
            <span className="flex justify-between gap-2"><span className="font-semibold">{x.customerName}</span><span className="text-xs text-ink-500">{t(`inbox.${x.channel}`)}</span></span>
            <span className="line-clamp-1 text-sm text-ink-600">{x.messages[x.messages.length - 1]?.text}</span>
          </button></li>
        ))}{!list.length && <li className="p-6 text-center text-ink-500">{t("admin.empty")}</li>}</ul>
        {th && (
          <section className="card-flat flex flex-col p-4">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2"><h2 className="font-bold">{th.customerName}</h2>
              <button className="btn-secondary min-h-9 text-sm" onClick={() => setStatus(th.id, th.status === "open" ? "resolved" : "open")}>{th.status === "open" ? t("inbox.markResolved") : t("inbox.reopen")}</button></div>
            <div className="flex-1 space-y-2">{th.messages.map((m, i) => (
              <div key={i} className={`max-w-[85%] rounded p-3 text-sm ${m.from === "agent" ? "ms-auto bg-brand-50" : "bg-ink-50"}`}><p>{m.text}</p><p className="mt-1 text-xs text-ink-500">{formatDate(m.at, lang, true)}</p></div>
            ))}</div>
            {can(role, "supportInbox", "reply") && (
              <form className="mt-3 flex gap-2" onSubmit={(e) => { e.preventDefault(); if (!text.trim()) return; addMessage(th.id, { from: "agent", text: text.trim(), at: new Date().toISOString() }); setText(""); }}>
                <label htmlFor="reply" className="sr-only">{t("inbox.reply")}</label><input id="reply" className="field" placeholder={t("inbox.reply")} value={text} onChange={(e) => setText(e.target.value)} /><button className="btn-primary">{t("chat.send")}</button>
              </form>
            )}
            <p className="mt-2 text-xs text-ink-500">{t("inbox.simulated")}</p>
          </section>
        )}
      </div>
    </div>
  );
}
