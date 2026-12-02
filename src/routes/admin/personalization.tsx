import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { useActivity, useCatalog, useLoyalty } from "@/store";
import { Guard, PageHeader, DataTable } from "@/components/admin/ui";
import { recommend } from "@/lib/selectors";
import { formatDate } from "@/lib/format";
import { useLang } from "@/hooks/use-shop";
import type { ActivityEvent } from "@/types";

export const Route = createFileRoute("/admin/personalization")({ component: () => <Guard module="personalization"><Personalization /></Guard> });

function Personalization() {
  const { t } = useTranslation();
  const lang = useLang();
  const events = useActivity((s) => s.events);
  const guestRv = useActivity((s) => s.guestRv);
  const products = useCatalog((s) => s.products);
  const customers = useLoyalty((s) => s.customers);
  const [who, setWho] = useState<string>("guest");
  const recs = useMemo(() => {
    const c = customers.find((x) => x.id === who);
    const viewed = c ? c.recentlyViewed : guestRv;
    return recommend(products, { viewedIds: viewed, cartIds: [], limit: 8 });
  }, [who, customers, guestRv, products]);
  return (
    <div className="space-y-6">
      <PageHeader title={t("admin.personalization")} module="personalization" />
      <section>
        <h2 className="mb-3 font-bold">{t("perso.eventLog")}</h2>
        <DataTable<ActivityEvent> rows={events.slice(0, 100)} rowKey={(e) => e.id} empty={t("perso.noEvents")} cols={[
          { key: "t", label: t("admin.date"), cell: (e) => formatDate(e.at, lang, true) },
          { key: "u", label: t("admin.customer"), cell: (e) => customers.find((c) => c.id === e.customerId)?.name ?? t("roles.guest") },
          { key: "p", label: t("admin.product"), cell: (e) => products.find((p) => p.id === e.productId)?.name[lang] ?? e.productId },
          { key: "k", label: t("perso.event"), cell: (e) => t(`perso.${e.kind}`) },
        ]} />
      </section>
      <section className="card-flat p-4">
        <h2 className="mb-3 font-bold">{t("perso.preview")}</h2>
        <label className="mb-4 flex max-w-sm flex-col gap-1"><span className="label">{t("admin.customer")}</span>
          <select className="field" value={who} onChange={(e) => setWho(e.target.value)}><option value="guest">{t("roles.guest")}</option>{customers.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}</select></label>
        <ul className="grid grid-cols-2 gap-3 md:grid-cols-4">{recs.map((p) => <li key={p.id} className="flex items-center gap-2 rounded border border-ink-200 p-2"><img src={p.images[0]} alt="" className="size-12 rounded object-cover" /><span className="text-sm font-semibold">{p.name[lang]}</span></li>)}</ul>
      </section>
    </div>
  );
}
