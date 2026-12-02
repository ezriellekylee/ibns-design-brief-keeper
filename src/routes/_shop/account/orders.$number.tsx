import { createFileRoute, Link } from "@tanstack/react-router";
import { useTranslation } from "react-i18next";
import { ChevronLeft } from "lucide-react";
import { useOrders } from "@/store";
import { useCustomer } from "@/hooks/use-shop";
import { OrderDetail } from "@/components/shop/OrderDetail";
import { Empty } from "@/components/shop/bits";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/_shop/account/orders/$number")({ head: () => seo("order.number"), component: OrderView });

function OrderView() {
  const { number } = Route.useParams();
  const { t } = useTranslation();
  const c = useCustomer();
  const order = useOrders((s) => s.orders.find((o) => o.number === number && o.customerId === c?.id));
  return (
    <div>
      <Link to="/account/orders" className="mb-3 inline-flex min-h-11 items-center gap-1 font-semibold text-brand-700"><ChevronLeft className="size-4 ltr:rotate-0 rtl:rotate-180" />{t("account.orders")}</Link>
      {order ? <><h2 className="mb-4 font-display text-2xl font-extrabold"><bdi dir="ltr">{order.number}</bdi></h2><OrderDetail order={order} /></> : <Empty title={t("order.notFound")} />}
    </div>
  );
}
