import { create } from "zustand";
import { ledger as seedLedger, perks as seedPerks, tiers as seedTiers } from "@/data/loyalty";
import { customers as seedCustomers } from "@/data/customers";
import type { Customer, LedgerEntry, LoyaltyTier, Perk } from "@/types";
import { tierFor } from "@/lib/selectors";
import { opts, persist, uid } from "./persist";

interface LoyaltyState {
  tiers: LoyaltyTier[]; perks: Perk[]; ledger: LedgerEntry[]; customers: Customer[];
  addEntry: (e: Omit<LedgerEntry, "id" | "at">) => void;
  upsertTier: (t: LoyaltyTier) => void; deleteTier: (id: string) => void;
  upsertPerk: (p: Perk) => void; deletePerk: (id: string) => void;
  addCustomer: (c: Customer) => void; updateCustomer: (id: string, patch: Partial<Customer>) => void;
  reset: () => void;
}
const seed = () => ({ tiers: structuredClone(seedTiers), perks: structuredClone(seedPerks), ledger: structuredClone(seedLedger), customers: structuredClone(seedCustomers) });
export const useLoyalty = create<LoyaltyState>()(
  persist(
    (set) => ({
      ...seed(),
      addEntry: (e) => set((s) => {
        const entry: LedgerEntry = { ...e, id: uid("l"), at: new Date().toISOString() };
        const customers = s.customers.map((c) => {
          if (c.id !== e.customerId) return c;
          const points = Math.max(0, c.points + e.points);
          const next: Customer = { ...c, points };
          if (c.role === "loyalty") { const tier = tierFor(points, s.tiers); if (tier) next.tierId = tier.id; }
          return next;
        });
        return { ledger: [entry, ...s.ledger], customers };
      }),
      upsertTier: (t) => set((s) => ({ tiers: s.tiers.some((x) => x.id === t.id) ? s.tiers.map((x) => (x.id === t.id ? t : x)) : [...s.tiers, t] })),
      deleteTier: (id) => set((s) => ({ tiers: s.tiers.filter((t) => t.id !== id) })),
      upsertPerk: (p) => set((s) => ({ perks: s.perks.some((x) => x.id === p.id) ? s.perks.map((x) => (x.id === p.id ? p : x)) : [...s.perks, p] })),
      deletePerk: (id) => set((s) => ({ perks: s.perks.filter((p) => p.id !== id) })),
      addCustomer: (c) => set((s) => ({ customers: [...s.customers, c] })),
      updateCustomer: (id, patch) => set((s) => ({ customers: s.customers.map((c) => (c.id === id ? { ...c, ...patch } : c)) })),
      reset: () => set(seed()),
    }),
    opts<LoyaltyState>("loyalty", {
      version: 2,
      // v1: sample goodwill entry became a translatable ref instead of English note text.
      // v2: the real catalogue replaced the sample products, so saved "recently viewed" lists are emptied.
      migrate: (state, version) => {
        const s = state as LoyaltyState;
        return { ...s, customers: version < 2 ? (s.customers ?? []).map((c) => ({ ...c, recentlyViewed: [] })) : s.customers, ledger: (s.ledger ?? []).map((l): LedgerEntry => { if (l.id !== "l4" || l.ref) return l; const { note: _n, ...rest } = l; return { ...rest, ref: { key: "goodwill" as const } }; }) };
      },
    }),
  ),
);
