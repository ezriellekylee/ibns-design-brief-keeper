import { roundOMR } from "@/lib/format";
import type { Category, Markdown, Perk, Product, PromoCode, LoyaltyTier, Review, Order } from "@/types";

const t = (iso: string) => new Date(iso).getTime();

export type MarkdownStatus = "scheduled" | "active" | "ended";
export function markdownStatus(m: Markdown, now: number): MarkdownStatus {
  if (now < t(m.startsAt)) return "scheduled";
  if (now > t(m.endsAt)) return "ended";
  return "active";
}

/** Highest active % off that applies to the product (by product or category). */
export function percentOffFor(p: Product, markdowns: Markdown[], now: number): number {
  let best = 0;
  for (const m of markdowns) {
    if (markdownStatus(m, now) !== "active") continue;
    if (m.productIds.includes(p.id) || m.categoryIds.includes(p.categoryId)) best = Math.max(best, m.percentOff);
  }
  return best;
}
export function salePrice(p: Product, markdowns: Markdown[], now: number): number {
  const off = percentOffFor(p, markdowns, now);
  return roundOMR(p.price * (1 - off / 100));
}

export function isNew(p: Product, windowDays: number, now: number): boolean {
  return now - t(p.createdAt) <= windowDays * 86400000 && now >= t(p.createdAt) - 86400000;
}

export const totalStock = (p: Product) => p.variants.reduce((s, v) => s + v.stock, 0);
export type StockStatus = "in" | "low" | "out";
export function stockStatus(stock: number, lowThreshold: number): StockStatus {
  if (stock <= 0) return "out";
  if (stock <= lowThreshold) return "low";
  return "in";
}

/** Best-Selling ranking: unitsSold desc, then ratingAvg desc, then ratingCount desc. */
export function bestSellers(products: Product[]): Product[] {
  return [...products].sort((a, b) => b.unitsSold - a.unitsSold || b.ratingAvg - a.ratingAvg || b.ratingCount - a.ratingCount);
}
export function bestSellerRank(products: Product[], id: string): number | null {
  const i = bestSellers(products).findIndex((p) => p.id === id);
  return i >= 0 && i < 10 && (products.find((p) => p.id === id)?.unitsSold ?? 0) > 0 ? i + 1 : null;
}
export function newArrivals(products: Product[]): Product[] {
  return [...products].sort((a, b) => t(b.createdAt) - t(a.createdAt));
}
export function saleProducts(products: Product[], markdowns: Markdown[], now: number): Product[] {
  return products.filter((p) => percentOffFor(p, markdowns, now) > 0);
}

/** Recommended For You: score by shared category/tags with viewed + cart items. */
export function recommend(products: Product[], opts: { viewedIds: string[]; cartIds: string[]; excludeId?: string; limit?: number }): Product[] {
  const limit = opts.limit ?? 10;
  const seeds = products.filter((p) => opts.viewedIds.includes(p.id) || opts.cartIds.includes(p.id));
  const excluded = new Set([...opts.cartIds, ...(opts.excludeId ? [opts.excludeId] : [])]);
  if (seeds.length === 0) return bestSellers(products).filter((p) => !excluded.has(p.id)).slice(0, limit);
  const scored = products
    .filter((p) => !excluded.has(p.id) && !seeds.some((s) => s.id === p.id && opts.cartIds.includes(p.id)))
    .map((p) => {
      let score = 0;
      for (const s of seeds) {
        if (s.id === p.id) continue;
        if (s.categoryId === p.categoryId) score += 2;
        score += p.tags.filter((tag) => s.tags.includes(tag)).length;
      }
      return { p, score };
    })
    .filter((x) => x.score > 0 && !opts.viewedIds.includes(x.p.id));
  scored.sort((a, b) => b.score - a.score || b.p.unitsSold - a.p.unitsSold);
  const out = scored.map((x) => x.p);
  if (out.length < limit) for (const p of bestSellers(products)) if (!excluded.has(p.id) && !out.includes(p) && !opts.viewedIds.includes(p.id)) out.push(p);
  return out.slice(0, limit);
}

export type PromoResult = { ok: true; promo: PromoCode } | { ok: false; error: "notFound" | "expired" | "minSubtotal" };
export function validatePromo(code: string, subtotal: number, promos: PromoCode[], now: number): PromoResult {
  const p = promos.find((x) => x.code.toUpperCase() === code.trim().toUpperCase());
  if (!p) return { ok: false, error: "notFound" };
  if (!p.active || now < t(p.startsAt) || now > t(p.endsAt)) return { ok: false, error: "expired" };
  if (p.minSubtotal !== undefined && subtotal < p.minSubtotal) return { ok: false, error: "minSubtotal" };
  return { ok: true, promo: p };
}

export interface TotalsInput {
  subtotal: number;
  promo?: PromoCode | null;
  perk?: Perk | null;
  shippingFee: number;
  taxRatePercent: number;
  /** Points the shopper chose to spend (already clamped to balance). */
  pointsToUse?: number;
  /** Points worth OMR 1.000. */
  pointsPerOmr?: number;
}
export interface Totals { subtotal: number; promoDiscount: number; loyaltyCredit: number; pointsCredit: number; pointsUsed: number; shippingFee: number; tax: number; total: number }

