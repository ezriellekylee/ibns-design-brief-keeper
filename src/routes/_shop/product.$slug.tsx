import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useMemo, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import * as D from "@radix-ui/react-dialog";
import { X, Truck } from "lucide-react";
import { useCatalog, useOrders, useReviews, useSettings } from "@/store";
import { PointsBalance } from "@/components/shop/PointsBalance";
import { useCustomer, useLang, useProductPrice } from "@/hooks/use-shop";
import { products as seedProducts } from "@/data/products";
import { isSpam, isVerifiedBuyer, ratingSummary, stockStatus } from "@/lib/selectors";
import { formatNumber } from "@/lib/format";
import { imgSrcSet } from "@/lib/img";
import { specValue } from "@/lib/specs";
import { addToCart, logProductView, submitReview } from "@/lib/shop-actions";
import { PriceBlock } from "@/components/shop/Price";
import { Stars, StockChip, Section, SectionHeader, Empty } from "@/components/shop/bits";
import { ProductBadges } from "@/components/shop/ProductCard";
import { QtyStepper, VariantSelectors, useVariantSelection } from "@/components/shop/VariantPicker";
import { Recommended, RecentlyViewed, ReviewCard } from "@/components/shop/Sections";
import type { Product } from "@/types";
import { seo } from "@/lib/seo";
import { WriteReview } from "@/components/shop/WriteReview";
import { WishlistButton } from "@/components/shop/wishlist/Wishlist";

export const Route = createFileRoute("/_shop/product/$slug")({
  loader: ({ params }) => { const p = seedProducts.find((x) => x.slug === params.slug); return p ? { name: p.name, desc: p.description } : { name: null, desc: null }; },
  head: ({ loaderData }) => loaderData?.name ? seo("meta.productTitle", "meta.productDesc", { name: loaderData.name.ar, desc: loaderData.desc?.ar ?? "" }) : { meta: [{ title: "IBN.S" }, { name: "robots", content: "noindex" }] },
  component: ProductPage,
  notFoundComponent: () => <div className="container-x py-16 text-center">404</div>,
  errorComponent: () => <div className="container-x py-16 text-center">Error</div>,
});

function Gallery({ p }: { p: Product }) {
  const { t } = useTranslation();
  const lang = useLang();
  const [i, setI] = useState(0);
  const [zoom, setZoom] = useState<{ x: number; y: number } | null>(null);
  const [full, setFull] = useState(false);
  const strip = useRef<HTMLDivElement>(null);
  const onScroll = () => { const el = strip.current; if (el) setI(Math.round(Math.abs(el.scrollLeft) / el.clientWidth)); };
  return (
    <div className="lg:flex lg:gap-3">
      <div className="hidden lg:flex lg:flex-col lg:gap-2">
        {p.images.map((src, k) => <button key={src} type="button" onClick={() => setI(k)} aria-label={t("product.image", { n: k + 1 })} aria-pressed={i === k} className={`size-20 overflow-hidden rounded border-2 ${i === k ? "border-brand-500" : "border-ink-200"}`}><img src={src} alt="" className="size-full object-cover" /></button>)}
      </div>
      {/* Mobile/Tablet: swipe strip with dots, tap for fullscreen */}
      <div className="lg:hidden">
        <div ref={strip} onScroll={onScroll} className="no-scrollbar -mx-4 flex snap-x snap-mandatory overflow-x-auto md:mx-0">
          {p.images.map((src, k) => <button key={src} type="button" aria-label={`${p.name[lang]} · ${t("product.image", { n: k + 1 })}`} onClick={() => { setI(k); setFull(true); }} className="aspect-square w-full shrink-0 snap-center bg-ink-100"><img src={src} srcSet={imgSrcSet(src)} sizes="(min-width: 768px) 55vw, 100vw" alt={k === 0 ? p.name[lang] : ""} loading={k === 0 ? "eager" : "lazy"} width={800} height={800} className="size-full object-cover" /></button>)}
        </div>
        <div className="mt-2 flex justify-center gap-1.5" aria-hidden>{p.images.map((s, k) => <span key={s} className={`h-1.5 w-5 -skew-x-[14deg] ${i === k ? "bg-brand-500" : "bg-ink-200"}`} />)}</div>
      </div>
      {/* Desktop: hover zoom */}
      <div className="relative hidden aspect-square flex-1 cursor-zoom-in overflow-hidden rounded border border-ink-200 bg-ink-100 lg:block"
        onMouseMove={(e) => { const r = e.currentTarget.getBoundingClientRect(); setZoom({ x: ((e.clientX - r.left) / r.width) * 100, y: ((e.clientY - r.top) / r.height) * 100 }); }}
        onMouseLeave={() => setZoom(null)}>
        <img src={p.images[i]} srcSet={imgSrcSet(p.images[i])} sizes="100vw" alt={p.name[lang]} width={800} height={800} fetchPriority="high" className="size-full object-cover transition-transform duration-200" style={zoom ? { transform: "scale(2)", transformOrigin: `${zoom.x}% ${zoom.y}%` } : undefined} />
      </div>
      <D.Root open={full} onOpenChange={setFull}>
        <D.Portal><D.Overlay className="fixed inset-0 z-50 bg-ink-900/90" /><D.Content aria-describedby={undefined} className="fixed inset-0 z-50 flex items-center justify-center p-4"><D.Title className="sr-only">{p.name[lang]}</D.Title><img src={p.images[i]} alt={p.name[lang]} className="max-h-full max-w-full" /><D.Close className="btn-ghost absolute end-3 top-3 bg-white" aria-label={t("common.close")}><X className="size-5" /></D.Close></D.Content></D.Portal>
      </D.Root>
    </div>
  );
}

