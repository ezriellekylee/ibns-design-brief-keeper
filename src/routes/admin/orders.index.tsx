import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { useOrders } from "@/store";
import { Guard, PageHeader, DataTable, Tabs } from "@/components/admin/ui";
import { StatusBadge } from "@/components/shop/OrderTimeline";
import { Price } from "@/components/shop/Price";
import { formatDate } from "@/lib/format";
import { useLang } from "@/hooks/use-shop";
import type { Order, OrderStatus } from "@/types";

export const Route = createFileRoute("/admin/orders/")({ component: () => <Guard module="ordersShipping"><OrdersAdmin /></Guard> });

const FILTERS: ("all" | OrderStatus)[] = ["all", "placed", "packed", "shipped", "delivered", "cancelled", "refunded"];
function OrdersAdmin() {
  const { t } = useTranslation();
  const lang = useLang();
  const orders = useOrders((s) => s.orders);
  const [f, setF] = useState<"all" | OrderStatus>("all");
  const [q, setQ] = useState("");
  const rows = orders.filter((o) => (f === "all" || o.status === f) && (!q || o.number.toLowerCase().includes(q.toLowerCase()) || o.address.name.toLowerCase().includes(q.toLowerCase())));
  return (
    <div>
      <PageHeader title={t("admin.orders")} module="ordersShipping" />
      <Tabs tabs={FILTERS.map((k) => ({ key: k, label: k === "all" ? t("admin.all") : `${t(`order.${k}`)} (${orders.filter((o) => o.status === k).length})` }))} value={f} onChange={setF} />
      <label className="mb-4 block max-w-sm"><span className="sr-only">{t("admin.searchOrders")}</span><input className="field" placeholder={t("admin.searchOrders")} value={q} onChange={(e) => setQ(e.target.value)} /></label>
      <DataTable<Order> rows={rows} rowKey={(o) => o.id} empty={t("admin.empty")} cols={[
        { key: "n", label: t("order.number"), cell: (o) => <Link to="/admin/orders/$number" params={{ number: o.number }} className="font-bold text-brand-700 underline"><bdi dir="ltr">{o.number}</bdi></Link> },
        { key: "d", label: t("admin.date"), cell: (o) => formatDate(o.createdAt, lang) },
        { key: "c", label: t("admin.customer"), cell: (o) => o.address.name },
        { key: "i", label: t("order.items"), cell: (o) => o.lines.reduce((s, l) => s + l.qty, 0) },
        { key: "t", label: t("cart.total"), cell: (o) => <Price amount={o.total} /> },
        { key: "s", label: t("order.status"), cell: (o) => <StatusBadge status={o.status} /> },
      ]} />
    </div>
  );
}
