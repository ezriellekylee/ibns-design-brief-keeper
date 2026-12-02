import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { toast } from "sonner";
import { useLoyalty, useSettings } from "@/store";
import { useCustomer, useLang } from "@/hooks/use-shop";
import type { Address } from "@/types";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/_shop/account/addresses")({ head: () => seo("account.addresses"), component: Addresses });

function Addresses() {
  const { t } = useTranslation();
  const lang = useLang();
  const c = useCustomer();
  const update = useLoyalty((s) => s.updateCustomer);
  const regions = useSettings((s) => s.regions);
  const blank: Address = { name: "", phone: "", line1: "", city: "", regionId: regions[0]?.id ?? "" };
  const [f, setF] = useState<Address>(blank);
  if (!c) return null;
  return (
    <div className="space-y-6">
      <h2 className="font-display text-2xl font-extrabold">{t("account.addresses")}</h2>
      <ul className="grid gap-3 md:grid-cols-2">{c.addresses.map((a, i) => (
        <li key={i} className="card-flat space-y-1 p-4 text-sm"><p className="font-bold">{a.name}</p><p>{a.line1}, {a.city}</p><p>{regions.find((r) => r.id === a.regionId)?.name[lang]}</p><p><bdi dir="ltr">{a.phone}</bdi></p>
          <button type="button" className="text-brand-700 underline" onClick={() => update(c.id, { addresses: c.addresses.filter((_, j) => j !== i) })}>{t("cart.remove")}</button></li>
      ))}</ul>
      <form className="card-flat grid gap-3 p-4 md:grid-cols-2" onSubmit={(e) => { e.preventDefault(); update(c.id, { addresses: [...c.addresses, f] }); setF(blank); toast.success(t("account.saved")); }}>
        <h3 className="font-bold md:col-span-2">{t("account.addAddress")}</h3>
        <div><label className="label" htmlFor="an">{t("checkout.name")}</label><input id="an" required className="field" value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} /></div>
        <div><label className="label" htmlFor="ap">{t("checkout.phone")}</label><input id="ap" required type="tel" dir="ltr" className="field" value={f.phone} onChange={(e) => setF({ ...f, phone: e.target.value })} /></div>
        <div className="md:col-span-2"><label className="label" htmlFor="al">{t("checkout.line1")}</label><input id="al" required className="field" value={f.line1} onChange={(e) => setF({ ...f, line1: e.target.value })} /></div>
        <div><label className="label" htmlFor="ac">{t("checkout.city")}</label><input id="ac" required className="field" value={f.city} onChange={(e) => setF({ ...f, city: e.target.value })} /></div>
        <div><label className="label" htmlFor="ar">{t("checkout.region")}</label><select id="ar" className="field" value={f.regionId} onChange={(e) => setF({ ...f, regionId: e.target.value })}>{regions.map((r) => <option key={r.id} value={r.id}>{r.name[lang]}</option>)}</select></div>
        <button className="btn-primary md:col-span-2">{t("common.save")}</button>
      </form>
    </div>
  );
}
