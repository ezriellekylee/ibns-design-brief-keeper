// SAMPLE DATA — not IBN.S's real catalogue, prices, policies or customers. Replace with real data.
import type { LedgerEntry, LoyaltyTier, Perk } from "@/types";
import { STORE } from "@/config/store";

export const earnRule = { pointsPerCurrencyUnit: STORE.sample.pointsPerCurrencyUnit as number };

export const tiers: LoyaltyTier[] = [
  { id: "t1", name: { ar: "[المستوى 1]", en: "[Tier 1]" }, minPoints: 0, perkIds: ["k1", "k2"] },
  { id: "t2", name: { ar: "[المستوى 2]", en: "[Tier 2]" }, minPoints: 300, perkIds: ["k1", "k2", "k3"] },
  { id: "t3", name: { ar: "[المستوى 3]", en: "[Tier 3]" }, minPoints: 1000, perkIds: ["k1", "k2", "k3", "k4"] },
];

export const perks: Perk[] = [
  { id: "k1", name: { ar: "خصم OMR 1.000", en: "OMR 1.000 off" }, costPoints: 100, value: { kind: "amount", amount: 1 } },
  { id: "k2", name: { ar: "شحن مجاني", en: "Free shipping" }, costPoints: 150, value: { kind: "freeShipping" } },
  { id: "k3", name: { ar: "خصم 10%", en: "10% off" }, costPoints: 250, value: { kind: "percent", amount: 10 } },
  { id: "k4", name: { ar: "خصم OMR 5.000", en: "OMR 5.000 off" }, costPoints: 450, value: { kind: "amount", amount: 5 } },
];

export const ledger: LedgerEntry[] = [
  { id: "l1", customerId: "u2", at: "2026-06-20T10:00:00Z", kind: "earn", points: 220, orderId: "o1", ref: { key: "order", number: "IBN-10001" } },
  { id: "l2", customerId: "u2", at: "2026-08-02T10:00:00Z", kind: "earn", points: 180, orderId: "o2", ref: { key: "order", number: "IBN-10002" } },
  { id: "l3", customerId: "u2", at: "2026-09-15T10:00:00Z", kind: "redeem", points: -100, ref: { key: "perk", perkId: "k1" } },
  { id: "l4", customerId: "u2", at: "2026-10-01T10:00:00Z", kind: "adjust", points: 120, note: "Goodwill — delayed delivery", staffId: "s4" },
];
