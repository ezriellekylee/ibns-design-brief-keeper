import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { toast } from "sonner";
import { Trash2, Plus } from "lucide-react";
import { useLoyalty, useSession, useSettings } from "@/store";
import { uid } from "@/store/persist";
import { can } from "@/auth/rbac";
import { Guard, PageHeader, DataTable, Tabs, MoneyInput, useStaffRole } from "@/components/admin/ui";
import { formatDate, formatNumber } from "@/lib/format";
import { tierFor } from "@/lib/selectors";
import { useLang } from "@/hooks/use-shop";
import { ledgerNote } from "@/lib/ledger-note";
import type { LedgerEntry, LoyaltyTier, Perk } from "@/types";

export const Route = createFileRoute("/admin/loyalty")({ component: () => <Guard module="loyaltyRules"><LoyaltyAdmin /></Guard> });

type Tab = "rules" | "tiers" | "perks" | "ledger" | "customers";
function LoyaltyAdmin() {
  const { t } = useTranslation();
  const lang = useLang();
  const role = useStaffRole();
  const staffRole = useSession((s) => s.staffRole);
  const L = useLoyalty();
  const { pointsPerCurrencyUnit, pointsPerOmr, patch } = useSettings();
  const rules = can(role, "loyaltyRules", "editRules");
  const tabs: { key: Tab; label: string }[] = [
    ...(can(role, "loyaltyRules", "viewRules") ? [{ key: "rules" as Tab, label: t("loyaltyAdmin.rules") }, { key: "tiers" as Tab, label: t("loyaltyAdmin.tiers") }, { key: "perks" as Tab, label: t("loyaltyAdmin.perks") }] : []),
    ...(can(role, "loyaltyRules", "viewLedger") ? [{ key: "ledger" as Tab, label: t("loyaltyAdmin.ledger") }] : []),
    ...(can(role, "loyaltyRules", "viewCustomerPoints") ? [{ key: "customers" as Tab, label: t("loyaltyAdmin.customerPoints") }] : []),
  ];
  const [tab, setTab] = useState<Tab>(tabs[0]?.key ?? "ledger");
  const [q, setQ] = useState("");
  const [sel, setSel] = useState<string | null>(null);
  const [adj, setAdj] = useState({ points: 0, reason: "" });
  const cust = L.customers.find((c) => c.id === sel);
  return (
    <div>
      <PageHeader title={t("admin.loyalty")} module="loyaltyRules" />
      <Tabs tabs={tabs} value={tab} onChange={setTab} />
      {tab === "rules" && (
        <div className="card-flat max-w-md space-y-3 p-4">
          <label className="label" htmlFor="ppu">{t("loyaltyAdmin.pointsPer")}</label>
          <input id="ppu" type="number" min={0} step="0.1" className="field" readOnly={!rules} value={pointsPerCurrencyUnit} onChange={(e) => patch({ pointsPerCurrencyUnit: Number(e.target.value) })} />
          <label className="label" htmlFor="ppo">{t("points.rate")}</label>
          <input id="ppo" type="number" min={1} step="1" className="field" readOnly={!rules} value={pointsPerOmr} onChange={(e) => patch({ pointsPerOmr: Math.max(1, Math.floor(Number(e.target.value)) || 1) })} />
          <p className="text-xs text-ink-500">{t("admin.sampleNote")}</p>
        </div>
      )}
      {tab === "tiers" && (
        <div className="space-y-3">
          {L.tiers.map((tr) => <TierRow key={tr.id} tier={tr} perks={L.perks} editable={rules} onSave={L.upsertTier} onDelete={() => L.deleteTier(tr.id)} />)}
          {rules && <button className="btn-secondary" onClick={() => L.upsertTier({ id: uid("t"), name: { ar: "[مستوى جديد]", en: "[New tier]" }, minPoints: 2000, perkIds: [] })}><Plus className="size-4" />{t("loyaltyAdmin.addTier")}</button>}
        </div>
      )}
      {tab === "perks" && (
        <div className="space-y-3">
          {L.perks.map((p) => <PerkRow key={p.id} perk={p} editable={rules} onSave={L.upsertPerk} onDelete={() => L.deletePerk(p.id)} />)}
          {rules && <button className="btn-secondary" onClick={() => L.upsertPerk({ id: uid("k"), name: { ar: "[ميزة جديدة]", en: "[New perk]" }, costPoints: 100, value: { kind: "amount", amount: 1 } })}><Plus className="size-4" />{t("loyaltyAdmin.addPerk")}</button>}
        </div>
      )}
      {tab === "ledger" && (
        <DataTable<LedgerEntry> rows={L.ledger} rowKey={(e) => e.id} empty={t("admin.empty")} cols={[
          { key: "d", label: t("admin.date"), cell: (e) => formatDate(e.at, lang, true) },
          { key: "c", label: t("admin.customer"), cell: (e) => L.customers.find((c) => c.id === e.customerId)?.name ?? e.customerId },
          { key: "k", label: t("loyaltyAdmin.kind"), cell: (e) => t(`loyalty.kind.${e.kind}`) },
          { key: "p", label: t("loyaltyAdmin.points"), cell: (e) => <span dir="ltr" className={e.points < 0 ? "text-brand-700" : "text-success"}>{e.points > 0 ? "+" : ""}{formatNumber(e.points, lang)}</span> },
          { key: "o", label: t("order.number"), cell: (e) => e.ref?.number ?? "—" },
          { key: "s", label: t("loyaltyAdmin.staff"), cell: (e) => (e.staffId ? t(`roles.${e.staffId}`, { defaultValue: e.staffId }) : "—") },
          { key: "n", label: t("loyaltyAdmin.note"), cell: (e) => ledgerNote(e, t, lang, L.perks) },
        ]} />
      )}
      {tab === "customers" && (
        <div className="grid gap-4 lg:grid-cols-2">
          <div>
            <label className="mb-2 block"><span className="sr-only">{t("admin.search")}</span><input className="field" placeholder={t("loyaltyAdmin.searchCustomer")} value={q} onChange={(e) => setQ(e.target.value)} /></label>
            <ul className="divide-y divide-ink-200 rounded border border-ink-200 bg-white">{L.customers.filter((c) => !q || c.name.toLowerCase().includes(q.toLowerCase()) || c.email.includes(q)).map((c) => (
              <li key={c.id}><button className={`flex min-h-12 w-full items-center justify-between px-3 text-start ${sel === c.id ? "bg-brand-50" : ""}`} onClick={() => setSel(c.id)}><span><span className="block font-semibold">{c.name}</span><span className="text-xs text-ink-500">{t(`roles.${c.role}`)}</span></span><strong>{formatNumber(c.points, lang)}</strong></button></li>
            ))}</ul>
          </div>
          {cust && (
            <form className="card-flat space-y-3 p-4" onSubmit={(e) => { e.preventDefault(); if (!adj.reason.trim() || !adj.points) return; L.addEntry({ customerId: cust.id, kind: "adjust", points: adj.points, note: adj.reason.trim(), staffId: staffRole ?? "" }); setAdj({ points: 0, reason: "" }); toast.success(t("admin.saved")); }}>
              <h2 className="font-bold">{cust.name}</h2>
              <p>{t("loyalty.balance")}: <strong className="text-2xl">{formatNumber(cust.points, lang)}</strong> {cust.role === "loyalty" && <>· {tierFor(cust.points, L.tiers)?.name[lang]}</>}</p>
              <div><label className="label" htmlFor="ap">{t("loyaltyAdmin.adjustBy")}</label><input id="ap" type="number" className="field" value={adj.points} onChange={(e) => setAdj({ ...adj, points: Number(e.target.value) })} /></div>
              <div><label className="label" htmlFor="ar">{t("loyaltyAdmin.reason")}</label><input id="ar" required className="field" value={adj.reason} onChange={(e) => setAdj({ ...adj, reason: e.target.value })} /></div>
              <button className="btn-primary">{t("loyaltyAdmin.adjust")}</button>
            </form>
          )}
        </div>
      )}
    </div>
  );
}

