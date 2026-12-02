import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { useCatalog, useOrders, useReviews } from "@/store";
import { can } from "@/auth/rbac";
import { Guard, PageHeader, DataTable, Tabs, useStaffRole } from "@/components/admin/ui";
import { Stars } from "@/components/shop/bits";
import { isVerifiedBuyer } from "@/lib/selectors";
import { formatDate } from "@/lib/format";
import { useLang } from "@/hooks/use-shop";
import type { Order, Review, ReviewStatus } from "@/types";

export const Route = createFileRoute("/admin/reviews")({ component: () => <Guard module="reviewsModeration"><ReviewsAdmin /></Guard> });

function ReviewsAdmin() {
  const { t } = useTranslation();
  const lang = useLang();
  const role = useStaffRole();
  const { reviews, update } = useReviews();
  const products = useCatalog((s) => s.products);
  const orders = useOrders((s) => s.orders);
  const [tab, setTab] = useState<ReviewStatus | "requests">("pending");
  const rows = reviews.filter((r) => r.status === tab);
  const verified = (r: Review) => isVerifiedBuyer(orders, r.customerId, r.productId) || r.verifiedBuyer;
  const tabs: { key: ReviewStatus | "requests"; label: string }[] = [
    ...(["pending", "approved", "hidden", "spam"] as const).map((k) => ({ key: k, label: `${t(`reviews.status.${k}`)} (${reviews.filter((r) => r.status === k).length})` })),
    { key: "requests", label: t("reviews.requests") },
  ];
  return (
    <div>
      <PageHeader title={t("admin.reviews")} module="reviewsModeration" />
      <Tabs tabs={tabs} value={tab} onChange={setTab} />
      {tab === "requests" ? (
        <DataTable<Order> rows={orders.filter((o) => o.reviewPromptSent)} rowKey={(o) => o.id} empty={t("admin.empty")} cols={[
          { key: "o", label: t("order.number"), cell: (o) => <bdi dir="ltr">{o.number}</bdi> },
          { key: "c", label: t("admin.customer"), cell: (o) => o.address.name },
          { key: "p", label: t("search.products"), cell: (o) => o.lines.map((l) => products.find((p) => p.id === l.productId)?.name[lang]).join(", ") },
          { key: "d", label: t("admin.date"), cell: (o) => formatDate(o.timeline.find((x) => x.status === "delivered")?.at ?? o.createdAt, lang) },
          { key: "s", label: t("order.status"), cell: () => <span className="text-xs font-bold text-success">{t("reviews.requestSent")}</span> },
        ]} />
      ) : (
        <DataTable<Review> rows={rows} rowKey={(r) => r.id} empty={t("admin.empty")} cols={[
          { key: "r", label: t("reviews.rating"), cell: (r) => <Stars value={r.rating} /> },
          { key: "b", label: t("reviews.body"), cell: (r) => <div className="max-w-xs"><p lang={r.lang} className="text-sm">{r.body}</p>{r.photos.length > 0 && <div className="mt-1 flex gap-1">{r.photos.map((ph) => <img key={ph} src={ph} alt="" className="size-10 rounded object-cover" />)}</div>}</div> },
          { key: "c", label: t("admin.customer"), cell: (r) => r.customerName },
          { key: "p", label: t("admin.product"), cell: (r) => products.find((p) => p.id === r.productId)?.name[lang] },
          { key: "v", label: t("badge.verified"), cell: (r) => (verified(r) ? <span className="badge-verified">✓</span> : "—") },
          { key: "s", label: t("reviews.spamFlag"), cell: (r) => (r.spamFlag ? <span className="text-xs font-bold text-brand-700">{t("reviews.flagged")}</span> : "—") },
          { key: "a", label: t("admin.actions"), cell: (r) => (
            <div className="flex flex-wrap gap-1">
              {can(role, "reviewsModeration", "approve") && r.status !== "approved" && <button className="btn-secondary min-h-9 px-2 text-xs" onClick={() => update(r.id, { status: "approved", spamFlag: false })}>{t("reviews.approve")}</button>}
              {can(role, "reviewsModeration", "hide") && r.status !== "hidden" && <button className="btn-secondary min-h-9 px-2 text-xs" onClick={() => update(r.id, { status: "hidden", featured: false })}>{t("reviews.hide")}</button>}
              {can(role, "reviewsModeration", "feature") && r.status === "approved" && <button className={`min-h-9 px-2 text-xs ${r.featured ? "btn-primary" : "btn-secondary"}`} onClick={() => update(r.id, { featured: !r.featured })}>{r.featured ? t("reviews.unfeature") : t("reviews.feature")}</button>}
            </div>
          ) },
        ]} />
      )}
    </div>
  );
}
