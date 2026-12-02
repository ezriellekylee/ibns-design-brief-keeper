import { describe, expect, it } from "vitest";
import { computeTotals, validatePromo, salePrice, bestSellers, stockStatus, canRedeem, pointsEarned, isSpam, markdownStatus, toggleWishlistId, mergeWishlists, liveWishlistIds, countNewItems, organizeItems, parseOrganizeSearch, hiddenItems } from "@/lib/selectors";
import { formatPrice } from "@/lib/format";
import { can, canSee } from "@/auth/rbac";
import type { Markdown, Perk, Product, PromoCode } from "@/types";

const now = new Date("2026-12-02T12:00:00Z").getTime();
const prod = (o: Partial<Product>): Product => ({ id: "a", slug: "a", name: { ar: "", en: "" }, description: { ar: "", en: "" }, categoryId: "c1", tags: [], images: [], price: 10, variants: [], createdAt: "2026-01-01T00:00:00Z", unitsSold: 0, ratingAvg: 0, ratingCount: 0, ...o });

describe("money format", () => {
  it("is OMR first with 3 decimals in both languages", () => {
    expect(formatPrice(12.5, "ar")).toBe("OMR 12.500");
    expect(formatPrice(1250, "en")).toBe("OMR 1,250.000");
  });
});

describe("checkout maths", () => {
  const promo: PromoCode = { code: "P", type: "percent", value: 10, startsAt: "2026-01-01T00:00:00Z", endsAt: "2027-01-01T00:00:00Z", active: true };
  const perk: Perk = { id: "k", name: { ar: "", en: "" }, costPoints: 100, value: { kind: "amount", amount: 1 } };
  it("applies promo, then perk, then shipping, then tax", () => {
    const r = computeTotals({ subtotal: 20, promo, perk, shippingFee: 1.5, taxRatePercent: 5 });
    expect(r.promoDiscount).toBe(2);
    expect(r.loyaltyCredit).toBe(1);
    expect(r.tax).toBe(0.85);
    expect(r.total).toBe(19.35);
  });
  it("free-shipping perk sets shipping to 0 and total never goes below 0", () => {
    const fs: Perk = { ...perk, value: { kind: "freeShipping" } };
    expect(computeTotals({ subtotal: 5, perk: fs, shippingFee: 2, taxRatePercent: 0 }).shippingFee).toBe(0);
    const big: PromoCode = { ...promo, type: "fixed", value: 50 };
    expect(computeTotals({ subtotal: 5, promo: big, shippingFee: 0, taxRatePercent: 0 }).total).toBe(0);
  });
  it("points earned are total × rate, rounded down", () => {
    expect(pointsEarned(19.99, 1)).toBe(19);
  });
});

describe("promo codes", () => {
  const promos: PromoCode[] = [
    { code: "SAVE2", type: "fixed", value: 2, minSubtotal: 15, startsAt: "2026-01-01T00:00:00Z", endsAt: "2027-01-01T00:00:00Z", active: true },
    { code: "OLD5", type: "percent", value: 5, startsAt: "2025-01-01T00:00:00Z", endsAt: "2025-12-31T00:00:00Z", active: true },
  ];
  it("rejects expired, unknown and under-minimum codes", () => {
    expect(validatePromo("old5", 50, promos, now)).toEqual({ ok: false, error: "expired" });
    expect(validatePromo("NOPE", 50, promos, now)).toEqual({ ok: false, error: "notFound" });
    expect(validatePromo("SAVE2", 10, promos, now)).toEqual({ ok: false, error: "minSubtotal" });
    expect(validatePromo("save2", 20, promos, now).ok).toBe(true);
  });
});

