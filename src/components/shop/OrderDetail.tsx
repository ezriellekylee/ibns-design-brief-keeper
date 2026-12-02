import { Link } from "@tanstack/react-router";
import { useTranslation } from "react-i18next";
import { useCatalog, useLoyalty, useSettings, useReviews } from "@/store";
import { useCustomer, useLang } from "@/hooks/use-shop";
import { formatDate } from "@/lib/format";
import type { Order } from "@/types";
import { Price } from "./Price";
import { OrderTimeline, StatusBadge } from "./OrderTimeline";

export function OrderDetail({ order }: { order: Order }) {
  const { t } = useTranslation();
  const lang = useLang();
  const products = useCatalog((s) => s.products);
  const perks = useLoyalty((s) => s.perks);
  const { regions, shippingOptions } = useSettings();
  const customer = useCustomer();
  const reviews = useReviews((s) => s.reviews);
  const mine = customer && order.customerId === customer.id;
  const toReview = mine && order.status === "delivered" ? order.lines.filter((l) => !reviews.some((r) => r.productId === l.productId && r.customerId === customer.id)) : [];
  const Row = ({ k, v, neg }: { k: string; v: number; neg?: boolean }) => <div className="flex justify-between text-sm"><dt>{k}</dt><dd className={neg ? "text-brand-700" : ""}>{neg && "− "}<Price amount={v} /></dd></div>;
  return (
    <div className="grid gap-6 lg:grid-cols-[2fr_1fr]">
      <div className="space-y-6">
        {toReview.length > 0 && (
          <div className="rounded border border-brand-200 bg-brand-50 p-4">
            <p className="font-bold text-brand-800">{t("order.reviewPrompt")}</p>
            <div className="mt-2 flex flex-wrap gap-2">{toReview.map((l) => { const p = products.find((x) => x.id === l.productId); return p ? <Link key={l.variantId} to="/product/$slug" params={{ slug: p.slug }} className="btn-secondary min-h-9 text-sm">{p.name[lang]}</Link> : null; })}</div>
          </div>
        )}
        <section className="card-flat p-4">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2"><h2 className="font-display text-xl font-extrabold">{t("order.status")}</h2><StatusBadge status={order.status} /></div>
          {order.trackingNumber && <p className="mb-3 text-sm">{t("order.tracking")}: <bdi dir="ltr" className="font-bold">{order.trackingNumber}</bdi></p>}
          <OrderTimeline order={order} />
        </section>
        <section className="card-flat p-4">
          <h2 className="mb-2 font-display text-xl font-extrabold">{t("order.items")}</h2>
          <ul className="divide-y divide-ink-200">
            {order.lines.map((l) => {
              const p = products.find((x) => x.id === l.productId);
              const v = p?.variants.find((x) => x.id === l.variantId);
              return (
                <li key={l.variantId} className="flex items-center gap-3 py-2">
                  {p && <img src={p.images[0]} alt="" className="size-14 rounded object-cover" />}
                  <div className="min-w-0 flex-1"><p className="truncate text-sm font-semibold">{p?.name[lang] ?? l.productId}</p><p className="text-xs text-ink-500">{[v?.size, v?.color?.name[lang]].filter(Boolean).join(" · ")} × {l.qty}</p></div>
                  <Price amount={l.unitPrice * l.qty} className="text-sm font-bold" />
                </li>
              );
            })}
          </ul>
        </section>
      </div>
      <aside className="space-y-4">
        <dl className="card-flat space-y-2 p-4">
          <Row k={t("cart.subtotal")} v={order.subtotal} />
          {order.promoDiscount > 0 && <Row k={`${t("cart.discount")}${order.promoCode ? ` (${order.promoCode})` : ""}`} v={order.promoDiscount} neg />}
          {order.perkId && <div className="flex justify-between text-sm"><dt>{t("cart.loyaltyCredit")}</dt><dd className="text-brand-700">{perks.find((p) => p.id === order.perkId)?.name[lang]}{order.loyaltyCredit > 0 && <> · − <Price amount={order.loyaltyCredit} /></>}</dd></div>}
          {(order.pointsCredit ?? 0) > 0 && <Row k={t("points.line", { points: order.pointsRedeemed ?? 0 })} v={order.pointsCredit ?? 0} neg />}
          <Row k={t("cart.shipping")} v={order.shippingFee} />
          <Row k={t("cart.tax")} v={order.tax} />
          <div className="flex justify-between border-t border-ink-200 pt-2 text-lg font-bold"><dt>{t("cart.total")}</dt><dd><Price amount={order.total} /></dd></div>
          {(order.pointsEarned ?? 0) > 0 && <div className="flex justify-between text-sm text-success"><dt>{t("points.earned")}</dt><dd>+{order.pointsEarned}</dd></div>}
          {(order.pointsRedeemed ?? 0) > 0 && <div className="flex justify-between text-sm"><dt>{t("points.used")}</dt><dd>−{order.pointsRedeemed}</dd></div>}
        </dl>
        <div className="card-flat space-y-1 p-4 text-sm">
          <p className="font-bold">{t("checkout.address")}</p>
          <p>{order.address.name}</p><p>{order.address.line1}, {order.address.city}</p>
          <p>{regions.find((r) => r.id === order.regionId)?.name[lang]} · {shippingOptions.find((o) => o.id === order.shippingOptionId)?.name[lang]}</p>
          <p><bdi dir="ltr">{order.address.phone}</bdi></p>
          <p className="pt-2 text-ink-500">{formatDate(order.createdAt, lang, true)} · {order.paymentMethod === "card" ? t("checkout.card") : t("checkout.wallet")}</p>
        </div>
      </aside>
    </div>
  );
}
