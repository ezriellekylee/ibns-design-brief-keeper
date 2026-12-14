import type { ListingFilters, SortKey } from "@/lib/selectors";

export type ListingSearch = { q?: string; sub?: string; cat?: string; min?: number; max?: number; size?: string; color?: string; inStock?: number; sale?: number; rating?: number; sort?: string };

const num = (v: unknown) => { const n = Number(v); return v === undefined || v === "" || !Number.isFinite(n) ? undefined : n; };
const str = (v: unknown) => (typeof v === "string" && v ? v : typeof v === "number" ? String(v) : undefined);

export function validateListingSearch(s: Record<string, unknown>): ListingSearch {
  const out: ListingSearch = {};
  const set = <K extends keyof ListingSearch>(k: K, v: ListingSearch[K] | undefined) => { if (v !== undefined) out[k] = v; };
  set("q", str(s["q"])); set("sub", str(s["sub"])); set("cat", str(s["cat"])); set("min", num(s["min"])); set("max", num(s["max"]));
  set("size", str(s["size"])); set("color", str(s["color"])); set("inStock", num(s["inStock"])); set("sale", num(s["sale"]));
  set("rating", num(s["rating"])); set("sort", str(s["sort"]));
  return out;
}

const SORTS: SortKey[] = ["relevance", "newest", "bestSelling", "priceAsc", "priceDesc", "rating"];
export function toFilters(s: ListingSearch): { filters: ListingFilters; sort: SortKey } {
  const list = (v?: string) => (v ? v.split(",").filter(Boolean) : []);
  const filters: ListingFilters = { categories: list(s.cat), sizes: list(s.size), colors: list(s.color), inStock: s.inStock === 1, sale: s.sale === 1, minRating: s.rating ?? 0 };
  if (s.min !== undefined) filters.minPrice = s.min;
  if (s.max !== undefined) filters.maxPrice = s.max;
  const sort = (SORTS as string[]).includes(s.sort ?? "") ? (s.sort as SortKey) : "relevance";
  return { filters, sort };
}
