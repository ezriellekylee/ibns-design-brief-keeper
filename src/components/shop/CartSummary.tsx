import { useState } from "react";
import { useTranslation } from "react-i18next";
import { useCart } from "@/store";
import { useCartView } from "@/hooks/use-shop";
import { Price } from "./Price";

export function PromoField() {
  const { t } = useTranslation();
  const { promoCode, setPromo } = useCart();
  const { promo, promoError } = useCartView();
  const [code, setCode] = useState(promoCode ?? "");
  return (
    <div>
      <label htmlFor="promo" className="label">{t("cart.promoCode")}</label>
      <div className="flex gap-2">
        <input id="promo" value={code} onChange={(e) => setCode(e.target.value)} className="field uppercase" dir="ltr" autoComplete="off" />
        <button type="button" className="btn-secondary" onClick={() => setPromo(code.trim() || null)}>{t("cart.apply")}</button>
      </div>
      <p aria-live="polite" className="mt-1 text-sm">
        {promo && <span className="text-success">{t("cart.promoOk", { code: promo.code })}</span>}
        {promoError && <span className="text-brand-700">{t(`cart.promoErr.${promoError}`)}</span>}
      </p>
    </div>
  );
}

export function Totals({ regionId, optionId }: { regionId?: string; optionId?: string }) {
  const { t } = useTranslation();
  const { totals, promo, perk } = useCartView(regionId, optionId);
  const Row = ({ k, v, neg, strong }: { k: string; v: number; neg?: boolean; strong?: boolean }) => (
    <div className={`flex justify-between gap-2 ${strong ? "border-t border-ink-200 pt-2 text-lg font-bold" : "text-sm"}`}>
      <dt>{k}</dt><dd className={neg ? "text-brand-700" : ""}>{neg && "− "}<Price amount={v} /></dd>
    </div>
  );
  return (
    <dl className="space-y-2" aria-live="polite">
      <Row k={t("cart.subtotal")} v={totals.subtotal} />
      {promo && <Row k={`${t("cart.discount")} (${promo.code})`} v={totals.promoDiscount} neg />}
      {perk && (totals.loyaltyCredit > 0 ? <Row k={t("cart.loyaltyCredit")} v={totals.loyaltyCredit} neg /> : <div className="flex justify-between text-sm"><dt>{t("cart.loyaltyCredit")}</dt><dd className="text-brand-700">{perk.name.en === "Free shipping" ? t("loyalty.freeShipping") : ""}</dd></div>)}
      <Row k={t("cart.shipping")} v={totals.shippingFee} />
      <Row k={t("cart.tax")} v={totals.tax} />
      <Row k={t("cart.total")} v={totals.total} strong />
    </dl>
  );
}
