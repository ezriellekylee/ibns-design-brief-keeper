import { STORE } from "@/config/store";
import type { L10n, Lang } from "@/types";

/** Round to 3 decimals (OMR precision) — use for every money calculation. */
export const roundOMR = (amount: number): number => Math.round((amount + Number.EPSILON) * 1000) / 1000;

/** Prices are "OMR 0.000" in BOTH Arabic and English. */
export function formatPrice(amount: number, lng: Lang): string {
  const d = STORE.currency.decimals;
  const n = new Intl.NumberFormat("en-US", { minimumFractionDigits: d, maximumFractionDigits: d }).format(roundOMR(amount));
  return `${STORE.currency.symbol[lng]} ${n}`;
}

/** Non-money numbers: Western digits by default (STORE.numerals). */
export function formatNumber(n: number, lng: Lang, opts?: Intl.NumberFormatOptions): string {
  const locale = lng === "ar" ? `ar-u-nu-${STORE.numerals}` : "en-US";
  return new Intl.NumberFormat(locale, opts).format(n);
}

export function formatDate(iso: string, lng: Lang, withTime = false): string {
  const locale = lng === "ar" ? `ar-u-nu-${STORE.numerals}` : "en-GB";
  return new Intl.DateTimeFormat(locale, withTime ? { dateStyle: "medium", timeStyle: "short" } : { dateStyle: "medium" }).format(new Date(iso));
}

export const tr = (v: L10n, lng: Lang): string => v[lng];
