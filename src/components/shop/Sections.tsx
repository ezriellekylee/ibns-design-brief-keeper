import { Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import * as D from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import { useCart, useCatalog, usePromotions, useReviews } from "@/store";
import { useLang, useNow, useRecentlyViewedIds } from "@/hooks/use-shop";
import { bestSellers, newArrivals, recommend, saleProducts } from "@/lib/selectors";
import { clearRecentlyViewed } from "@/lib/shop-actions";
import type { Review } from "@/types";
import { ProductRail } from "./ProductRail";
import { Section, SectionHeader, Stars } from "./bits";
import { LoyaltyWidget } from "./LoyaltyWidget";

export function FeaturedCategories() {
  const { t } = useTranslation();
  const lang = useLang();
  const cats = useCatalog((s) => s.categories).filter((c) => c.featured).sort((a, b) => a.order - b.order);
  return (
    <Section labelledBy="s-cat">
      <SectionHeader id="s-cat" title={t("sections.featuredCategories")} />
      <ul className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4 lg:grid-cols-4">
        {cats.map((c, i) => (
          <li key={c.id} className="group card-flat overflow-hidden transition hover:shadow-lift">
            <Link to="/category/$slug" params={{ slug: c.slug }} className="relative block aspect-[3/4] overflow-hidden bg-ink-100 md:aspect-[4/5]">
              <img src={c.image} alt="" loading={i < 4 ? "eager" : "lazy"} width={800} height={600} className="size-full object-cover transition duration-700 group-hover:scale-110" />
              <span className="absolute inset-x-0 bottom-0 flex flex-col items-start gap-2 bg-linear-to-t from-ink-900/90 via-ink-900/40 to-transparent p-3 pt-16 text-white md:p-4">
                <span className="font-display text-lg font-extrabold md:text-2xl">{c.name[lang]}</span>
                <span className="inline-flex items-center rounded bg-brand-gradient px-3 py-1 text-xs font-bold transition group-hover:px-4">{t("home.tiles.explore")}</span>
              </span>
            </Link>
            <div className="flex flex-wrap gap-1.5 p-2">
              {c.quickFilters.slice(0, 3).map((f) => (
                <Link key={f.query} to="/category/$slug" params={{ slug: c.slug }} search={Object.fromEntries(new URLSearchParams(f.query))} className="chip hover:border-brand-500 hover:text-brand-700">{f.label[lang]}</Link>
              ))}
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}

export function SaleDeals() {
  const { t } = useTranslation();
  const products = useCatalog((s) => s.products);
  const md = usePromotions((s) => s.markdowns);
  const now = useNow();
  const list = useMemo(() => saleProducts(products, md, now), [products, md, now]);
  if (!list.length) return null;
  return <Section labelledBy="s-sale"><SectionHeader id="s-sale" title={t("sections.saleDeals")} viewAll="/collections/sale" /><ProductRail products={list.slice(0, 12)} label={t("sections.saleDeals")} /></Section>;
}

export function BestSelling() {
  const { t } = useTranslation();
  const products = useCatalog((s) => s.products);
  return <Section labelledBy="s-best"><SectionHeader id="s-best" title={t("sections.bestSelling")} viewAll="/collections/best-sellers" /><ProductRail products={bestSellers(products).slice(0, 10)} label={t("sections.bestSelling")} /></Section>;
}

export function NewArrivals() {
  const { t } = useTranslation();
  const products = useCatalog((s) => s.products);
  return <Section labelledBy="s-new"><SectionHeader id="s-new" title={t("sections.newArrivals")} viewAll="/collections/new" /><ProductRail products={newArrivals(products).slice(0, 10)} label={t("sections.newArrivals")} /></Section>;
}

export function Recommended({ excludeId }: { excludeId?: string }) {
  const { t } = useTranslation();
  const products = useCatalog((s) => s.products);
  const viewed = useRecentlyViewedIds();
  const cartIds = useCart((s) => s.lines.map((l) => l.productId).join(","));
  const list = useMemo(() => recommend(products, { viewedIds: viewed, cartIds: cartIds ? cartIds.split(",") : [], ...(excludeId ? { excludeId } : {}) }), [products, viewed, cartIds, excludeId]);
  if (!list.length) return null;
  return <Section labelledBy="s-rec"><SectionHeader id="s-rec" title={t("sections.recommended")} /><ProductRail products={list} label={t("sections.recommended")} /></Section>;
}

export function RecentlyViewed({ excludeId }: { excludeId?: string }) {
  const { t } = useTranslation();
  const products = useCatalog((s) => s.products);
  const ids = useRecentlyViewedIds();
  const list = ids.filter((id) => id !== excludeId).map((id) => products.find((p) => p.id === id)).filter((p): p is NonNullable<typeof p> => !!p);
  if (!list.length) return null;
  return (
    <Section labelledBy="s-rv">
      <div className="flex items-start justify-between gap-4">
        <SectionHeader id="s-rv" title={t("sections.recentlyViewed")} />
        <button type="button" onClick={clearRecentlyViewed} className="btn-ghost text-sm text-brand-700">{t("sections.clearHistory")}</button>
      </div>
      <ProductRail products={list} label={t("sections.recentlyViewed")} />
    </Section>
  );
}

export function ReviewCard({ r }: { r: Review }) {
  const { t } = useTranslation();
  const lang = useLang();
  const [photo, setPhoto] = useState<string | null>(null);
  const product = useCatalog((s) => s.products.find((p) => p.id === r.productId));
  return (
    <article className="card-flat flex h-full flex-col gap-2 p-4">
      <Stars value={r.rating} />
      <p lang={r.lang} className="flex-1 text-sm text-ink-700">{r.body}</p>
      {r.photos.length > 0 && (
        <div className="flex gap-2">
          {r.photos.map((ph) => (
            <button key={ph} type="button" onClick={() => setPhoto(ph)} aria-label={t("reviews.openPhoto")}><img src={ph} alt="" loading="lazy" className="size-14 rounded object-cover" /></button>
          ))}
        </div>
      )}
      <div className="flex flex-wrap items-center gap-2 text-sm">
        <span className="font-semibold">{r.customerName}</span>
        {r.verifiedBuyer && <span className="badge-verified">✓ {t("badge.verified")}</span>}
      </div>
      {product && <Link to="/product/$slug" params={{ slug: product.slug }} className="text-xs text-brand-700 hover:underline">{product.name[lang]}</Link>}
      <D.Root open={!!photo} onOpenChange={(o) => !o && setPhoto(null)}>
        <D.Portal>
          <D.Overlay className="fixed inset-0 z-50 bg-ink-900/80" />
          <D.Content aria-describedby={undefined} className="fixed inset-4 z-50 m-auto flex max-h-[90vh] max-w-2xl items-center justify-center">
            <D.Title className="sr-only">{t("reviews.photo")}</D.Title>
            {photo && <img src={photo} alt="" className="max-h-full rounded-lg bg-white" />}
            <D.Close className="btn-ghost absolute end-2 top-2 bg-white" aria-label={t("common.close")}><X className="size-5" /></D.Close>
          </D.Content>
        </D.Portal>
      </D.Root>
    </article>
  );
}

export function FeaturedReviews() {
  const { t } = useTranslation();
  const reviews = useReviews((s) => s.reviews).filter((r) => r.status === "approved" && r.featured);
  if (!reviews.length) return null;
  return (
    <Section labelledBy="s-rev">
      <SectionHeader id="s-rev" title={t("sections.reviews")} />
      <ul className="no-scrollbar -mx-4 flex snap-x gap-3 overflow-x-auto px-4 md:mx-0 md:grid md:grid-cols-3 md:px-0 lg:grid-cols-3">
        {reviews.map((r) => <li key={r.id} className="w-[80%] shrink-0 snap-start md:w-auto"><ReviewCard r={r} /></li>)}
      </ul>
    </Section>
  );
}

export function LoyaltySection() {
  const { t } = useTranslation();
  return <Section labelledBy="s-loy"><SectionHeader id="s-loy" title={t("sections.loyalty")} /><div className="max-w-3xl"><LoyaltyWidget /></div></Section>;
}
