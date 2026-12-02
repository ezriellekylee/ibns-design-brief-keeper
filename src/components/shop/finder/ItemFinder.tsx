import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useMutation } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";
import { Sparkles, X } from "lucide-react";
import { findItems, type FinderResult } from "@/lib/item-finder.functions";
import { useCatalog, useSettings } from "@/store";
import { useLang } from "@/hooks/use-shop";
import { Price } from "@/components/shop/Price";
import type { Product } from "@/types";

export type FinderItem = { p: Product; price: number; stock: number };

export function ItemFinder({ items }: { items: FinderItem[] }) {
  const { t } = useTranslation();
  const lang = useLang();
  const cats = useCatalog((s) => s.categories);
  const low = useSettings((s) => s.lowStockThreshold);
  const [q, setQ] = useState("");
  const run = useServerFn(findItems);
  const m = useMutation<FinderResult, Error, string>({
    mutationFn: (query) => run({ data: { query, lang, items: items.map(({ p, price, stock }) => ({
      id: p.id, name: `${p.name.en} / ${p.name.ar}`, category: ((c) => c ? `${c.name.en} / ${c.name.ar}` : "")(cats.find((c) => c.id === p.categoryId)),
      description: `${p.description.en.slice(0, 600)} / ${p.description.ar.slice(0, 600)}`, tags: p.tags.slice(0, 20), price, stock,
      availability: stock <= 0 ? "out" : stock <= low ? "low" : "in",
    })) } }),
  });
  const byId = new Map(items.map((i) => [i.p.id, i]));
  const res = m.data;
  return (
    <section className="card-flat mb-5 p-4" aria-labelledby="finder-h">
      <h2 id="finder-h" className="mb-1 flex items-center gap-2 font-bold"><Sparkles className="size-4 text-brand-700" aria-hidden />{t("finder.title")}</h2>
      <p className="mb-3 text-sm text-ink-600">{t("finder.hint")}</p>
      <form className="flex gap-2" onSubmit={(e) => { e.preventDefault(); if (q.trim().length >= 2) m.mutate(q.trim()); }}>
        <label htmlFor="finder-q" className="sr-only">{t("finder.label")}</label>
        <input id="finder-q" className="field min-w-0 flex-1" value={q} maxLength={300} onChange={(e) => setQ(e.target.value)} placeholder={t("finder.placeholder")} />
        <button type="submit" className="btn-primary shrink-0" disabled={m.isPending || q.trim().length < 2}>{m.isPending ? t("finder.searching") : t("finder.find")}</button>
      </form>
      <div aria-live="polite">
        {m.isError && <p className="mt-3 text-sm text-brand-700">{t("finder.error.failed")}</p>}
        {res?.error && <p className="mt-3 text-sm text-brand-700">{t(`finder.error.${res.error}`)}</p>}
        {res && !res.error && (res.matches.length === 0 ? <p className="mt-3 text-sm text-ink-600">{t("finder.none")}</p> : (
          <div className="mt-3">
            <div className="mb-2 flex items-center justify-between gap-2"><p className="text-sm font-semibold">{t("finder.found", { count: res.matches.length })}</p>
              <button type="button" className="btn-ghost text-sm" onClick={() => m.reset()}><X className="size-4" aria-hidden />{t("finder.clear")}</button></div>
            <ul className="space-y-2">
              {res.matches.map(({ id, reason }) => { const it = byId.get(id); if (!it) return null; return (
                <li key={id} className="grid grid-cols-[3rem_minmax(0,1fr)_auto] items-center gap-3 rounded-lg bg-ink-50 p-2">
                  <img src={it.p.images[0]} alt="" className="size-12 rounded object-cover" />
                  <div className="min-w-0"><Link to="/product/$slug" params={{ slug: it.p.slug }} className="block truncate font-semibold hover:text-brand-700">{it.p.name[lang]}</Link><p className="text-xs text-ink-600">{reason}</p></div>
                  <div className="text-end text-sm"><Price amount={it.price} /><p className="text-xs text-ink-600">{t(it.stock <= 0 ? "finder.out" : it.stock <= low ? "finder.low" : "finder.in")}</p></div>
                </li>); })}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
