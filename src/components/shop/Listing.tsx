import { SlidersHorizontal, ArrowUpDown, X } from "lucide-react";
import { useMemo, useState, type ReactNode, useId } from "react";
import { useTranslation } from "react-i18next";
import { useCatalog, usePromotions } from "@/store";
import { useLang, useNow } from "@/hooks/use-shop";
import { applyListing, type SortKey } from "@/lib/selectors";
import { toFilters, type ListingSearch } from "@/lib/listing-search";
import { formatPrice } from "@/lib/format";
import type { Product } from "@/types";
import { ProductGrid } from "./ProductRail";
import { Empty } from "./bits";
import { Panel } from "./Panel";

const SORTS: SortKey[] = ["relevance", "newest", "bestSelling", "priceAsc", "priceDesc", "rating"];

export function Listing({ title, base, search, onSearch, hideCategory, intro }: {
  title: string; base: Product[]; search: ListingSearch; onSearch: (s: ListingSearch) => void; hideCategory?: boolean; intro?: ReactNode;
}) {
  const { t } = useTranslation();
  const lang = useLang();
  const now = useNow();
  const md = usePromotions((s) => s.markdowns);
  const cats = useCatalog((s) => s.categories);
  const [sheet, setSheet] = useState<"filters" | "sort" | null>(null);
  const [drawer, setDrawer] = useState(false);
  const { filters, sort } = toFilters(search);
  const list = useMemo(() => applyListing(base, filters, sort, md, now), [base, filters, sort, md, now]);

  const sizes = [...new Set(base.flatMap((p) => p.variants.map((v) => v.size)).filter((x): x is string => !!x))];
  const colors = [...new Map(base.flatMap((p) => p.variants.map((v) => v.color)).filter((c): c is NonNullable<typeof c> => !!c).map((c) => [c.name.en, c])).values()];
  const toggleList = (key: "cat" | "size" | "color", val: string) => {
    const cur = (search[key] ?? "").split(",").filter(Boolean);
    const next = cur.includes(val) ? cur.filter((x) => x !== val) : [...cur, val];
    const s = { ...search }; if (next.length) s[key] = next.join(","); else delete s[key];
    onSearch(s);
  };
  const setVal = <K extends keyof ListingSearch>(k: K, v: ListingSearch[K] | undefined) => { const s = { ...search }; if (v === undefined) delete s[k]; else s[k] = v; onSearch(s); };

  const chips: { label: string; clear: () => void }[] = [];
  filters.categories.forEach((id) => { const c = cats.find((x) => x.id === id); if (c) chips.push({ label: c.name[lang], clear: () => toggleList("cat", id) }); });
  filters.sizes.forEach((s) => chips.push({ label: `${t("product.size")}: ${s}`, clear: () => toggleList("size", s) }));
  filters.colors.forEach((c) => chips.push({ label: colors.find((x) => x.name.en === c)?.name[lang] ?? c, clear: () => toggleList("color", c) }));
  if (filters.minPrice !== undefined) chips.push({ label: `≥ ${formatPrice(filters.minPrice, lang)}`, clear: () => setVal("min", undefined) });
  if (filters.maxPrice !== undefined) chips.push({ label: `≤ ${formatPrice(filters.maxPrice, lang)}`, clear: () => setVal("max", undefined) });
  if (filters.inStock) chips.push({ label: t("filters.inStock"), clear: () => setVal("inStock", undefined) });
  if (filters.sale) chips.push({ label: t("filters.onSale"), clear: () => setVal("sale", undefined) });
  if (filters.minRating) chips.push({ label: t("filters.ratingUp", { n: filters.minRating }), clear: () => setVal("rating", undefined) });
  const clearAll = () => onSearch({ ...(search.q ? { q: search.q } : {}), ...(search.sub ? { sub: search.sub } : {}) });

  const Group = ({ title: gt, children }: { title: string; children: ReactNode }) => (
    <fieldset className="border-b border-ink-200 py-4"><legend className="mb-2 font-bold">{gt}</legend><div className="space-y-1">{children}</div></fieldset>
  );
  const Check = ({ checked, onChange, label }: { checked: boolean; onChange: () => void; label: ReactNode }) => (
    <label className="flex min-h-10 cursor-pointer items-center gap-2 text-sm"><input type="checkbox" checked={checked} onChange={onChange} className="size-5 accent-brand-500" />{label}</label>
  );
  const pid = useId();
  const filterUi = (
    <div className="px-4 lg:px-0">
      {!hideCategory && <Group title={t("filters.category")}>{cats.map((c) => <Check key={c.id} checked={filters.categories.includes(c.id)} onChange={() => toggleList("cat", c.id)} label={c.name[lang]} />)}</Group>}
      <Group title={t("filters.price")}>
        <div className="flex items-center gap-2" dir="ltr">
          <label className="sr-only" htmlFor={`${pid}-min`}>{t("filters.min")}</label>
          <input id={`${pid}-min`} type="number" step="0.001" min={0} inputMode="decimal" placeholder={t("filters.min")} defaultValue={search.min} onBlur={(e) => setVal("min", e.target.value ? Number(e.target.value) : undefined)} className="field" />
          <span>–</span>
          <label className="sr-only" htmlFor={`${pid}-max`}>{t("filters.max")}</label>
          <input id={`${pid}-max`} type="number" step="0.001" min={0} inputMode="decimal" placeholder={t("filters.max")} defaultValue={search.max} onBlur={(e) => setVal("max", e.target.value ? Number(e.target.value) : undefined)} className="field" />
        </div>
      </Group>
      {sizes.length > 0 && <Group title={t("product.size")}><div className="flex flex-wrap gap-2" dir="ltr">{sizes.map((s) => <button key={s} type="button" aria-pressed={filters.sizes.includes(s)} onClick={() => toggleList("size", s)} className={`min-h-10 min-w-10 rounded border px-2 text-sm font-semibold ${filters.sizes.includes(s) ? "border-brand-500 bg-brand-50 text-brand-700" : "border-ink-300"}`}>{s}</button>)}</div></Group>}
      {colors.length > 0 && <Group title={t("product.color")}>{colors.map((c) => <Check key={c.name.en} checked={filters.colors.includes(c.name.en)} onChange={() => toggleList("color", c.name.en)} label={<><span className="size-4 rounded-sm border border-ink-300" style={{ background: c.hex }} />{c.name[lang]}</>} />)}</Group>}
      <Group title={t("filters.availability")}><Check checked={filters.inStock} onChange={() => setVal("inStock", filters.inStock ? undefined : 1)} label={t("filters.inStock")} /><Check checked={filters.sale} onChange={() => setVal("sale", filters.sale ? undefined : 1)} label={t("filters.onSale")} /></Group>
      <Group title={t("filters.rating")}>{[4, 3].map((n) => <label key={n} className="flex min-h-10 items-center gap-2 text-sm"><input type="radio" name="rating" checked={filters.minRating === n} onChange={() => setVal("rating", n)} className="size-5 accent-brand-500" />{t("filters.ratingUp", { n })}</label>)}</Group>
    </div>
  );
  const sortSelect = (
    <label className="flex items-center gap-2 text-sm"><span className="font-semibold">{t("search.sort")}</span>
      <select value={sort} onChange={(e) => setVal("sort", e.target.value === "relevance" ? undefined : e.target.value)} className="field min-h-11 w-auto">
        {SORTS.map((s) => <option key={s} value={s}>{t(`sort.${s}`)}</option>)}
      </select>
    </label>
  );

  return (
    <div className="container-x py-6 md:py-8">
      <h1 className="h1 mb-2">{title}</h1>
      {intro}
      <p className="mb-4 text-sm text-ink-600" aria-live="polite">{t("search.count", { count: list.length })}</p>
      <div className="lg:grid lg:grid-cols-[260px_minmax(0,1fr)] lg:gap-8">
        <aside className="hidden lg:block"><div className="sticky top-32 max-h-[calc(100vh-9rem)] overflow-y-auto"><h2 className="font-display text-xl font-extrabold">{t("search.filters")}</h2>{filterUi}</div></aside>
        <div>
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <div className="flex gap-2 lg:hidden">
              <button type="button" className="btn-secondary md:hidden" onClick={() => setSheet("filters")}><SlidersHorizontal className="size-4" />{t("search.filters")}</button>
              <button type="button" className="btn-secondary hidden md:inline-flex" onClick={() => setDrawer(true)}><SlidersHorizontal className="size-4" />{t("search.filters")}</button>
              <button type="button" className="btn-secondary md:hidden" onClick={() => setSheet("sort")}><ArrowUpDown className="size-4" />{t("search.sort")}</button>
            </div>
            <div className="ms-auto hidden md:block">{sortSelect}</div>
          </div>
          {chips.length > 0 && (
            <div className="mb-4 flex flex-wrap items-center gap-2">
              {chips.map((c) => <button key={c.label} type="button" onClick={c.clear} className="chip border-brand-200 bg-brand-50 text-brand-700">{c.label}<X className="size-3" aria-label={t("filters.remove")} /></button>)}
              <button type="button" onClick={clearAll} className="text-sm font-semibold text-brand-700 underline">{t("search.clear")}</button>
            </div>
          )}
          {list.length ? <ProductGrid products={list} /> : <Empty title={t("search.noResults")} action={chips.length ? <button className="btn-secondary" onClick={clearAll}>{t("search.clear")}</button> : undefined} />}
        </div>
      </div>
      <Panel open={sheet === "filters"} onOpenChange={(o) => setSheet(o ? "filters" : null)} side="bottom" title={t("search.filters")} footer={<button className="btn-primary w-full" onClick={() => setSheet(null)}>{t("filters.show", { count: list.length })}</button>}>{filterUi}</Panel>
      <Panel open={sheet === "sort"} onOpenChange={(o) => setSheet(o ? "sort" : null)} side="bottom" title={t("search.sort")}>
        <div className="p-2">{SORTS.map((s) => <button key={s} type="button" onClick={() => { setVal("sort", s === "relevance" ? undefined : s); setSheet(null); }} className={`flex min-h-12 w-full items-center px-3 text-start ${sort === s ? "font-bold text-brand-700" : ""}`}>{t(`sort.${s}`)}</button>)}</div>
      </Panel>
      <Panel open={drawer} onOpenChange={setDrawer} side="start" title={t("search.filters")} footer={<button className="btn-primary w-full" onClick={() => setDrawer(false)}>{t("filters.show", { count: list.length })}</button>}>{filterUi}</Panel>
    </div>
  );
}
