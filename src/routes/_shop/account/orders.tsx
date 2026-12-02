import { createFileRoute, Link, Outlet, useMatch } from "@tanstack/react-router";
import { useTranslation } from "react-i18next";
import { useOrders } from "@/store";
import { useCustomer, useLang } from "@/hooks/use-shop";
import { StatusBadge } from "@/components/shop/OrderTimeline";
import { Price } from "@/components/shop/Price";
import { Empty } from "@/components/shop/bits";
import { formatDate } from "@/lib/format";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/_shop/account/orders")({ head: () => seo("account.orders"), component: Orders });

function Orders() {
  const { t } = useTranslation();
  const lang = useLang();
  const c = useCustomer();
  const child = useMatch({ from: "/_shop/account/orders/$number", shouldThrow: false });
  const orders = useOrders((s) => s.orders).filter((o) => o.customerId === c?.id);
  return (
    <div>
      <Outlet />
      {!child && (<>
        <h2 className="mb-3 font-display text-2xl font-extrabold">{t("account.orders")}</h2>
        {orders.length ? <ul className="space-y-2">{orders.map((o) => (
          <li key={o.id}><Link to="/account/orders/$number" params={{ number: o.number }} className="card-flat grid grid-cols-2 items-center gap-2 p-3 hover:border-brand-500 md:grid-cols-4"><bdi dir="ltr" className="font-bold">{o.number}</bdi><span className="text-sm text-ink-600">{formatDate(o.createdAt, lang)}</span><StatusBadge status={o.status} /><Price amount={o.total} className="font-bold md:text-end" /></Link></li>
        ))}</ul> : <Empty title={t("account.noOrders")} />}
      </>)}
    </div>
  );
}
