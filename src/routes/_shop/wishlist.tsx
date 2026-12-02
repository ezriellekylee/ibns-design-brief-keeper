import { createFileRoute, Link } from "@tanstack/react-router";
import { useTranslation } from "react-i18next";
import { useCatalog, usePromotions, useSettings } from "@/store";
import { OrganizeBar } from "@/components/shop/OrganizeBar";
import { organizeItems, parseOrganizeSearch, salePrice, totalStock } from "@/lib/selectors";
import { useNow } from "@/hooks/use-shop";
import { ProductCard } from "@/components/shop/ProductCard";
import { Empty } from "@/components/shop/bits";
import { useWishlistIds } from "@/components/shop/wishlist/Wishlist";
import { clearWishlist, toggleWishlist, trackWishlistAddToCart } from "@/lib/shop-actions";
import { useLang } from "@/hooks/use-shop";
import { seo } from "@/lib/seo";
import { ItemFinder } from "@/components/shop/finder/ItemFinder";

export const Route = createFileRoute("/_shop/wishlist")({
  validateSearch: parseOrganizeSearch,
  head: () => seo("wishlist.title"),
  component: WishlistPage,
});

function WishlistPage() {
  const { t } = useTranslation();
  const lang = useLang();
  const ids = useWishlistIds();
  const products = useCatalog((s) => s.products);
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const markdowns = usePromotions((s) => s.markdowns);
  const low = useSettings((s) => s.lowStockThreshold);
  const now = useNow();
  const all = ids.map((id) => products.find((p) => p.id === id)).filter((p) => p !== undefined);
  const items = organizeItems(all.map((p) => ({ p, price: salePrice(p, markdowns, now), stock: totalStock(p), categoryId: p.categoryId })), { sort: search.sort ?? "saved", category: search.cat, stock: search.stock ?? "all" }, low).map((x) => x.p);
  return (
    <div className="container-x py-6 md:py-10">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
        <div><h1 className="h1">{t("wishlist.title")}</h1><p className="text-sm text-ink-600">{t("wishlist.count", { count: all.length })}</p></div>
        {all.length > 0 && <button type="button" className="btn-ghost" onClick={clearWishlist}>{t("wishlist.clear")}</button>}
      </div>
      {all.length > 0 && <ItemFinder items={all.map((p) => ({ p, price: salePrice(p, markdowns, now), stock: totalStock(p) }))} />}
      {all.length > 0 && <OrganizeBar value={search} onChange={(v) => navigate({ search: v, replace: true })} categoryIds={[...new Set(all.map((p) => p.categoryId))]} shown={items.length} total={all.length} />}
      {all.length > 0 && items.length === 0 ? (
        <Empty title={t("organize.noMatch")} action={<button type="button" className="btn-primary" onClick={() => navigate({ search: {}, replace: true })}>{t("organize.reset")}</button>} />
      ) : items.length === 0 ? (
        <Empty title={t("wishlist.empty")} action={<Link to="/collections/new" className="btn-primary">{t("wishlist.browse")}</Link>} />
      ) : (
        <ul className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4 lg:grid-cols-4">
          {items.map((p, i) => (
            <li key={p.id} className="flex flex-col gap-2">
              <ProductCard p={p} eager={i < 4} wishlistSource="wishlist_page" onAdded={() => trackWishlistAddToCart(p.id)} />
              <button type="button" className="text-sm font-semibold text-ink-600 underline-offset-2 hover:text-brand-700 hover:underline" onClick={() => toggleWishlist(p.id, "wishlist_page")} aria-label={t("wishlist.removeNamed", { name: p.name[lang] })}>{t("wishlist.remove")}</button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