/** Checkout maths in the order of design.md §A.11.3. */
export function computeTotals(i: TotalsInput): Totals {
  const subtotal = roundOMR(i.subtotal);
  let promoDiscount = 0;
  if (i.promo) promoDiscount = i.promo.type === "percent" ? subtotal * (i.promo.value / 100) : i.promo.value;
  promoDiscount = roundOMR(Math.min(promoDiscount, subtotal));
  const afterPromo = roundOMR(subtotal - promoDiscount);
  let loyaltyCredit = 0;
  let shippingFee = roundOMR(i.shippingFee);
  if (i.perk) {
    const v = i.perk.value;
    if (v.kind === "amount") loyaltyCredit = v.amount ?? 0;
    else if (v.kind === "percent") loyaltyCredit = afterPromo * ((v.amount ?? 0) / 100);
    else shippingFee = 0;
  }
  loyaltyCredit = roundOMR(Math.min(loyaltyCredit, afterPromo));
  const beforePoints = roundOMR(Math.max(0, afterPromo - loyaltyCredit));
  const rate = i.pointsPerOmr ?? 0;
  const pointsCredit = rate > 0 ? roundOMR(Math.min(pointsCreditValue(i.pointsToUse ?? 0, rate), beforePoints)) : 0;
  const pointsUsed = pointsCredit > 0 ? Math.min(i.pointsToUse ?? 0, Math.ceil(roundOMR(pointsCredit * rate))) : 0;
  const taxable = roundOMR(beforePoints - pointsCredit);
  const tax = roundOMR(taxable * (i.taxRatePercent / 100));
  const total = roundOMR(Math.max(0, taxable + shippingFee + tax));
  return { subtotal, promoDiscount, loyaltyCredit, pointsCredit, pointsUsed, shippingFee, tax, total };
}

export const pointsEarned = (total: number, rate: number) => Math.floor(total * rate);
/** OMR value of a number of points. */
export const pointsCreditValue = (points: number, pointsPerOmr: number) => (pointsPerOmr > 0 ? roundOMR(Math.max(0, Math.floor(points)) / pointsPerOmr) : 0);
/** Whole points, never negative, never above what the shopper has. */
export const clampPointsToRedeem = (points: number, balance: number) => Math.max(0, Math.min(Math.floor(Number.isFinite(points) ? points : 0), Math.max(0, balance)));

export function tierFor(points: number, tiers: LoyaltyTier[]): LoyaltyTier | undefined {
  return [...tiers].sort((a, b) => b.minPoints - a.minPoints).find((x) => points >= x.minPoints);
}
export function nextTier(points: number, tiers: LoyaltyTier[]): LoyaltyTier | undefined {
  return [...tiers].sort((a, b) => a.minPoints - b.minPoints).find((x) => x.minPoints > points);
}
export type RedeemCheck = { ok: true } | { ok: false; error: "notMember" | "insufficient" };
export function canRedeem(role: "guest" | "registered" | "loyalty", balance: number, perk: Perk): RedeemCheck {
  if (role !== "loyalty") return { ok: false, error: "notMember" };
  if (perk.costPoints > balance) return { ok: false, error: "insufficient" };
  return { ok: true };
}

const BLOCKED = ["spam", "scam", "casino", "free money", "رخيص جدا"];
/** Simple spam rule: links, repeated characters, or a blocked word. */
export function isSpam(body: string): boolean {
  const s = body.toLowerCase();
  return /https?:\/\/|www\./.test(s) || /(.)\1{3,}/u.test(s) || BLOCKED.some((w) => s.includes(w));
}

export function isVerifiedBuyer(orders: Order[], customerId: string, productId: string): boolean {
  return orders.some((o) => o.customerId === customerId && o.status === "delivered" && o.lines.some((l) => l.productId === productId));
}

export function ratingSummary(reviews: Review[]) {
  const dist = [0, 0, 0, 0, 0];
  for (const r of reviews) dist[r.rating - 1] = (dist[r.rating - 1] ?? 0) + 1;
  const count = reviews.length;
  const avg = count ? reviews.reduce((s, r) => s + r.rating, 0) / count : 0;
  return { avg, count, dist };
}

const norm = (s: string) => s.toLowerCase().normalize("NFKD").replace(/[\u064B-\u065F]/g, "").replace(/[أإآ]/g, "ا").replace(/ة/g, "ه");
export function matches(q: string, ...texts: string[]): boolean {
  const n = norm(q.trim());
  return n.length > 0 && texts.some((x) => norm(x).includes(n));
}
export function searchProducts(q: string, products: Product[], categories: Category[]): Product[] {
  return products.filter((p) => {
    const c = categories.find((x) => x.id === p.categoryId);
    return matches(q, p.name.ar, p.name.en, ...p.tags, c?.name.ar ?? "", c?.name.en ?? "");
  });
}

