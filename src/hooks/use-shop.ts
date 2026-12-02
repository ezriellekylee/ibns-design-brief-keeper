import { useEffect, useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { useCart, useCatalog, useLoyalty, usePromotions, useSession, useSettings, useActivity } from "@/store";
import { clampPointsToRedeem, computeTotals, salePrice, validatePromo } from "@/lib/selectors";
import type { CustomerRole } from "@/auth/rbac";
import type { Lang, Product, Variant } from "@/types";

export function useLang(): Lang {
  const { i18n } = useTranslation();
  return i18n.language === "en" ? "en" : "ar";
}

/** Current time, refreshed each minute (stable during SSR + hydration). */
export function useNow(): number {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => { const i = setInterval(() => setNow(Date.now()), 60000); return () => clearInterval(i); }, []);
  return now;
}

export function useCustomer() {
  const id = useSession((s) => s.customerId);
  return useLoyalty((s) => s.customers.find((c) => c.id === id) ?? null);
}
export function useCustomerRole(): CustomerRole {
  return useCustomer()?.role ?? "guest";
}

export function useProductPrice(p: Product) {
  const markdowns = usePromotions((s) => s.markdowns);
  const now = useNow();
  return useMemo(() => salePrice(p, markdowns, now), [p, markdowns, now]);
}

export function useRecentlyViewedIds(): string[] {
  const customer = useCustomer();
  const guest = useActivity((s) => s.guestRv);
  return customer ? customer.recentlyViewed : guest;
}

export interface CartRow { productId: string; variantId: string; qty: number; product: Product; variant: Variant; unitPrice: number; lineTotal: number }

/** Cart lines joined with catalog + live totals. */
export function useCartView(regionId?: string, optionId?: string) {
  const { lines, promoCode, perkId, pointsToUse } = useCart();
  const products = useCatalog((s) => s.products);
  const markdowns = usePromotions((s) => s.markdowns);
  const promos = usePromotions((s) => s.promoCodes);
  const perks = useLoyalty((s) => s.perks);
  const settings = useSettings();
  const customer = useCustomer();
  const now = useNow();
  return useMemo(() => {
    const rows: CartRow[] = [];
    for (const l of lines) {
      const product = products.find((p) => p.id === l.productId);
      const variant = product?.variants.find((v) => v.id === l.variantId);
      if (!product || !variant) continue;
      const unitPrice = salePrice(product, markdowns, now);
      rows.push({ ...l, product, variant, unitPrice, lineTotal: Math.round(unitPrice * l.qty * 1000) / 1000 });
    }
    const subtotal = rows.reduce((s, r) => s + r.lineTotal, 0);
    const promoRes = promoCode ? validatePromo(promoCode, subtotal, promos, now) : null;
    const promo = promoRes?.ok ? promoRes.promo : null;
    const perk = customer?.role === "loyalty" ? perks.find((p) => p.id === perkId) ?? null : null;
    const region = settings.regions.find((r) => r.id === (regionId ?? customer?.addresses[0]?.regionId)) ?? settings.regions[0];
    const option = settings.shippingOptions.find((o) => o.id === optionId) ?? settings.shippingOptions[0];
    const shippingFee = rows.length ? (region?.fee ?? 0) + (option?.extraFee ?? 0) : 0;
    const spendable = customer?.role === "loyalty" ? Math.max(0, customer.points - (perk?.costPoints ?? 0)) : 0;
    const totals = computeTotals({ subtotal, promo, perk, shippingFee, taxRatePercent: settings.taxRatePercent, pointsToUse: clampPointsToRedeem(pointsToUse, spendable), pointsPerOmr: settings.pointsPerOmr });
    const count = rows.reduce((s, r) => s + r.qty, 0);
    return { rows, totals, promo, promoError: promoRes && !promoRes.ok ? promoRes.error : null, perk, count, spendable };
  }, [lines, promoCode, perkId, pointsToUse, products, markdowns, promos, perks, settings, customer, now, regionId, optionId]);
}