function Reviews({ p }: { p: Product }) {
  const { t } = useTranslation();
  const lang = useLang();
  const all = useReviews((s) => s.reviews).filter((r) => r.productId === p.id && r.status === "approved");
  const [star, setStar] = useState<number | null>(null);
  const [photos, setPhotos] = useState(false);
  const sum = ratingSummary(all);
  const list = all.filter((r) => (star ? r.rating === star : true) && (photos ? r.photos.length > 0 : true));
  return (
    <Section labelledBy="s-prev">
      <SectionHeader id="s-prev" title={t("sections.reviews")} />
      <div className={all.length ? "grid gap-6 lg:grid-cols-[280px_minmax(0,1fr)]" : "grid gap-6"}>
        {all.length > 0 && <div className="card-flat space-y-2 p-4">
          <p className="font-display text-4xl font-extrabold">{formatNumber(Number(sum.avg.toFixed(1)), lang)}</p>
          <Stars value={sum.avg} count={sum.count} />
          {[5, 4, 3, 2, 1].map((n) => (
            <button key={n} type="button" onClick={() => setStar(star === n ? null : n)} aria-pressed={star === n} className="flex w-full items-center gap-2 text-sm">
              <span className="w-4">{formatNumber(n, lang)}</span>
              <span className="h-2 flex-1 overflow-hidden rounded-sm bg-ink-100"><span className="block h-full bg-brand-500" style={{ width: `${sum.count ? ((sum.dist[n - 1] ?? 0) / sum.count) * 100 : 0}%` }} /></span>
              <span className="w-6 text-end text-ink-500">{formatNumber(sum.dist[n - 1] ?? 0, lang)}</span>
            </button>
          ))}
          <label className="flex min-h-10 items-center gap-2 text-sm"><input type="checkbox" checked={photos} onChange={() => setPhotos(!photos)} className="size-5 accent-brand-500" />{t("reviews.withPhotos")}</label>
        </div>}
        <div>
          <WriteReview p={p} />
          {list.length ? <ul className="grid gap-3 md:grid-cols-2">{list.map((r) => <li key={r.id}><ReviewCard r={r} /></li>)}</ul> : <Empty title={t("reviews.none")} />}
        </div>
      </div>
    </Section>
  );
}

function ProductPage() {
  const { slug } = Route.useParams();
  const { t } = useTranslation();
  const lang = useLang();
  const p = useCatalog((s) => s.products.find((x) => x.slug === slug));
  const cat = useCatalog((s) => s.categories.find((c) => c.id === p?.categoryId));
  useEffect(() => { if (p) logProductView(p.id); }, [p?.id]);
  if (!p) return <div className="container-x py-16"><Empty title={t("errors.notFoundTitle")} action={<Link to="/" className="btn-primary">{t("errors.goHome")}</Link>} /></div>;
  return <ProductDetail key={p.id} p={p} catName={cat ? cat.name[lang] : ""} catSlug={cat?.slug ?? ""} />;
}

