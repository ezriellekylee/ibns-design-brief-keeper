import { Link } from "@tanstack/react-router";
import { useTranslation } from "react-i18next";
import { Award } from "lucide-react";
import { useLoyalty, useSettings } from "@/store";
import { useCustomer, useLang } from "@/hooks/use-shop";
import { Price } from "@/components/shop/Price";
import { pointsCreditValue, pointsEarned, tierFor } from "@/lib/selectors";
import { formatNumber } from "@/lib/format";

/** Member points balance + OMR value. `earnOn` adds "earn N points" for a product amount. */
export function PointsBalance({ variant = "inline", earnOn }: { variant?: "inline" | "card"; earnOn?: number }) {
  const { t } = useTranslation();
  const lang = useLang();
  const c = useCustomer();
  const { pointsPerOmr, pointsPerCurrencyUnit } = useSettings();
  const tiers = useLoyalty((s) => s.tiers);
  const member = c?.role === "loyalty";
  const earn = earnOn != null ? pointsEarned(earnOn, pointsPerCurrencyUnit) : 0;
  const balance = member ? (
    <p className="text-sm text-ink-700" data-testid="points-balance">
      {t("points.yourPoints")}: <strong className="text-ink-900">{formatNumber(c.points, lang)}</strong> · {t("points.worth")} <Price amount={pointsCreditValue(c.points, pointsPerOmr)} className="font-semibold" />
    </p>
  ) : null;

  if (variant === "card") {
    if (!member) return null;
    const tier = tierFor(c.points, tiers);
    return (
      <section className="card-flat grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 border-brand-200 bg-brand-50 p-4" aria-label={t("points.yourPoints")}>
        <div className="min-w-0">
          <p className="text-sm font-semibold text-ink-700">{t("points.yourPoints")}</p>
          <p className="font-display text-3xl font-extrabold text-ink-900">{formatNumber(c.points, lang)}</p>
          <p className="text-sm text-ink-700">{t("points.worth")} <Price amount={pointsCreditValue(c.points, pointsPerOmr)} className="font-semibold" />{tier && <> · {t("loyalty.tier")}: {tier.name[lang]}</>}</p>
        </div>
        <Link to="/account/loyalty" hash="history" className="btn-secondary shrink-0">{t("points.history")}</Link>
      </section>
    );
  }

  return (
    <div className="space-y-1">
      {balance}
      {earnOn != null && earn > 0 && (
        <p className="flex flex-wrap items-center gap-x-1.5 gap-y-1 text-sm text-brand-800">
          <Award className="size-4 shrink-0" aria-hidden />
          <span>{t("points.earnOnItem", { points: formatNumber(earn, lang) })}</span>
          {!member && <Link to={c ? "/account/loyalty" : "/account/sign-in"} className="basis-full ps-5.5 font-semibold underline">{t("points.joinToEarn")}</Link>}
        </p>
      )}
    </div>
  );
}
