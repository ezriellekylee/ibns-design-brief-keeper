import { createFileRoute, Link } from "@tanstack/react-router";
import { useTranslation } from "react-i18next";
import { useCatalog, useOrders, useReviews } from "@/store";
import { useCustomer, useLang } from "@/hooks/use-shop";
import { Stars, Empty } from "@/components/shop/bits";
import { WriteReview } from "@/components/shop/WriteReview";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/_shop/account/reviews")({ head: () => seo("account.reviews"), component: MyReviews });

function MyReviews() {
  const { t } = useTranslation();
  const lang = useLang();
  const c = useCustomer();
  const products = useCatalog((s) => s.products);
  const orders = useOrders((s) => s.orders);
  const reviews = useReviews((s) => s.reviews).filter((r) => r.customerId === c?.id);
  const deliveredIds = [...new Set(orders.filter((o) => o.customerId === c?.id && o.status === "delivered").flatMap((o) => o.lines.map((l) => l.productId)))];
  const toReview = deliveredIds.filter((id) => !reviews.some((r) => r.productId === id)).map((id) => products.find((p) => p.id === id)).filter((p): p is NonNullable<typeof p> => !!p);
  return (
    <div className="space-y-6">
      <h2 className="font-display text-2xl font-extrabold">{t("account.reviews")}</h2>
      {toReview.length > 0 && <section className="space-y-3"><h3 className="font-bold text-brand-800">{t("order.reviewPrompt")}</h3>{toReview.map((p) => (
        <div key={p.id} className="card-flat p-4"><Link to="/product/$slug" params={{ slug: p.slug }} className="mb-2 flex items-center gap-3 font-semibold"><img src={p.images[0]} alt="" className="size-12 rounded object-cover" />{p.name[lang]}</Link><WriteReview p={p} /></div>
      ))}</section>}
      {reviews.length ? <ul className="space-y-2">{reviews.map((r) => (
        <li key={r.id} className="card-flat space-y-1 p-4"><div className="flex flex-wrap items-center justify-between gap-2"><span className="font-semibold">{products.find((p) => p.id === r.productId)?.name[lang]}</span><span className="chip">{t(`reviews.status.${r.status === "spam" ? "pending" : r.status}`)}</span></div><Stars value={r.rating} /><p className="text-sm">{r.body}</p></li>
      ))}</ul> : toReview.length === 0 && <Empty title={t("reviews.none")} />}
    </div>
  );
}