function SpecTable({ p }: { p: Product }) {
  const { t } = useTranslation();
  const lang = useLang();
  const rows: [string, string][] = [
    ...(p.specs ?? []).map((s): [string, string] => [t(`product.spec.${s.kind}`), specValue(s, lang)]),
    ...(p.pieces ? [[t("product.pieces"), formatNumber(p.pieces, lang)] as [string, string]] : []),
    ...(p.code ? [[t("product.code"), p.code] as [string, string]] : []),
  ];
  if (!rows.length) return null;
  return (
    <div><h2 className="mb-1 font-display text-xl font-extrabold">{t("product.specs")}</h2>
      <dl className="divide-y divide-ink-200 border-y border-ink-200 text-sm">{rows.map(([k, v]) => <div key={k} className="flex justify-between gap-4 py-2"><dt className="text-ink-600">{k}</dt><dd className="font-semibold text-ink-900"><bdi dir="ltr">{v}</bdi></dd></div>)}</dl>
    </div>
  );
}

function ProductDetail({ p, catName, catSlug }: { p: Product; catName: string; catSlug: string }) {
  const { t } = useTranslation();
  const lang = useLang();
  const sel = useVariantSelection(p);
  const low = useSettings((s) => s.lowStockThreshold);
  const sale = useProductPrice(p);
  const [qty, setQty] = useState(1);
  const v = sel.variant;
  const status = stockStatus(v?.stock ?? 0, low);
  const max = Math.max(1, v?.stock ?? 1);
  const add = () => { if (v) addToCart(p.id, v.id, Math.min(qty, v.stock)); };
  const addBtn = <button type="button" onClick={add} disabled={!v || status === "out"} className="btn-primary w-full">{status === "out" ? t("stock.out") : t("product.addToCart")}</button>;
  const sku = useMemo(() => v?.sku, [v]);
  return (
    <>
      <div className="container-x py-4 md:py-8">
        <nav aria-label={t("common.breadcrumb")} className="mb-4 text-sm text-ink-600"><Link to="/" className="hover:text-brand-700">{t("nav.home")}</Link> / {catSlug && <Link to="/category/$slug" params={{ slug: catSlug }} className="hover:text-brand-700">{catName}</Link>}</nav>
        <div className="grid gap-6 md:grid-cols-[55fr_45fr] lg:grid-cols-[58fr_42fr] lg:gap-10">
          <Gallery p={p} />
          <div className="space-y-4 lg:sticky lg:top-36 lg:self-start">
            <ProductBadges p={p} />
            <h1 className="h1">{p.name[lang]}</h1>
            {p.ratingCount > 0 && <Stars value={p.ratingAvg} count={p.ratingCount} size={18} />}
            <PriceBlock price={p.price} sale={sale} size="lg" />
            <PointsBalance earnOn={sale * Math.min(qty, max)} />
            <VariantSelectors sel={sel} />
            <div className="flex flex-wrap items-center gap-3">{v && <StockChip status={status} />}{sku && <span className="text-xs text-ink-500">SKU: <bdi dir="ltr">{sku}</bdi></span>}</div>
            <div className="flex items-center gap-3"><span className="label mb-0">{t("product.quantity")}</span><QtyStepper value={Math.min(qty, max)} onChange={setQty} max={max} /></div>
            <div className="flex items-center gap-3"><div className="hidden flex-1 md:block">{addBtn}</div><WishlistButton productId={p.id} source="product_page" name={p.name[lang]} className="size-12 shrink-0 border border-ink-200" /></div>
            <p className="flex items-center gap-2 text-sm text-ink-600"><Truck className="size-4" />{t("product.shippingNote")}</p>
            {p.description[lang] && <div><h2 className="mb-1 font-display text-xl font-extrabold">{t("product.description")}</h2><p className="text-ink-700">{p.description[lang]}</p></div>}
            <SpecTable p={p} />
          </div>
        </div>
      </div>
      <Reviews p={p} />
      <Recommended excludeId={p.id} />
      <RecentlyViewed excludeId={p.id} />
      <div className="fixed inset-x-0 bottom-[calc(3.5rem+env(safe-area-inset-bottom))] z-30 flex items-center gap-3 border-t border-ink-200 bg-white p-3 md:hidden">
        <PriceBlock price={p.price} sale={sale} />
        <div className="flex-1">{addBtn}</div>
      </div>
    </>
  );
}
