// SAMPLE DATA — not IBN.S's real catalogue, prices, policies or customers. Replace with real data.
import type { Markdown, PromoCode } from "@/types";

export const markdowns: Markdown[] = [
  { id: "m1", name: { ar: "تخفيضات الشتاء", en: "Winter Sale" }, percentOff: 20, productIds: ["p1", "p5", "p12", "p21"], categoryIds: ["c4"], startsAt: "2026-11-01T00:00:00Z", endsAt: "2027-06-30T23:59:00Z", createdBy: "s2" },
  { id: "m2", name: { ar: "عروض الربيع", en: "Spring Deals" }, percentOff: 15, productIds: [], categoryIds: ["c5"], startsAt: "2027-07-01T00:00:00Z", endsAt: "2027-07-31T23:59:00Z", createdBy: "s2" },
  { id: "m3", name: { ar: "تخفيضات الصيف", en: "Summer Sale" }, percentOff: 30, productIds: ["p8", "p16"], categoryIds: [], startsAt: "2026-06-01T00:00:00Z", endsAt: "2026-08-31T23:59:00Z", createdBy: "s1" },
];

export const promoCodes: PromoCode[] = [
  { code: "SPORT10", type: "percent", value: 10, minSubtotal: 10, startsAt: "2026-01-01T00:00:00Z", endsAt: "2027-12-31T23:59:00Z", active: true },
  { code: "SAVE2", type: "fixed", value: 2, minSubtotal: 15, startsAt: "2026-01-01T00:00:00Z", endsAt: "2027-12-31T23:59:00Z", active: true },
  { code: "OLD5", type: "percent", value: 5, startsAt: "2025-01-01T00:00:00Z", endsAt: "2025-12-31T23:59:00Z", active: true },
];
