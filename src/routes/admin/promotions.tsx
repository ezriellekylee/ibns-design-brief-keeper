import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { toast } from "sonner";
import { Trash2 } from "lucide-react";
import { useCatalog, usePromotions, useSession } from "@/store";
import { uid } from "@/store/persist";
import { can } from "@/auth/rbac";
import { Guard, PageHeader, DataTable, Tabs, MoneyInput, useStaffRole } from "@/components/admin/ui";
import { ProductCard } from "@/components/shop/ProductCard";
import { Price } from "@/components/shop/Price";
import { markdownStatus } from "@/lib/selectors";
import { formatDate } from "@/lib/format";
import { useLang, useNow } from "@/hooks/use-shop";
import type { Markdown, PromoCode } from "@/types";

export const Route = createFileRoute("/admin/promotions")({ component: () => <Guard module="promotions"><Promotions /></Guard> });

const toLocal = (d: Date) => new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 16);

function Promotions() {
  const { t } = useTranslation();
  const lang = useLang();
  const role = useStaffRole();
  const now = useNow();
  const staffRole = useSession((s) => s.staffRole);
  const { markdowns, promoCodes, addMarkdown, deleteMarkdown, addPromo, deletePromo } = usePromotions();
  const { products, categories } = useCatalog();
  const [tab, setTab] = useState<"md" | "codes">("md");
  const canCreate = can(role, "promotions", "create");
  const canDelete = can(role, "promotions", "delete");
  const [m, setM] = useState({ ar: "", en: "", pct: 10, prods: [] as string[], cats: [] as string[], start: "", end: "" });
  const [c, setC] = useState<{ code: string; type: "percent" | "fixed"; value: number; min: number; start: string; end: string }>({ code: "", type: "percent", value: 10, min: 0, start: "", end: "" });
  const preview = products.find((p) => m.prods.includes(p.id)) ?? products.find((p) => m.cats.includes(p.categoryId));
  const previewMd: Markdown = { id: "preview", name: { ar: m.ar, en: m.en }, percentOff: m.pct, productIds: m.prods, categoryIds: m.cats, startsAt: new Date(now - 1000).toISOString(), endsAt: new Date(now + 86400000).toISOString(), createdBy: "" };
  const st = (x: Markdown) => markdownStatus(x, now);
  return (
    <div>
      <PageHeader title={t("admin.promotions")} module="promotions" />
      <Tabs tabs={[{ key: "md", label: t("promo.markdowns") }, { key: "codes", label: t("promo.codes") }]} value={tab} onChange={setTab} />
      {tab === "md" ? (
        <div className="space-y-6">
          <DataTable<Markdown> rows={markdowns} rowKey={(x) => x.id} empty={t("admin.empty")} cols={[
            { key: "n", label: t("admin.name"), cell: (x) => x.name[lang] },
            { key: "s", label: t("promo.scope"), cell: (x) => <span className="text-xs">{[...x.productIds.map((id) => products.find((p) => p.id === id)?.name[lang]), ...x.categoryIds.map((id) => categories.find((cc) => cc.id === id)?.name[lang])].filter(Boolean).join(", ")}</span> },
            { key: "p", label: t("promo.percentOff"), cell: (x) => `${x.percentOff}%` },
            { key: "d", label: t("promo.dates"), cell: (x) => <span className="text-xs">{formatDate(x.startsAt, lang, true)} → {formatDate(x.endsAt, lang, true)}</span> },
            { key: "st", label: t("order.status"), cell: (x) => <span className={`rounded-sm px-2 py-0.5 text-xs font-bold ${st(x) === "active" ? "bg-success/10 text-success" : st(x) === "scheduled" ? "bg-info/10 text-info" : "bg-ink-100 text-ink-600"}`}>{t(`promo.status.${st(x)}`)}</span> },
            ...(canDelete ? [{ key: "x", label: "", cell: (x: Markdown) => <button className="btn-ghost text-brand-700" aria-label={t("admin.delete")} onClick={() => deleteMarkdown(x.id)}><Trash2 className="size-4" /></button> }] : []),
          ]} />
          {canCreate && (
            <form className="card-flat grid gap-4 p-4 lg:grid-cols-[1fr_260px]" onSubmit={(e) => {
              e.preventDefault();
              if (!m.start || !m.end || (!m.prods.length && !m.cats.length)) { toast.error(t("promo.fillAll")); return; }
              addMarkdown({ id: uid("m"), name: { ar: m.ar, en: m.en }, percentOff: m.pct, productIds: m.prods, categoryIds: m.cats, startsAt: new Date(m.start).toISOString(), endsAt: new Date(m.end).toISOString(), createdBy: staffRole ?? "" });
              toast.success(t("promo.scheduled")); setM({ ...m, ar: "", en: "", prods: [], cats: [] });
            }}>
              <div className="grid gap-3 md:grid-cols-2">
                <h2 className="font-bold md:col-span-2">{t("promo.newMarkdown")}</h2>
                <div><label className="label" htmlFor="mar">{t("admin.nameAr")}</label><input id="mar" dir="rtl" required className="field" value={m.ar} onChange={(e) => setM({ ...m, ar: e.target.value })} /></div>
                <div><label className="label" htmlFor="men">{t("admin.nameEn")}</label><input id="men" dir="ltr" required className="field" value={m.en} onChange={(e) => setM({ ...m, en: e.target.value })} /></div>
                <div><label className="label" htmlFor="mp">{t("promo.percentOff")}</label><input id="mp" type="number" min={1} max={90} required className="field" value={m.pct} onChange={(e) => setM({ ...m, pct: Number(e.target.value) })} /></div>
                <div />
                <div><label className="label" htmlFor="ms">{t("promo.start")}</label><input id="ms" type="datetime-local" required className="field" value={m.start} onChange={(e) => setM({ ...m, start: e.target.value })} onFocus={() => !m.start && setM({ ...m, start: toLocal(new Date()) })} /></div>
                <div><label className="label" htmlFor="me">{t("promo.end")}</label><input id="me" type="datetime-local" required className="field" value={m.end} onChange={(e) => setM({ ...m, end: e.target.value })} /></div>
                <fieldset><legend className="label">{t("filters.category")}</legend><div className="max-h-40 space-y-1 overflow-y-auto rounded border border-ink-200 p-2">{categories.map((cc) => <label key={cc.id} className="flex items-center gap-2 text-sm"><input type="checkbox" className="size-4 accent-brand-500" checked={m.cats.includes(cc.id)} onChange={() => setM({ ...m, cats: m.cats.includes(cc.id) ? m.cats.filter((x) => x !== cc.id) : [...m.cats, cc.id] })} />{cc.name[lang]}</label>)}</div></fieldset>
                <fieldset><legend className="label">{t("search.products")}</legend><div className="max-h-40 space-y-1 overflow-y-auto rounded border border-ink-200 p-2">{products.map((p) => <label key={p.id} className="flex items-center gap-2 text-sm"><input type="checkbox" className="size-4 accent-brand-500" checked={m.prods.includes(p.id)} onChange={() => setM({ ...m, prods: m.prods.includes(p.id) ? m.prods.filter((x) => x !== p.id) : [...m.prods, p.id] })} />{p.name[lang]}</label>)}</div></fieldset>
                <button className="btn-primary md:col-span-2">{t("promo.schedule")}</button>
              </div>
              <div><p className="label">{t("promo.preview")}</p>{preview ? <PreviewCard md={previewMd} id={preview.id} /> : <p className="text-sm text-ink-500">{t("promo.previewHint")}</p>}</div>
            </form>
          )}
        </div>
      ) : (
        <div className="space-y-6">
          <DataTable<PromoCode> rows={promoCodes} rowKey={(x) => x.code} empty={t("admin.empty")} cols={[
            { key: "c", label: t("cart.promoCode"), cell: (x) => <bdi dir="ltr" className="font-mono font-bold">{x.code}</bdi> },
            { key: "t", label: t("promo.type"), cell: (x) => t(`promo.${x.type}`) },
            { key: "v", label: t("promo.value"), cell: (x) => (x.type === "percent" ? `${x.value}%` : <Price amount={x.value} />) },
            { key: "m", label: t("promo.minSubtotal"), cell: (x) => (x.minSubtotal ? <Price amount={x.minSubtotal} /> : "—") },
            { key: "d", label: t("promo.dates"), cell: (x) => <span className="text-xs">{formatDate(x.startsAt, lang)} → {formatDate(x.endsAt, lang)}</span> },
            { key: "s", label: t("order.status"), cell: (x) => { const live = x.active && now >= new Date(x.startsAt).getTime() && now <= new Date(x.endsAt).getTime(); return <span className={`text-xs font-bold ${live ? "text-success" : "text-ink-500"}`}>{live ? t("promo.status.active") : t("promo.status.ended")}</span>; } },
            ...(canDelete ? [{ key: "x", label: "", cell: (x: PromoCode) => <button className="btn-ghost text-brand-700" aria-label={t("admin.delete")} onClick={() => deletePromo(x.code)}><Trash2 className="size-4" /></button> }] : []),
          ]} />
          {canCreate && (
            <form className="card-flat grid gap-3 p-4 md:grid-cols-3" onSubmit={(e) => { e.preventDefault(); const p: PromoCode = { code: c.code.toUpperCase(), type: c.type, value: c.value, startsAt: new Date(c.start || Date.now()).toISOString(), endsAt: new Date(c.end || Date.now() + 30 * 86400000).toISOString(), active: true }; if (c.min > 0) p.minSubtotal = c.min; addPromo(p); toast.success(t("admin.saved")); setC({ ...c, code: "" }); }}>
              <h2 className="font-bold md:col-span-3">{t("promo.newCode")}</h2>
              <div><label className="label" htmlFor="pc">{t("cart.promoCode")}</label><input id="pc" dir="ltr" required className="field uppercase" value={c.code} onChange={(e) => setC({ ...c, code: e.target.value })} /></div>
              <div><label className="label" htmlFor="pt">{t("promo.type")}</label><select id="pt" className="field" value={c.type} onChange={(e) => setC({ ...c, type: e.target.value === "fixed" ? "fixed" : "percent" })}><option value="percent">{t("promo.percent")}</option><option value="fixed">{t("promo.fixed")}</option></select></div>
              <div><label className="label" htmlFor="pv">{t("promo.value")}</label>{c.type === "fixed" ? <MoneyInput id="pv" value={c.value} onChange={(n) => setC({ ...c, value: n })} /> : <input id="pv" type="number" min={1} max={100} className="field" value={c.value} onChange={(e) => setC({ ...c, value: Number(e.target.value) })} />}</div>
              <div><label className="label" htmlFor="pm">{t("promo.minSubtotal")}</label><MoneyInput id="pm" value={c.min} onChange={(n) => setC({ ...c, min: n })} /></div>
              <div><label className="label" htmlFor="ps">{t("promo.start")}</label><input id="ps" type="date" className="field" value={c.start} onChange={(e) => setC({ ...c, start: e.target.value })} /></div>
              <div><label className="label" htmlFor="pe">{t("promo.end")}</label><input id="pe" type="date" className="field" value={c.end} onChange={(e) => setC({ ...c, end: e.target.value })} /></div>
              <button className="btn-primary md:col-span-3">{t("common.save")}</button>
            </form>
          )}
        </div>
      )}
    </div>
  );
}

/** Live preview: temporarily render the card with the draft markdown applied. */
function PreviewCard({ md, id }: { md: Markdown; id: string }) {
  const p = useCatalog((s) => s.products.find((x) => x.id === id));
  const real = usePromotions((s) => s.markdowns);
  if (!p) return null;
  return <PromoPreviewScope markdowns={[...real, md]}><ProductCard p={p} /></PromoPreviewScope>;
}
function PromoPreviewScope({ markdowns, children }: { markdowns: Markdown[]; children: React.ReactNode }) {
  // Card reads from the store; render a static badge preview on top for the draft.
  const { t } = useTranslation();
  const top = markdowns[markdowns.length - 1];
  return <div className="relative">{children}{top && <span className="badge-sale absolute end-2 top-2"><span>{t("badge.off", { percent: top.percentOff })}</span></span>}</div>;
}
