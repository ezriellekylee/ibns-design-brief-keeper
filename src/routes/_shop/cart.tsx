import { createFileRoute, Link } from "@tanstack/react-router";
import { useTranslation } from "react-i18next";
import { useCartView } from "@/hooks/use-shop";
import { CartLines } from "@/components/shop/CartLines";
import { PromoField, Totals } from "@/components/shop/CartSummary";
import { LoyaltyWidget } from "@/components/shop/LoyaltyWidget";
import { Recommended } from "@/components/shop/Sections";
import { Empty } from "@/components/shop/bits";
import { Price } from "@/components/shop/Price";
import { seo } from "@/lib/seo";
import { ItemFinder } from "@/components/shop/finder/ItemFinder";
import { OrganizeBar } from "@/components/shop/OrganizeBar";
import { organizeItems, parseOrganizeSearch } from "@/lib/selectors";
import { useSettings } from "@/store";

export const Route = createFileRoute("/_shop/cart")({ validateSearch: parseOrganizeSearch, head: () => seo("cart.title"), component: CartPage });

function CartPage() {
  const { t } = useTranslation();
  const { rows, totals } = useCartView();
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const low = useSettings((s) => s.lowStockThreshold);
  const shown = organizeItems(rows.map((r) => ({ r, price: r.unitPrice, stock: r.variant.stock, categoryId: r.product.categoryId })), { sort: search.sort ?? "saved", category: search.cat, stock: search.stock ?? "all" }, low).map((x) => x.r);
  return (
    <>
      <div className="container-x py-6 md:py-8">
        <h1 className="h1 mb-6">{t("cart.title")}</h1>
        {rows.length === 0 ? <Empty title={t("cart.empty")} action={<Link to="/" className="btn-primary">{t("cart.continue")}</Link>} /> : (
          <div className="grid gap-6 lg:grid-cols-[2fr_1fr]">
            <div>
              <ItemFinder items={[...new Map(rows.map((r) => [r.product.id, { p: r.product, price: r.unitPrice, stock: r.variant.stock }])).values()]} />
              <OrganizeBar value={search} onChange={(v) => navigate({ search: v, replace: true })} categoryIds={[...new Set(rows.map((r) => r.product.categoryId))]} shown={shown.length} total={rows.length} />
              {shown.length === 0 ? <Empty title={t("organize.noMatch")} action={<button type="button" className="btn-primary" onClick={() => navigate({ search: {}, replace: true })}>{t("organize.reset")}</button>} /> : <div className="card-flat px-4"><CartLines rows={shown} /></div>}
            </div>
            <aside className="space-y-4 lg:sticky lg:top-36 lg:self-start">
              <div className="card-flat space-y-4 p-4"><PromoField /><Totals showPoints /><Link to="/checkout" className="btn-primary hidden w-full md:flex">{t("cart.checkout")}</Link></div>
              <LoyaltyWidget compact redirect="/cart" />
            </aside>
          </div>
        )}
      </div>
      {rows.length > 0 && (
        <div className="fixed inset-x-0 bottom-[calc(3.5rem+env(safe-area-inset-bottom))] z-30 flex items-center gap-3 border-t border-ink-200 bg-white p-3 md:hidden">
          <div><p className="text-xs text-ink-600">{t("cart.total")}</p><Price amount={totals.total} className="font-bold" /></div>
          <Link to="/checkout" className="btn-primary flex-1">{t("cart.checkout")}</Link>
        </div>
      )}
      <Recommended />
    </>
  );
}
