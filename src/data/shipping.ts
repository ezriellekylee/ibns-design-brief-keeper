// SAMPLE DATA — not IBN.S's real catalogue, prices, policies or customers. Replace with real data.
import type { ShippingOption, ShippingRegion } from "@/types";

export const regions: ShippingRegion[] = [
  { id: "r1", name: { ar: "مسقط", en: "Muscat" }, fee: 1.5 },
  { id: "r2", name: { ar: "الباطنة", en: "Al Batinah" }, fee: 2.5 },
  { id: "r3", name: { ar: "ظفار", en: "Dhofar" }, fee: 3.5 },
];
export const shippingOptions: ShippingOption[] = [
  { id: "so1", name: { ar: "شحن عادي", en: "Standard" }, extraFee: 0, etaDays: "3-5" },
  { id: "so2", name: { ar: "شحن سريع", en: "Express" }, extraFee: 1.5, etaDays: "1-2" },
];
