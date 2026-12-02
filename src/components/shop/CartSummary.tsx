import { PointsBalance } from "@/components/shop/PointsBalance";
import { useState, useId } from "react";
import { useTranslation } from "react-i18next";
import { useCart } from "@/store";
import { useCartView } from "@/hooks/use-shop";
import { Price } from "./Price";

export function PromoField() {
  const { t } = useTranslation();
  const { promoCode, setPromo } = useCart();
  const { promo, promoError } = useCartView();
  const [code, setCode] = useState(promoCode ?? "");
  const promoId = useId();
  return (
    <div>
      <label htmlFor={promoId} className="label">{t("cart.promoCode")}</label>
      <div className="flex gap-2">
        <input id={promoId} value={code} onChange={(e) => setCode(e.target.value)} className="field uppercase" dir="ltr" autoComplete="off" />
        <button type="button" className="btn-secondary" onClick={() => setPromo(code.trim() || null)}>{t("cart.apply")}</button>
      </div>
      <p aria-live="polite" className="mt-1 text-sm">
        {promo && <span className="text-success">{t("cart.promoOk", { code: promo.code })}</span>}
        {promoError && <span className="text-brand-700">{t(`cart.promoErr.${promoError}`)}</span>}
      </p>
    </div>
  );
}

export function Totals({ regionId, optionId, hidden, showPoints }: { regionId?: string; optionId?: string; hidden?: { count: number; subtotal: number }; showPoints?: boolean }) {
  const { t } = useTranslation();
  const { totals, promo, perk } = useCartView(regionId, optionId);
  const Row = ({ k, v, neg, strong }: { k: string; v: number; neg?: boolean; strong?: boolean }) => (
    <div className={`flex justify-between gap-2 ${strong ? "border-t border-ink-200 pt-2 text-lg font-bold" : "text-sm"}`}>
      <dt>{k}</dt><dd className={neg ? "text-brand-700" : ""}>{neg && "− "}<Price amount={v} /></dd>
    </div>
  );
  return (
    <dl className="space-y-2" aria-live="polite">
      {hidden && hidden.count > 0 && (
        <div className="rounded-lg border border-ink-200 bg-ink-50 p-3">
          <p className="text-sm font-semibold text-ink-900">{t("cart.fullSubtotal")}</p>
          <Price amount={totals.subtotal} className="price-now" />
          <p className="mt-1 text-sm text-ink-600">{t("cart.totalsIncludeHidden", { count: hidden.count })}</p>
          <p className="flex justify-between gap-2 text-sm text-ink-600"><span>{t("cart.hiddenValue")}</span><Price amount={hidden.subtotal} /></p>
        </div>
      )}
      <Row k={hidden && hidden.count > 0 ? t("cart.subtotalAll") : t("cart.subtotal")} v={totals.subtotal} />
      {showPoints && <PointsBalance />}
      {promo && <Row k={`${t("cart.discount")} (${promo.code})`} v={totals.promoDiscount} neg />}
      {perk && (totals.loyaltyCredit > 0 ? <Row k={t("cart.loyaltyCredit")} v={totals.loyaltyCredit} neg /> : <div className="flex justify-between text-sm"><dt>{t("cart.loyaltyCredit")}</dt><dd className="text-brand-700">{perk.name.en === "Free shipping" ? t("loyalty.freeShipping") : ""}</dd></div>)}
      {totals.pointsCredit > 0 && <Row k={t("points.line", { points: totals.pointsUsed })} v={totals.pointsCredit} neg />}
      <Row k={t("cart.shipping")} v={totals.shippingFee} />
      <Row k={t("cart.tax")} v={totals.tax} />
      <Row k={t("cart.total")} v={totals.total} strong />
    </dl>
  );
}
