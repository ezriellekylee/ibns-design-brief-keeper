import { Link } from "@tanstack/react-router";
import { useTranslation } from "react-i18next";
import { toast } from "sonner";
import { useCart, useLoyalty } from "@/store";
import { useCustomer, useLang } from "@/hooks/use-shop";
import { canRedeem, nextTier, tierFor } from "@/lib/selectors";
import { formatNumber } from "@/lib/format";
import { Progress } from "@/components/ui/progress";

/** Section #8 / cart / checkout loyalty box, following CUSTOMER_RBAC.loyaltyPoints. */
export function LoyaltyWidget({ compact = false, redirect }: { compact?: boolean; redirect?: string }) {
  const { t } = useTranslation();
  const lang = useLang();
  const c = useCustomer();
  const { tiers, perks } = useLoyalty();
  const perkId = useCart((s) => s.perkId);
  const setPerk = useCart((s) => s.setPerk);
  if (!c) {
    return (
      <div className="card-flat flex flex-col items-start gap-3 p-4">
        <p className="font-semibold">{t("loyalty.signInPrompt")}</p>
        <Link to="/account/sign-in" search={redirect ? { redirect } : {}} className="btn-secondary">{t("checkout.signIn")}</Link>
      </div>
    );
  }
  const balance = <p className="text-sm text-ink-600">{t("loyalty.balance")}: <strong className="font-display text-2xl text-ink-900">{formatNumber(c.points, lang)}</strong></p>;
  if (c.role !== "loyalty") return <div className="card-flat space-y-1 p-4">{balance}<p className="text-xs text-ink-500">{t("loyalty.viewOnly")}</p></div>;
  const tier = tierFor(c.points, tiers);
  const next = nextTier(c.points, tiers);
  const pct = next && tier ? Math.min(100, ((c.points - tier.minPoints) / (next.minPoints - tier.minPoints)) * 100) : 100;
  const myPerks = perks.filter((p) => tier?.perkIds.includes(p.id));
  return (
    <div className="card-flat space-y-3 p-4">
      <div className="flex flex-wrap items-end justify-between gap-2">{balance}{tier && <span className="badge-new"><span>{t("loyalty.tier")}: {tier.name[lang]}</span></span>}</div>
      {next && <div className="space-y-1"><Progress value={pct} className="h-2 bg-ink-100 [&>div]:bg-brand-gradient" /><p className="text-xs text-ink-600">{t("loyalty.toNext", { points: formatNumber(next.minPoints - c.points, lang), tier: next.name[lang] })}</p></div>}
      <p className="text-sm font-bold">{t("loyalty.perks")}</p>
      <ul className={`grid gap-2 ${compact ? "" : "sm:grid-cols-2"}`}>
        {myPerks.map((p) => {
          const ok = canRedeem(c.role, c.points, p).ok;
          const on = perkId === p.id;
          return (
            <li key={p.id} className={`flex items-center justify-between gap-2 rounded border p-2 ${on ? "border-brand-500 bg-brand-50" : "border-ink-200"}`}>
              <div className="min-w-0"><p className="truncate text-sm font-semibold">{p.name[lang]}</p><p className="text-xs text-ink-500">{t("loyalty.cost", { points: formatNumber(p.costPoints, lang) })}</p></div>
              <button type="button" disabled={!ok && !on} className={on ? "btn-ghost text-sm" : "btn-secondary min-h-9 px-3 text-sm"}
                onClick={() => { if (on) setPerk(null); else { setPerk(p.id); toast.success(t("loyalty.applied")); } }}>
                {on ? t("cart.remove") : t("loyalty.redeem")}
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