describe("merchandising", () => {
  const md: Markdown = { id: "m", name: { ar: "", en: "" }, percentOff: 20, productIds: ["a"], categoryIds: [], startsAt: "2026-11-01T00:00:00Z", endsAt: "2027-01-01T00:00:00Z", createdBy: "s" };
  it("active markdown lowers the price; scheduled does not", () => {
    expect(salePrice(prod({ price: 14.5 }), [md], now)).toBe(11.6);
    const sched = { ...md, startsAt: "2027-02-01T00:00:00Z", endsAt: "2027-03-01T00:00:00Z" };
    expect(markdownStatus(sched, now)).toBe("scheduled");
    expect(salePrice(prod({ price: 14.5 }), [sched], now)).toBe(14.5);
  });
  it("ranks best sellers by units, then rating, then rating count", () => {
    const r = bestSellers([prod({ id: "x", unitsSold: 5, ratingAvg: 4 }), prod({ id: "y", unitsSold: 5, ratingAvg: 4.5 }), prod({ id: "z", unitsSold: 9 })]);
    expect(r.map((p) => p.id)).toEqual(["z", "y", "x"]);
  });
  it("stock status uses the low-stock threshold", () => {
    expect(stockStatus(0, 5)).toBe("out");
    expect(stockStatus(5, 5)).toBe("low");
    expect(stockStatus(6, 5)).toBe("in");
  });
  it("flags spam with links or repeated characters", () => {
    expect(isSpam("visit http://x.y")).toBe(true);
    expect(isSpam("sooooo good")).toBe(true);
    expect(isSpam("Great shoes")).toBe(false);
  });
});

describe("loyalty redemption", () => {
  const perk: Perk = { id: "k", name: { ar: "", en: "" }, costPoints: 150, value: { kind: "freeShipping" } };
  it("only members with enough points can redeem", () => {
    expect(canRedeem("registered", 999, perk)).toEqual({ ok: false, error: "notMember" });
    expect(canRedeem("loyalty", 100, perk)).toEqual({ ok: false, error: "insufficient" });
    expect(canRedeem("loyalty", 150, perk)).toEqual({ ok: true });
  });
});

describe("staff permissions", () => {
  it("matches the RBAC matrix", () => {
    expect(canSee("merchandising", "paymentTaxSecurity")).toBe(false);
    expect(can("merchandising", "productsStock", "editDescriptionsTags")).toBe(true);
    expect(can("merchandising", "productsStock", "editStockPrice")).toBe(false);
    expect(can("fulfillment", "ordersShipping", "updateStatus")).toBe(true);
    expect(can("fulfillment", "ordersShipping", "refund")).toBe(false);
    expect(can("support", "ordersShipping", "refund")).toBe(true);
    expect(can("support", "loyaltyRules", "adjustPoints")).toBe(true);
    expect(can("support", "loyaltyRules", "editRules")).toBe(false);
    expect(can("support", "promotions", "create")).toBe(false);
    expect(canSee("fulfillment", "reviewsModeration")).toBe(false);
    expect(can("superAdmin", "staff", "edit")).toBe(true);
  });
});

describe("wishlist", () => {
  it("toggle saves once and removes on second tap", () => {
    expect(toggleWishlistId(["a"], "b")).toEqual(["b", "a"]);
    expect(toggleWishlistId(["b", "a"], "b")).toEqual(["a"]);
  });
  it("guest items merge into the account on sign-in without duplicates", () => {
    expect(mergeWishlists(["a", "b"], ["b", "c"])).toEqual(["c", "a", "b"]);
  });
  it("hides products no longer in the catalogue", () => {
    expect(liveWishlistIds(["a", "x"], [{ id: "a" }])).toEqual(["a"]);
  });
});

describe("wishlist carry-over on sign-in", () => {
  it("keeps account items first and never duplicates a shared product", () => {
    expect(mergeWishlists(["a", "b"], ["b", "c"])).toEqual(["c", "a", "b"]);
    expect(countNewItems(["a", "b"], ["b", "c"])).toBe(1);
  });
  it("handles an empty account or empty guest list", () => {
    expect(mergeWishlists([], ["x", "y"])).toEqual(["x", "y"]);
    expect(countNewItems([], ["x", "y"])).toBe(2);
    expect(mergeWishlists(["a"], [])).toEqual(["a"]);
    expect(countNewItems(["a"], [])).toBe(0);
  });
  it("merging the same guest list twice adds nothing the second time", () => {
    const once = mergeWishlists(["a"], ["b"]);
    expect(mergeWishlists(once, ["b"])).toEqual(once);
    expect(countNewItems(once, ["b"])).toBe(0);
  });
});

