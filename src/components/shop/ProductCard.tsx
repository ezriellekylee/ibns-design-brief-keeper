import { Link } from "@tanstack/react-router";
import { Plus } from "lucide-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { useCatalog, usePromotions, useSettings } from "@/store";
import { useLang, useNow } from "@/hooks/use-shop";
import { bestSellerRank, isNew, percentOffFor, salePrice, stockStatus, totalStock } from "@/lib/selectors";
import { formatNumber } from "@/lib/format";
import { imgSrcSet } from "@/lib/img";
import { cardSpec, specValue } from "@/lib/specs";
import { addToCart, type WishlistSource } from "@/lib/shop-actions";
import type { Product } from "@/types";
import { PriceBlock } from "./Price";
import { Stars, StockChip } from "./bits";
import { VariantPicker } from "./VariantPicker";
import { WishlistButton } from "./wishlist/Wishlist";

export function ProductBadges({ p }: { p: Product }) {
  const { t } = useTranslation();
  const lang = useLang();
  const now = useNow();
  const markdowns = usePromotions((s) => s.markdowns);
  const products = useCatalog((s) => s.products);
  const windowDays = useSettings((s) => s.newArrivalWindowDays);
  const off = percentOffFor(p, markdowns, now);
  const rank = bestSellerRank(products, p.id);
  return (
    <div className="flex flex-wrap gap-1.5">
      {off > 0 && <span className="badge-sale"><span>{t("badge.off", { percent: formatNumber(off, lang) })}</span></span>}
      {isNew(p, windowDays, now) && <span className="badge-new"><span>{t("badge.new")}</span></span>}
      {rank && <span className="badge-rank"><span>#{formatNumber(rank, lang)}</span></span>}
    </div>
  );
}

export function ProductCard({ p, eager = false, onAdded, wishlistSource }: { p: Product; eager?: boolean; onAdded?: (() => void) | undefined; wishlistSource?: WishlistSource | undefined }) {
  const { t } = useTranslation();
  const lang = useLang();
  const now = useNow();
  const markdowns = usePromotions((s) => s.markdowns);
  const low = useSettings((s) => s.lowStockThreshold);
  const [picking, setPicking] = useState(false);
  const stock = totalStock(p);
  const status = stockStatus(stock, low);
  const sale = salePrice(p, markdowns, now);
  const spec = cardSpec(p);

  const quickAdd = () => {
    const only = p.variants.length === 1 ? p.variants[0] : undefined;
    if (only) { if (addToCart(p.id, only.id, 1)) onAdded?.(); }
    else setPicking(true);
  };

  return (
    <article className="group relative flex h-full flex-col overflow-hidden card-flat transition duration-200 ease-out lg:hover:-translate-y-0.5 lg:hover:shadow-lift lg:hover:border-b-brand-500 lg:hover:border-b-2">
      <Link to="/product/$slug" params={{ slug: p.slug }} className="relative block aspect-square overflow-hidden bg-ink-100">
        <img src={p.images[0]} srcSet={imgSrcSet(p.images[0])} sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw" alt={p.name[lang]} loading={eager ? "eager" : "lazy"} width={800} height={800} className="size-full object-cover transition duration-500 ease-out lg:group-hover:scale-110" />
        <div className="absolute start-2 top-2"><ProductBadges p={p} /></div>
      </Link>
      <WishlistButton productId={p.id} name={p.name[lang]} source={wishlistSource} className="absolute end-2 top-2" />
      <div className="flex flex-1 flex-col gap-1.5 p-3">
        <Link to="/product/$slug" params={{ slug: p.slug }} className="line-clamp-2 min-h-[2.75em] text-sm font-semibold text-ink-900 hover:text-brand-700 md:text-base">
          {p.name[lang]}
        </Link>
        {spec && <span className="text-xs text-ink-600">{(["height", "length", "depth", "capacity"] as string[]).includes(spec.kind) && `${t(`product.spec.${spec.kind}`)} `}<bdi dir="ltr">{specValue(spec, lang)}</bdi></span>}
        {p.ratingCount > 0 && <Stars value={p.ratingAvg} count={p.ratingCount} />}
        <div className="mt-auto flex flex-wrap items-end justify-between gap-x-2 gap-y-1">
          <div className="flex flex-col gap-1">
            <PriceBlock price={p.price} sale={sale} />
            {status !== "in" && <StockChip status={status} />}
          </div>
          <button
            type="button"
            onClick={quickAdd}
            disabled={status === "out"}
            aria-label={t("product.quickAdd", { name: p.name[lang] })}
            className="inline-flex size-9 shrink-0 items-center md:size-11 justify-center rounded bg-brand-gradient text-white transition disabled:opacity-40 lg:opacity-0 lg:group-hover:opacity-100 lg:focus-visible:opacity-100 lg:group-focus-within:opacity-100"
          >
            <Plus className="size-5" />
          </button>
        </div>
      </div>
      {picking && <VariantPicker product={p} open={picking} onOpenChange={setPicking} onAdded={onAdded} />}
    </article>
  );
}
