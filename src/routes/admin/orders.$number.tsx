import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import * as D from "@radix-ui/react-dialog";
import { ChevronLeft, Printer, X } from "lucide-react";
import { useLoyalty, useOrders, useSettings } from "@/store";
import { can } from "@/auth/rbac";
import { Guard, PageHeader, useStaffRole } from "@/components/admin/ui";
import { OrderDetail } from "@/components/shop/OrderDetail";
import { assignTracking, setOrderStatus } from "@/lib/shop-actions";
import { useLang } from "@/hooks/use-shop";
import type { Order, OrderStatus } from "@/types";

export const Route = createFileRoute("/admin/orders/$number")({ component: () => <Guard module="ordersShipping"><AdminOrder /></Guard> });

const NEXT: Partial<Record<OrderStatus, OrderStatus>> = { placed: "packed", packed: "shipped", shipped: "delivered" };

function Label({ o }: { o: Order }) {
  const { t } = useTranslation();
  const lang = useLang();
  const regions = useSettings((s) => s.regions);
  const bars = (o.trackingNumber ?? "").split("").map((ch, i) => <span key={i} className="inline-block h-14 bg-ink-900" style={{ width: (ch.charCodeAt(0) % 4) + 1, marginInlineEnd: ((ch.charCodeAt(0) * 7) % 3) + 1 }} />);
  return (
    <div id="ship-label" className="space-y-2 border-2 border-ink-900 p-4 text-ink-900">
      <p className="text-xs font-bold uppercase">IBN.S · {t("admin.shippingLabel")}</p>
      <p className="text-lg font-bold"><bdi dir="ltr">{o.number}</bdi></p>
      <p>{o.address.name}<br />{o.address.line1}, {o.address.city}<br />{regions.find((r) => r.id === o.regionId)?.name[lang]} · <bdi dir="ltr">{o.address.phone}</bdi></p>
      <p>{t("admin.itemsCount")}: {o.lines.reduce((s, l) => s + l.qty, 0)}</p>
      <div dir="ltr" className="flex items-end overflow-hidden">{bars}</div>
      <p dir="ltr" className="font-mono text-sm tracking-widest">{o.trackingNumber}</p>
    </div>
  );
}

function Shopper({ o }: { o: Order }) {
  const { t } = useTranslation();
  const c = useLoyalty((s) => s.customers.find((x) => x.id === o.customerId));
  const count = useOrders((s) => (o.customerId ? s.orders.filter((x) => x.customerId === o.customerId).length : 1));
  return (
    <section className="card-flat mb-4 grid gap-3 p-4 text-sm md:grid-cols-4" aria-label={t("admin.customer")}>
      <div className="min-w-0"><p className="text-xs font-bold text-ink-500">{t("admin.customer")}</p><p className="truncate font-semibold">{c?.name ?? o.address.name}</p><p className="text-ink-600">{t(`roles.${c?.role ?? "guest"}`)}</p></div>
      <div className="min-w-0"><p className="text-xs font-bold text-ink-500">{t("checkout.email")}</p><p className="truncate"><bdi dir="ltr">{c?.email ?? "—"}</bdi></p></div>
      <div className="min-w-0"><p className="text-xs font-bold text-ink-500">{t("checkout.phone")}</p><p><bdi dir="ltr">{o.address.phone}</bdi></p></div>
      <div className="min-w-0"><p className="text-xs font-bold text-ink-500">{t("admin.ordersByShopper")}</p><p>{count}</p></div>
    </section>
  );
}

function AdminOrder() {
  const { number } = Route.useParams();
  const { t } = useTranslation();
  const role = useStaffRole();
  const o = useOrders((s) => s.orders.find((x) => x.number === number));
  const [label, setLabel] = useState(false);
  if (!o) return <p>{t("order.notFound")}</p>;
  const next = NEXT[o.status];
  const by = t(`roles.${role}`);
  return (
    <div>
      <Link to="/admin/orders" className="mb-2 inline-flex min-h-11 items-center gap-1 font-semibold text-brand-700"><ChevronLeft className="size-4 rtl:rotate-180" />{t("admin.orders")}</Link>
      <PageHeader title={o.number} module="ordersShipping" actions={
        <div className="flex flex-wrap gap-2">
          {next && can(role, "ordersShipping", "updateStatus") && <button className="btn-primary" onClick={() => setOrderStatus(o.id, next, by)}>{t("admin.markAs", { status: t(`order.${next}`) })}</button>}
          {can(role, "ordersShipping", "generateLabel") && !["cancelled", "refunded"].includes(o.status) && <button className="btn-secondary" onClick={() => { assignTracking(o.id); setLabel(true); }}><Printer className="size-4" />{t("admin.generateLabel")}</button>}
          {can(role, "ordersShipping", "cancel") && ["placed", "packed"].includes(o.status) && <button className="btn-secondary" onClick={() => setOrderStatus(o.id, "cancelled", by)}>{t("admin.cancelOrder")}</button>}
          {can(role, "ordersShipping", "refund") && ["shipped", "delivered"].includes(o.status) && <button className="btn-secondary" onClick={() => setOrderStatus(o.id, "refunded", by)}>{t("admin.refundOrder")}</button>}
        </div>
      } />
      <Shopper o={o} />
      <OrderDetail order={o} />
      <D.Root open={label} onOpenChange={setLabel}>
        <D.Portal>
          <D.Overlay className="fixed inset-0 z-50 bg-ink-900/50" />
          <D.Content aria-describedby={undefined} className="fixed inset-x-4 top-[10vh] z-50 mx-auto max-w-md rounded-lg bg-white p-4">
            <div className="mb-3 flex items-center justify-between"><D.Title className="font-display text-xl font-extrabold">{t("admin.shippingLabel")}</D.Title><D.Close className="btn-ghost" aria-label={t("common.close")}><X className="size-5" /></D.Close></div>
            <Label o={o} />
            <button className="btn-primary mt-3 w-full" onClick={() => window.print()}><Printer className="size-4" />{t("admin.print")}</button>
          </D.Content>
        </D.Portal>
      </D.Root>
    </div>
  );
}
