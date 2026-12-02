import { useId, useState } from "react";
import { useTranslation } from "react-i18next";
import { toast } from "sonner";
import { useOrders, useReviews } from "@/store";
import { useCustomer } from "@/hooks/use-shop";
import { isSpam, isVerifiedBuyer } from "@/lib/selectors";
import { submitReview } from "@/lib/shop-actions";
import type { Product } from "@/types";

export function WriteReview({ p }: { p: Product }) {
  const { t } = useTranslation();
  const c = useCustomer();
  const orders = useOrders((s) => s.orders);
  const reviewed = useReviews((s) => s.reviews.some((r) => r.productId === p.id && r.customerId === c?.id));
  const [open, setOpen] = useState(false);
  const [rating, setRating] = useState<1 | 2 | 3 | 4 | 5>(5);
  const [body, setBody] = useState("");
  const [photo, setPhoto] = useState("");
  const uid = useId();
  if (!c || !isVerifiedBuyer(orders, c.id, p.id)) return null;
  if (reviewed) return <p className="mb-4 rounded bg-ink-50 p-3 text-sm">{t("reviews.thanks")}</p>;
  if (!open) return <button className="btn-secondary mb-4" onClick={() => setOpen(true)}>{t("reviews.write")}</button>;
  return (
    <form className="card-flat mb-4 space-y-3 p-4" onSubmit={(e) => { e.preventDefault(); if (body.trim().length < 5) return; submitReview(p.id, rating, body.trim(), photo ? [photo] : [], isSpam(body)); toast.success(t("reviews.submitted")); setOpen(false); }}>
      <fieldset><legend className="label">{t("reviews.rating")}</legend><div className="flex gap-1" dir="ltr">{([1, 2, 3, 4, 5] as const).map((n) => <button key={n} type="button" onClick={() => setRating(n)} aria-pressed={rating === n} className={`size-11 rounded border font-bold ${rating >= n ? "border-brand-500 bg-brand-50 text-brand-700" : "border-ink-300"}`}>{n}★</button>)}</div></fieldset>
      <div><label htmlFor={`${uid}-body`} className="label">{t("reviews.body")}</label><textarea id={`${uid}-body`} required minLength={5} value={body} onChange={(e) => setBody(e.target.value)} className="field min-h-24" /></div>
      <div><label htmlFor={`${uid}-photo`} className="label">{t("reviews.photoUrl")}</label><input id={`${uid}-photo`} type="url" dir="ltr" value={photo} onChange={(e) => setPhoto(e.target.value)} className="field" /></div>
      <button className="btn-primary">{t("reviews.submit")}</button>
    </form>
  );
}

