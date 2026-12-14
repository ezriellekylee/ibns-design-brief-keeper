// SAMPLE DATA — not IBN.S's real catalogue, prices, policies or customers. Replace with real data.
import type { Markdown, PromoCode } from "@/types";

// No discount campaigns yet: the earlier SAMPLE campaigns pointed at SAMPLE products and were removed.
export const markdowns: Markdown[] = [];

export const promoCodes: PromoCode[] = [
  { code: "SPORT10", type: "percent", value: 10, minSubtotal: 10, startsAt: "2026-01-01T00:00:00Z", endsAt: "2027-12-31T23:59:00Z", active: true },
  { code: "SAVE2", type: "fixed", value: 2, minSubtotal: 15, startsAt: "2026-01-01T00:00:00Z", endsAt: "2027-12-31T23:59:00Z", active: true },
  { code: "OLD5", type: "percent", value: 5, startsAt: "2025-01-01T00:00:00Z", endsAt: "2025-12-31T23:59:00Z", active: true },
];
