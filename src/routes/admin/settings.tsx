import { createFileRoute } from "@tanstack/react-router";
import { useTranslation } from "react-i18next";
import { ShieldCheck, Plus, Trash2 } from "lucide-react";
import { useSettings } from "@/store";
import { uid } from "@/store/persist";
import { Guard, PageHeader, MoneyInput } from "@/components/admin/ui";
import { Switch } from "@/components/ui/switch";

export const Route = createFileRoute("/admin/settings")({ component: () => <Guard module="paymentTaxSecurity"><Settings /></Guard> });

function Settings() {
  const { t } = useTranslation();
  const s = useSettings();
  const Toggle = ({ id, label, checked, onChange }: { id: string; label: string; checked: boolean; onChange: (v: boolean) => void }) => (
    <div className="flex min-h-12 items-center justify-between gap-3"><label htmlFor={id} className="font-medium">{label}</label><Switch id={id} checked={checked} onCheckedChange={onChange} className="data-[state=checked]:bg-brand-500" /></div>
  );
  return (
    <div className="space-y-6">
      <PageHeader title={t("admin.paymentTaxSecurity")} module="paymentTaxSecurity" />
      <p className="rounded bg-warning/10 p-2 text-sm font-semibold text-warning">{t("settings.simulated")}</p>
      <section className="card-flat space-y-2 p-4">
        <h2 className="font-bold">{t("settings.payments")}</h2>
        <Toggle id="card" label={t("checkout.card")} checked={s.payments.card} onChange={(v) => s.patch({ payments: { ...s.payments, card: v } })} />
        <Toggle id="wallet" label={t("checkout.wallet")} checked={s.payments.wallet} onChange={(v) => s.patch({ payments: { ...s.payments, wallet: v } })} />
        <p className="flex items-center gap-2 text-sm font-semibold text-success"><ShieldCheck className="size-5" />{t("settings.https")}</p>
      </section>
      <section className="card-flat space-y-2 p-4">
        <h2 className="font-bold">{t("settings.security")}</h2>
        <Toggle id="sto" label={t("settings.sessionTimeout")} checked={s.security.sessionTimeout} onChange={(v) => s.patch({ security: { ...s.security, sessionTimeout: v } })} />
        <Toggle id="2fa" label={t("settings.staff2fa")} checked={s.security.staff2fa} onChange={(v) => s.patch({ security: { ...s.security, staff2fa: v } })} />
      </section>
      <section className="card-flat space-y-3 p-4">
        <h2 className="font-bold">{t("settings.shippingTax")}</h2>
        <h3 className="text-sm font-bold text-ink-600">{t("settings.regions")}</h3>
        {s.regions.map((r, i) => (
          <div key={r.id} className="grid grid-cols-2 gap-2 md:grid-cols-[1fr_1fr_10rem_auto] md:items-end">
            <div><label className="label" htmlFor={`ra${i}`}>{t("admin.nameAr")}</label><input id={`ra${i}`} dir="rtl" className="field" value={r.name.ar} onChange={(e) => s.patch({ regions: s.regions.map((x) => (x.id === r.id ? { ...x, name: { ...x.name, ar: e.target.value } } : x)) })} /></div>
            <div><label className="label" htmlFor={`re${i}`}>{t("admin.nameEn")}</label><input id={`re${i}`} dir="ltr" className="field" value={r.name.en} onChange={(e) => s.patch({ regions: s.regions.map((x) => (x.id === r.id ? { ...x, name: { ...x.name, en: e.target.value } } : x)) })} /></div>
            <div><label className="label" htmlFor={`rf${i}`}>{t("settings.fee")}</label><MoneyInput id={`rf${i}`} value={r.fee} onChange={(n) => s.patch({ regions: s.regions.map((x) => (x.id === r.id ? { ...x, fee: n } : x)) })} /></div>
            <button className="btn-ghost text-brand-700" aria-label={t("admin.delete")} disabled={s.regions.length <= 1} onClick={() => s.patch({ regions: s.regions.filter((x) => x.id !== r.id) })}><Trash2 className="size-4" /></button>
          </div>
        ))}
        <button className="btn-secondary" onClick={() => s.patch({ regions: [...s.regions, { id: uid("r"), name: { ar: "[منطقة]", en: "[Region]" }, fee: 0 }] })}><Plus className="size-4" />{t("settings.addRegion")}</button>
        <h3 className="pt-2 text-sm font-bold text-ink-600">{t("settings.options")}</h3>
        {s.shippingOptions.map((o, i) => (
          <div key={o.id} className="grid grid-cols-2 gap-2 md:grid-cols-4 md:items-end">
            <div><label className="label" htmlFor={`oa${i}`}>{t("admin.nameAr")}</label><input id={`oa${i}`} dir="rtl" className="field" value={o.name.ar} onChange={(e) => s.patch({ shippingOptions: s.shippingOptions.map((x) => (x.id === o.id ? { ...x, name: { ...x.name, ar: e.target.value } } : x)) })} /></div>
            <div><label className="label" htmlFor={`oe${i}`}>{t("admin.nameEn")}</label><input id={`oe${i}`} dir="ltr" className="field" value={o.name.en} onChange={(e) => s.patch({ shippingOptions: s.shippingOptions.map((x) => (x.id === o.id ? { ...x, name: { ...x.name, en: e.target.value } } : x)) })} /></div>
            <div><label className="label" htmlFor={`of${i}`}>{t("settings.extraFee")}</label><MoneyInput id={`of${i}`} value={o.extraFee} onChange={(n) => s.patch({ shippingOptions: s.shippingOptions.map((x) => (x.id === o.id ? { ...x, extraFee: n } : x)) })} /></div>
            <div><label className="label" htmlFor={`od${i}`}>{t("settings.eta")}</label><input id={`od${i}`} dir="ltr" className="field" value={o.etaDays} onChange={(e) => s.patch({ shippingOptions: s.shippingOptions.map((x) => (x.id === o.id ? { ...x, etaDays: e.target.value } : x)) })} /></div>
          </div>
        ))}
        <div className="grid max-w-xl gap-3 pt-2 md:grid-cols-2">
          <div><label className="label" htmlFor="tax">{t("settings.taxRate")}</label><input id="tax" type="number" min={0} max={100} step="0.01" className="field" value={s.taxRatePercent} onChange={(e) => s.patch({ taxRatePercent: Number(e.target.value) })} /></div>
          <div><label className="label" htmlFor="nw">{t("settings.newWindow")}</label><input id="nw" type="number" min={1} className="field" value={s.newArrivalWindowDays} onChange={(e) => s.patch({ newArrivalWindowDays: Number(e.target.value) })} /></div>
          <div><label className="label" htmlFor="ls">{t("settings.lowStock")}</label><input id="ls" type="number" min={0} className="field" value={s.lowStockThreshold} onChange={(e) => s.patch({ lowStockThreshold: Number(e.target.value) })} /></div>
          <div><label className="label" htmlFor="rv">{t("settings.rvMax")}</label><input id="rv" type="number" min={1} className="field" value={s.recentlyViewedMax} onChange={(e) => s.patch({ recentlyViewedMax: Number(e.target.value) })} /></div>
        </div>
        <p className="text-xs text-ink-500">{t("admin.sampleNote")}</p>
      </section>
    </div>
  );
}