export interface ListingFilters {
  categories: string[]; minPrice?: number; maxPrice?: number; sizes: string[]; colors: string[];
  inStock: boolean; sale: boolean; minRating: number;
}
export type SortKey = "relevance" | "newest" | "bestSelling" | "priceAsc" | "priceDesc" | "rating";
export function applyListing(products: Product[], f: ListingFilters, sort: SortKey, markdowns: Markdown[], now: number): Product[] {
  let out = products.filter((p) => {
    const price = salePrice(p, markdowns, now);
    if (f.categories.length && !f.categories.includes(p.categoryId)) return false;
    if (f.minPrice !== undefined && price < f.minPrice) return false;
    if (f.maxPrice !== undefined && price > f.maxPrice) return false;
    if (f.sizes.length && !p.variants.some((v) => v.size && f.sizes.includes(v.size))) return false;
    if (f.colors.length && !p.variants.some((v) => v.color && f.colors.includes(v.color.name.en))) return false;
    if (f.inStock && totalStock(p) <= 0) return false;
    if (f.sale && percentOffFor(p, markdowns, now) <= 0) return false;
    if (f.minRating && p.ratingAvg < f.minRating) return false;
    return true;
  });
  const sp = (p: Product) => salePrice(p, markdowns, now);
  if (sort === "newest") out = newArrivals(out);
  else if (sort === "bestSelling") out = bestSellers(out);
  else if (sort === "priceAsc") out = [...out].sort((a, b) => sp(a) - sp(b));
  else if (sort === "priceDesc") out = [...out].sort((a, b) => sp(b) - sp(a));
  else if (sort === "rating") out = [...out].sort((a, b) => b.ratingAvg - a.ratingAvg);
  return out;
}

/* ---------- Wishlist ---------- */
/** Adds the id when absent, removes it when present (newest first, no duplicates). */
export function toggleWishlistId(ids: string[], id: string): string[] {
  return ids.includes(id) ? ids.filter((x) => x !== id) : [id, ...ids];
}
/** Guest items merged into an account list on sign-in; account items keep priority, no duplicates. */
export function mergeWishlists(account: string[], guest: string[]): string[] {
  return [...new Set([...guest.filter((g) => !account.includes(g)), ...account])];
}
/** How many guest items are new to the account list (what a merge adds). */
export function countNewItems(account: string[], guest: string[]): number {
  return new Set(guest.filter((g) => !account.includes(g))).size;
}
/** Only ids still present in the catalogue. */
export function liveWishlistIds(ids: string[], products: { id: string }[]): string[] {
  const set = new Set(products.map((p) => p.id));
  return ids.filter((id) => set.has(id));
}

/* ---------- Organize saved / cart items ---------- */
export type OrganizeSort = "saved" | "priceAsc" | "priceDesc" | "availability";
export type OrganizeStock = "all" | "in" | "low" | "out";
export interface OrganizeOpts { sort: OrganizeSort; category?: string | undefined; stock: OrganizeStock }
export interface OrganizeItem { price: number; stock: number; categoryId: string }
/** Filters by category and stock status, then sorts; "saved" keeps the original order. Stable sort. */
export function organizeItems<T extends OrganizeItem>(items: T[], o: OrganizeOpts, lowThreshold: number): T[] {
  const rank: Record<StockStatus, number> = { in: 0, low: 1, out: 2 };
  const out = items.filter((i) => (!o.category || i.categoryId === o.category) && (o.stock === "all" || stockStatus(i.stock, lowThreshold) === o.stock));
  if (o.sort === "priceAsc") out.sort((a, b) => a.price - b.price);
  else if (o.sort === "priceDesc") out.sort((a, b) => b.price - a.price);
  else if (o.sort === "availability") out.sort((a, b) => rank[stockStatus(a.stock, lowThreshold)] - rank[stockStatus(b.stock, lowThreshold)]);
  return out;
}
/** Reads organize options from URL search params, ignoring unknown values. */
export interface OrganizeSearch { sort?: OrganizeSort | undefined; cat?: string | undefined; stock?: OrganizeStock | undefined }
export function parseOrganizeSearch(s: Record<string, unknown>): OrganizeSearch {
  const r: OrganizeSearch = {};
  const sort = s["sort"], cat = s["cat"], stock = s["stock"];
  if (sort === "priceAsc" || sort === "priceDesc" || sort === "availability") r.sort = sort;
  if (typeof cat === "string" && cat) r.cat = cat;
  if (stock === "in" || stock === "low" || stock === "out") r.stock = stock;
  return r;
}
/** Items a filter hid from a list, with their combined value, so totals can say what is still included. */
export function hiddenItems<T extends { lineTotal: number }>(all: T[], shown: T[]): { count: number; subtotal: number } {
  const visible = new Set(shown);
  const hidden = all.filter((r) => !visible.has(r));
  return { count: hidden.length, subtotal: roundOMR(hidden.reduce((s, r) => s + r.lineTotal, 0)) };
}