function TierRow({ tier, perks, editable, onSave, onDelete }: { tier: LoyaltyTier; perks: Perk[]; editable: boolean; onSave: (t: LoyaltyTier) => void; onDelete: () => void }) {
  const { t } = useTranslation();
  const lang = useLang();
  const [v, setV] = useState(tier);
  return (
    <fieldset disabled={!editable} className="card-flat grid gap-3 p-4 md:grid-cols-4 md:items-end">
      <div><label className="label" htmlFor={`ta${tier.id}`}>{t("admin.nameAr")}</label><input id={`ta${tier.id}`} dir="rtl" className="field" value={v.name.ar} onChange={(e) => setV({ ...v, name: { ...v.name, ar: e.target.value } })} /></div>
      <div><label className="label" htmlFor={`te${tier.id}`}>{t("admin.nameEn")}</label><input id={`te${tier.id}`} dir="ltr" className="field" value={v.name.en} onChange={(e) => setV({ ...v, name: { ...v.name, en: e.target.value } })} /></div>
      <div><label className="label" htmlFor={`tm${tier.id}`}>{t("loyaltyAdmin.minPoints")}</label><input id={`tm${tier.id}`} type="number" min={0} className="field" value={v.minPoints} onChange={(e) => setV({ ...v, minPoints: Number(e.target.value) })} /></div>
      <div className="flex gap-2">{editable && <><button type="button" className="btn-primary" onClick={() => { onSave(v); toast.success(t("admin.saved")); }}>{t("common.save")}</button><button type="button" className="btn-ghost text-brand-700" aria-label={t("admin.delete")} onClick={onDelete}><Trash2 className="size-4" /></button></>}</div>
      <div className="flex flex-wrap gap-3 md:col-span-4">{perks.map((p) => <label key={p.id} className="flex items-center gap-1.5 text-sm"><input type="checkbox" className="size-4 accent-brand-500" checked={v.perkIds.includes(p.id)} onChange={() => setV({ ...v, perkIds: v.perkIds.includes(p.id) ? v.perkIds.filter((x) => x !== p.id) : [...v.perkIds, p.id] })} />{p.name[lang]}</label>)}</div>
    </fieldset>
  );
}

