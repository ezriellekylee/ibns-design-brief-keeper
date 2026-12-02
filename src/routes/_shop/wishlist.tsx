import { createFileRoute, Link } from "@tanstack/react-router";
import { useTranslation } from "react-i18next";
import { useCatalog, useSession, useWishlist } from "@/store";
import { GUEST } from "@/store/wishlist";
import { ProductCard } from "@/components/shop/ProductCard";
import { Empty } from "@/components/shop/bits";
import { useWishlistIds } from "@/components/shop/wishlist/Wishlist";
import { toggleWishlist } from "@/lib/shop-actions";
import { useLang } from "@/hooks/use-shop";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/_shop/wishlist")({
  head: () => seo("wishlist.title"),
  component: WishlistPage,
});

function WishlistPage() {
  const { t } = useTranslation();
  const lang = useLang();
  const ids = useWishlistIds();
  const products = useCatalog((s) => s.products);
  const owner = useSession((s) => s.customerId) ?? GUEST;
  const setList = useWishlist((s) => s.set);
  const items = ids.map((id) => products.find((p) => p.id === id)).filter((p) => p !== undefined);
  return (
    <div className="container-x py-6 md:py-10">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
        <div><h1 className="h1">{t("wishlist.title")}</h1><p className="text-sm text-ink-600">{t("wishlist.count", { count: items.length })}</p></div>
        {items.length > 0 && <button type="button" className="btn-ghost" onClick={() => setList(owner, [])}>{t("wishlist.clear")}</button>}
      </div>
      {items.length === 0 ? (
        <Empty title={t("wishlist.empty")} action={<Link to="/collections/new" className="btn-primary">{t("wishlist.browse")}</Link>} />
      ) : (
        <ul className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4 lg:grid-cols-4">
          {items.map((p, i) => (
            <li key={p.id} className="flex flex-col gap-2">
              <ProductCard p={p} eager={i < 4} />
              <button type="button" className="text-sm font-semibold text-ink-600 underline-offset-2 hover:text-brand-700 hover:underline" onClick={() => toggleWishlist(p.id)} aria-label={t("wishlist.removeNamed", { name: p.name[lang] })}>{t("wishlist.remove")}</button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
