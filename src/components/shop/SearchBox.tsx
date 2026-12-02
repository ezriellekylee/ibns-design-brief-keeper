import { useNavigate, Link } from "@tanstack/react-router";
import { Search, X } from "lucide-react";
import { useEffect, useId, useMemo, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { useCatalog } from "@/store";
import { useLang, useProductPrice } from "@/hooks/use-shop";
import { matches, searchProducts } from "@/lib/selectors";
import type { Product } from "@/types";
import { Price } from "./Price";

function SuggestionPrice({ p }: { p: Product }) {
  return <Price amount={useProductPrice(p)} className="text-sm font-semibold text-ink-700" />;
}

/** Predictive search: 2+ chars, 150 ms debounce, ↑↓ Enter Esc. */
export function SearchBox({ className = "" }: { className?: string }) {
  const { t } = useTranslation();
  const lang = useLang();
  const navigate = useNavigate();
  const products = useCatalog((s) => s.products);
  const categories = useCatalog((s) => s.categories);
  const [q, setQ] = useState("");
  const [dq, setDq] = useState("");
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const listId = useId();
  const wrap = useRef<HTMLDivElement>(null);

  useEffect(() => { const h = setTimeout(() => setDq(q), 150); return () => clearTimeout(h); }, [q]);
  useEffect(() => {
    const close = (e: MouseEvent) => { if (wrap.current && !wrap.current.contains(e.target as Node)) setOpen(false); };
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, []);

  const results = useMemo(() => {
    if (dq.trim().length < 2) return { prods: [], cats: [] };
    return {
      prods: searchProducts(dq, products, categories).slice(0, 5),
      cats: categories.filter((c) => matches(dq, c.name.ar, c.name.en)).slice(0, 3),
    };
  }, [dq, products, categories]);
  type Item = { key: string; go: () => void };
  const items: Item[] = [
    ...results.prods.map((p) => ({ key: p.id, go: () => navigate({ to: "/product/$slug", params: { slug: p.slug } }) })),
    ...results.cats.map((c) => ({ key: c.id, go: () => navigate({ to: "/category/$slug", params: { slug: c.slug } }) })),
    { key: "all", go: () => navigate({ to: "/search", search: { q } }) },
  ];
  const show = open && dq.trim().length >= 2;

  const finish = (fn: () => void) => { fn(); setOpen(false); setActive(-1); };
  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") { e.preventDefault(); setOpen(true); setActive((a) => Math.min(items.length - 1, a + 1)); }
    else if (e.key === "ArrowUp") { e.preventDefault(); setActive((a) => Math.max(-1, a - 1)); }
    else if (e.key === "Escape") { setOpen(false); setActive(-1); }
    else if (e.key === "Enter") {
      e.preventDefault();
      const it = items[active];
      if (it) finish(it.go);
      else if (q.trim()) finish(() => navigate({ to: "/search", search: { q } }));
    }
  };
  const optCls = (i: number) => `flex min-h-11 w-full items-center gap-3 px-3 py-2 text-start ${active === i ? "bg-brand-50" : "hover:bg-ink-50"}`;

  return (
    <div ref={wrap} className={`relative ${className}`}>
      <label className="sr-only" htmlFor={`${listId}-in`}>{t("search.placeholder")}</label>
      <div className="flex min-h-11 items-center gap-2 rounded border border-ink-300 bg-white px-3 focus-within:border-brand-500">
        <Search className="size-5 shrink-0 text-ink-500" aria-hidden />
        <input
          id={`${listId}-in`} type="search" value={q} role="combobox" aria-expanded={show} aria-controls={listId} aria-autocomplete="list"
          aria-activedescendant={active >= 0 ? `${listId}-${active}` : undefined}
          placeholder={t("search.placeholder")} autoComplete="off"
          onChange={(e) => { setQ(e.target.value); setOpen(true); setActive(-1); }} onFocus={() => setOpen(true)} onKeyDown={onKey}
          className="min-w-0 flex-1 bg-transparent py-2 text-base outline-hidden placeholder:text-ink-400"
        />
        {q && <button type="button" onClick={() => { setQ(""); setDq(""); }} aria-label={t("search.clear")} className="text-ink-500"><X className="size-4" /></button>}
      </div>
      {show && (
        <div id={listId} role="listbox" className="absolute inset-x-0 top-full z-40 mt-1 max-h-[70vh] overflow-y-auto rounded-lg border border-ink-200 bg-white py-2 shadow-lift">
          {results.prods.length === 0 && results.cats.length === 0 && <p className="px-3 py-2 text-sm text-ink-500">{t("search.noResults")}</p>}
          {results.prods.length > 0 && <p className="px-3 pb-1 text-xs font-bold uppercase text-ink-500">{t("search.products")}</p>}
          {results.prods.map((p, i) => (
            <div key={p.id} id={`${listId}-${i}`} role="option" aria-selected={active === i}>
              <Link to="/product/$slug" params={{ slug: p.slug }} onClick={() => setOpen(false)} className={optCls(i)}>
                <img src={p.images[0]} alt="" className="size-10 shrink-0 rounded object-cover" />
                <span className="min-w-0 flex-1 truncate text-sm font-medium">{p.name[lang]}</span>
                <SuggestionPrice p={p} />
              </Link>
            </div>
          ))}
          {results.cats.length > 0 && <p className="px-3 pb-1 pt-2 text-xs font-bold uppercase text-ink-500">{t("search.categories")}</p>}
          {results.cats.map((c, j) => {
            const i = results.prods.length + j;
            return (
              <div key={c.id} id={`${listId}-${i}`} role="option" aria-selected={active === i}>
                <Link to="/category/$slug" params={{ slug: c.slug }} onClick={() => setOpen(false)} className={optCls(i)}>{c.name[lang]}</Link>
              </div>
            );
          })}
          <div id={`${listId}-${items.length - 1}`} role="option" aria-selected={active === items.length - 1} className="mt-1 border-t border-ink-200">
            <Link to="/search" search={{ q }} onClick={() => setOpen(false)} className={`${optCls(items.length - 1)} font-semibold text-brand-700`}>{t("search.seeAll")}</Link>
          </div>
        </div>
      )}
    </div>
  );
}