function PerkRow({ perk, editable, onSave, onDelete }: { perk: Perk; editable: boolean; onSave: (p: Perk) => void; onDelete: () => void }) {
  const { t } = useTranslation();
  const [v, setV] = useState(perk);
  return (
    <fieldset disabled={!editable} className="card-flat grid gap-3 p-4 md:grid-cols-6 md:items-end">
      <div><label className="label" htmlFor={`pa${perk.id}`}>{t("admin.nameAr")}</label><input id={`pa${perk.id}`} dir="rtl" className="field" value={v.name.ar} onChange={(e) => setV({ ...v, name: { ...v.name, ar: e.target.value } })} /></div>
      <div><label className="label" htmlFor={`pe${perk.id}`}>{t("admin.nameEn")}</label><input id={`pe${perk.id}`} dir="ltr" className="field" value={v.name.en} onChange={(e) => setV({ ...v, name: { ...v.name, en: e.target.value } })} /></div>
      <div><label className="label" htmlFor={`pc${perk.id}`}>{t("loyaltyAdmin.cost")}</label><input id={`pc${perk.id}`} type="number" min={1} className="field" value={v.costPoints} onChange={(e) => setV({ ...v, costPoints: Number(e.target.value) })} /></div>
      <div><label className="label" htmlFor={`pk${perk.id}`}>{t("promo.type")}</label><select id={`pk${perk.id}`} className="field" value={v.value.kind} onChange={(e) => setV({ ...v, value: { ...v.value, kind: e.target.value as Perk["value"]["kind"] } })}><option value="amount">{t("loyaltyAdmin.amountOff")}</option><option value="percent">{t("loyaltyAdmin.percentOff")}</option><option value="freeShipping">{t("loyalty.freeShipping")}</option></select></div>
      <div>{v.value.kind === "amount" ? <><label className="label" htmlFor={`pv${perk.id}`}>{t("promo.value")}</label><MoneyInput id={`pv${perk.id}`} value={v.value.amount ?? 0} onChange={(n) => setV({ ...v, value: { kind: "amount", amount: n } })} /></> : v.value.kind === "percent" ? <><label className="label" htmlFor={`pv${perk.id}`}>%</label><input id={`pv${perk.id}`} type="number" min={1} max={100} className="field" value={v.value.amount ?? 0} onChange={(e) => setV({ ...v, value: { kind: "percent", amount: Number(e.target.value) } })} /></> : null}</div>
      <div className="flex gap-2">{editable && <><button type="button" className="btn-primary" onClick={() => { onSave(v); toast.success(t("admin.saved")); }}>{t("common.save")}</button><button type="button" className="btn-ghost text-brand-700" aria-label={t("admin.delete")} onClick={onDelete}><Trash2 className="size-4" /></button></>}</div>
    </fieldset>
  );
}
