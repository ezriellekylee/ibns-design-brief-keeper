import { createFileRoute, Link } from "@tanstack/react-router";
import { useTranslation } from "react-i18next";
import { CheckCircle2 } from "lucide-react";
import { useOrders } from "@/store";
import { OrderDetail } from "@/components/shop/OrderDetail";
import { Empty } from "@/components/shop/bits";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/_shop/order/$number")({ head: () => seo("order.confirmTitle"), component: OrderPage });

function OrderPage() {
  const { number } = Route.useParams();
  const { t } = useTranslation();
  const order = useOrders((s) => s.orders.find((o) => o.number === number));
  if (!order) return <div className="container-x py-12"><Empty title={t("order.notFound")} action={<Link to="/" className="btn-primary">{t("errors.goHome")}</Link>} /></div>;
  return (
    <div className="container-x py-6 md:py-8">
      <div className="mb-6 flex items-center gap-3"><CheckCircle2 className="size-10 text-success" /><div><h1 className="h1">{t("order.confirmTitle")}</h1><p className="text-ink-600">{t("order.number")}: <bdi dir="ltr" className="font-bold">{order.number}</bdi></p></div></div>
      <OrderDetail order={order} />
    </div>
  );
}
