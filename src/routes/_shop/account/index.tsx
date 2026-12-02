import { createFileRoute, Link } from "@tanstack/react-router";
import { useTranslation } from "react-i18next";
import { useOrders, useReviews } from "@/store";
import { useCustomer, useLang } from "@/hooks/use-shop";
import { PointsBalance } from "@/components/shop/PointsBalance";
import { LoyaltyWidget } from "@/components/shop/LoyaltyWidget";
import { StatusBadge } from "@/components/shop/OrderTimeline";
import { Price } from "@/components/shop/Price";
import { seo } from "@/lib/seo";
import { formatDate } from "@/lib/format";

export const Route = createFileRoute("/_shop/account/")({ head: () => seo("account.overview"), component: Overview });

function Overview() {
  const { t } = useTranslation();
  const lang = useLang();
  const c = useCustomer();
  const orders = useOrders((s) => s.orders).filter((o) => o.customerId === c?.id);
  const reviews = useReviews((s) => s.reviews);
  const pending = orders.filter((o) => o.status === "delivered" && o.lines.some((l) => !reviews.some((r) => r.productId === l.productId && r.customerId === c?.id)));
  return (
    <div className="space-y-6">
      {pending.length > 0 && <div className="rounded border border-brand-200 bg-brand-50 p-4"><p className="font-bold text-brand-800">{t("order.reviewPrompt")}</p><Link to="/account/reviews" className="mt-2 inline-flex font-semibold text-brand-700 underline">{t("account.reviews")}</Link></div>}
      <PointsBalance variant="card" />
      <LoyaltyWidget />
      <section>
        <h2 className="mb-3 font-display text-xl font-extrabold">{t("account.recentOrders")}</h2>
        <ul className="space-y-2">{orders.slice(0, 3).map((o) => (
          <li key={o.id}><Link to="/account/orders/$number" params={{ number: o.number }} className="card-flat flex flex-wrap items-center justify-between gap-2 p-3 hover:border-brand-500"><bdi dir="ltr" className="font-bold">{o.number}</bdi><span className="text-sm text-ink-600">{formatDate(o.createdAt, lang)}</span><StatusBadge status={o.status} /><Price amount={o.total} className="font-bold" /></Link></li>
        ))}</ul>
      </section>
    </div>
  );
}