describe("hidden cart items", () => {
  const rows = [
    { id: "a", lineTotal: 5 },
    { id: "b", lineTotal: 2.5 },
    { id: "c", lineTotal: 1.25 },
  ];
  it("counts the items a filter hid and their value", () => {
    const shown = rows.filter((r) => r.id !== "b");
    expect(hiddenItems(rows, shown)).toEqual({ count: 1, subtotal: 2.5 });
  });
  it("is empty when nothing is hidden", () => {
    expect(hiddenItems(rows, rows)).toEqual({ count: 0, subtotal: 0 });
  });
});

describe("organize wishlist / cart items", () => {
  const items = [
    { id: "a", price: 20, stock: 0, categoryId: "shoes" },
    { id: "b", price: 5, stock: 50, categoryId: "balls" },
    { id: "c", price: 10, stock: 2, categoryId: "shoes" },
  ];
  const ids = (o: Parameters<typeof organizeItems>[1]) => organizeItems(items, o, 5).map((i) => i.id);
  it("sorts by price both ways and keeps saved order by default", () => {
    expect(ids({ sort: "priceAsc", stock: "all" })).toEqual(["b", "c", "a"]);
    expect(ids({ sort: "priceDesc", stock: "all" })).toEqual(["a", "c", "b"]);
    expect(ids({ sort: "saved", stock: "all" })).toEqual(["a", "b", "c"]);
  });
  it("sorts in stock first, then low, then out", () => {
    expect(ids({ sort: "availability", stock: "all" })).toEqual(["b", "c", "a"]);
  });
  it("filters by category and availability", () => {
    expect(ids({ sort: "saved", category: "shoes", stock: "all" })).toEqual(["a", "c"]);
    expect(ids({ sort: "saved", stock: "out" })).toEqual(["a"]);
    expect(ids({ sort: "saved", category: "balls", stock: "low" })).toEqual([]);
  });
  it("ignores unknown URL values", () => {
    expect(parseOrganizeSearch({ sort: "x", stock: "maybe", cat: "" })).toEqual({});
    expect(parseOrganizeSearch({ sort: "priceAsc", stock: "in", cat: "shoes" })).toEqual({ sort: "priceAsc", stock: "in", cat: "shoes" });
  });
});

import { clampPointsToRedeem, pointsCreditValue } from "@/lib/selectors";
describe("points spent as money off", () => {
  it("100 points are worth OMR 1.000 at the sample rate", () => { expect(pointsCreditValue(250, 100)).toBe(2.5); });
  it("can't spend more than the balance, or negative/fractional points", () => {
    expect(clampPointsToRedeem(900, 420)).toBe(420);
    expect(clampPointsToRedeem(-5, 420)).toBe(0);
    expect(clampPointsToRedeem(12.7, 420)).toBe(12);
  });
  it("comes off as its own line and never below the delivery fee", () => {
    const t = computeTotals({ subtotal: 5, shippingFee: 1.5, taxRatePercent: 0, pointsToUse: 10000, pointsPerOmr: 100 });
    expect(t.pointsCredit).toBe(5);
    expect(t.pointsUsed).toBe(500);
    expect(t.total).toBe(1.5);
  });
  it("is applied after promo and perk", () => {
    const t = computeTotals({ subtotal: 20, promo: { code: "X", type: "fixed", value: 5, minSubtotal: 0, startsAt: "", endsAt: "" } as never, shippingFee: 0, taxRatePercent: 0, pointsToUse: 300, pointsPerOmr: 100 });
    expect(t.promoDiscount).toBe(5); expect(t.pointsCredit).toBe(3); expect(t.total).toBe(12);
  });
});
