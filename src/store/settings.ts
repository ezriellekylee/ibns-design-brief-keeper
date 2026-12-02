import { create } from "zustand";
import { STORE } from "@/config/store";
import { regions as seedRegions, shippingOptions as seedOptions } from "@/data/shipping";
import { earnRule } from "@/data/loyalty";
import type { ShippingOption, ShippingRegion } from "@/types";
import { opts, persist } from "./persist";

interface SettingsState {
  payments: { card: boolean; wallet: boolean };
  security: { sessionTimeout: boolean; staff2fa: boolean };
  regions: ShippingRegion[]; shippingOptions: ShippingOption[];
  taxRatePercent: number; newArrivalWindowDays: number; lowStockThreshold: number; recentlyViewedMax: number; pointsPerCurrencyUnit: number;
  patch: (p: Partial<Omit<SettingsState, "patch" | "reset">>) => void;
  reset: () => void;
}
const seed = () => ({
  payments: { card: true, wallet: true }, security: { sessionTimeout: true, staff2fa: false },
  regions: structuredClone(seedRegions), shippingOptions: structuredClone(seedOptions),
  taxRatePercent: STORE.sample.taxRatePercent as number, newArrivalWindowDays: STORE.sample.newArrivalWindowDays as number,
  lowStockThreshold: STORE.sample.lowStockThreshold as number, recentlyViewedMax: STORE.sample.recentlyViewedMax as number,
  pointsPerCurrencyUnit: earnRule.pointsPerCurrencyUnit,
});
export const useSettings = create<SettingsState>()(persist((set) => ({ ...seed(), patch: (p) => set(p), reset: () => set(seed()) }), opts("settings")));
