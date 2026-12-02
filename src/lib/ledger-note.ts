import type { TFunction } from "i18next";
import type { LedgerEntry, Perk } from "@/types";

/** Ledger reason in the current language; staff free-text notes are shown as typed. */
export function ledgerNote(e: LedgerEntry, t: TFunction, lang: "ar" | "en", perks: Perk[]): string {
  const r = e.ref;
  if (!r) return e.note ?? "";
  if (r.key === "perk") {
    const perk = perks.find((p) => p.id === r.perkId);
    return t("loyalty.ref.perk", { perk: perk ? perk.name[lang] : "" });
  }
  return t(`loyalty.ref.${r.key}`, { number: r.number ?? "" });
}
