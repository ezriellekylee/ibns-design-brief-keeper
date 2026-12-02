import { createFileRoute } from "@tanstack/react-router";
import { useTranslation } from "react-i18next";
import { useLoyalty } from "@/store";
import { useCustomer, useLang } from "@/hooks/use-shop";
import { LoyaltyWidget } from "@/components/shop/LoyaltyWidget";
import { formatDate, formatNumber } from "@/lib/format";
import { seo } from "@/lib/seo";
import { ledgerNote } from "@/lib/ledger-note";

export const Route = createFileRoute("/_shop/account/loyalty")({ head: () => seo("account.loyalty"), component: MyLoyalty });

function MyLoyalty() {
  const { t } = useTranslation();
  const lang = useLang();
  const c = useCustomer();
  const perks = useLoyalty((s) => s.perks);
  const ledger = useLoyalty((s) => s.ledger).filter((l) => l.customerId === c?.id);
  return (
    <div className="space-y-6">
      <h2 className="font-display text-2xl font-extrabold">{t("account.loyalty")}</h2>
      <LoyaltyWidget />
      {c?.role === "loyalty" && ledger.length > 0 && (
        <section><h3 className="mb-2 font-bold">{t("loyalty.history")}</h3>
          <ul className="divide-y divide-ink-200 rounded border border-ink-200">{ledger.map((l) => (
            <li key={l.id} className="flex items-center justify-between gap-2 p-3 text-sm"><span>{t(`loyalty.kind.${l.kind}`)}{ledgerNote(l, t, lang, perks) ? <> · <bdi>{ledgerNote(l, t, lang, perks)}</bdi></> : null}<br /><span className="text-xs text-ink-500">{formatDate(l.at, lang)}</span></span><span className={`font-bold ${l.points < 0 ? "text-brand-700" : "text-success"}`} dir="ltr">{l.points > 0 ? "+" : ""}{formatNumber(l.points, lang)}</span></li>
          ))}</ul>
        </section>
      )}
    </div>
  );
}
