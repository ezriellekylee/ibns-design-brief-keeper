import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Plus } from "lucide-react";
import { useCatalog, useSettings } from "@/store";
import { can, canSee } from "@/auth/rbac";
import { Guard, PageHeader, DataTable, Tabs, useStaffRole } from "@/components/admin/ui";
import { Price } from "@/components/shop/Price";
import { StockChip } from "@/components/shop/bits";
import { isNew, stockStatus, totalStock } from "@/lib/selectors";
import { useLang, useNow } from "@/hooks/use-shop";
import type { Category, Product } from "@/types";

export const Route = createFileRoute("/admin/products/")({ component: () => <Guard module="productsStock"><ProductsAdmin /></Guard> });

function ProductsAdmin() {
  const { t } = useTranslation();
  const lang = useLang();
  const role = useStaffRole();
  const now = useNow();
  const { products, categories, setVariantStock, updateCategory } = useCatalog();
  const { lowStockThreshold: low, newArrivalWindowDays: win } = useSettings();
  const [tab, setTab] = useState<"products" | "categories">("products");
  const [q, setQ] = useState("");
  const editStock = can(role, "productsStock", "editStockPrice");
  const showCats = canSee(role, "featuredCategories");
  const rows = products.filter((p) => !q || p.name.en.toLowerCase().includes(q.toLowerCase()) || p.name.ar.includes(q));
  return (
    <div>
      <PageHeader title={t("admin.products")} module="productsStock" actions={can(role, "productsStock", "create") && <Link to="/admin/products/new" className="btn-primary"><Plus className="size-4" />{t("admin.addProduct")}</Link>} />
      {showCats && <Tabs tabs={[{ key: "products", label: t("admin.products") }, { key: "categories", label: t("admin.featuredCategories") }]} value={tab} onChange={setTab} />}
      {tab === "products" ? (
        <>
          <label className="mb-4 block max-w-sm"><span className="sr-only">{t("admin.search")}</span><input className="field" placeholder={t("admin.search")} value={q} onChange={(e) => setQ(e.target.value)} /></label>
          <DataTable<Product> rows={rows} rowKey={(p) => p.id} empty={t("admin.empty")} cols={[
            { key: "img", label: "", cell: (p) => <img src={p.images[0]} alt="" className="size-12 rounded object-cover" /> },
            { key: "name", label: t("admin.name"), cell: (p) => <Link to="/admin/products/$id" params={{ id: p.id }} className="font-semibold text-brand-700 underline"><span className="block">{p.name.ar}</span><span className="block text-xs" lang="en">{p.name.en}</span></Link> },
            { key: "cat", label: t("filters.category"), cell: (p) => categories.find((c) => c.id === p.categoryId)?.name[lang] },
            { key: "tags", label: t("admin.tags"), cell: (p) => <span className="text-xs">{p.tags.join(", ")}</span> },
            { key: "price", label: t("admin.price"), cell: (p) => <Price amount={p.price} /> },
            { key: "stock", label: t("admin.totalStock"), cell: (p) => totalStock(p) },
            { key: "var", label: t("admin.variantStock"), cell: (p) => (
              <details><summary className="cursor-pointer text-sm text-brand-700">{t("admin.variants", { n: p.variants.length })}</summary>
                <ul className="mt-1 space-y-1">{p.variants.map((v) => (
                  <li key={v.id} className="flex items-center gap-2 text-xs"><bdi dir="ltr" className="w-28 truncate">{[v.size, v.color?.name.en].filter(Boolean).join(" / ") || v.sku}</bdi>
                    {editStock ? <input type="number" min={0} aria-label={`${t("admin.stock")} ${v.sku}`} value={v.stock} onChange={(e) => setVariantStock(p.id, v.id, Number(e.target.value))} className="field min-h-8 w-20 py-0.5" /> : <span>{v.stock}</span>}</li>
                ))}</ul></details>) },
            { key: "st", label: t("order.status"), cell: (p) => <div className="flex flex-wrap gap-1"><StockChip status={stockStatus(totalStock(p), low)} />{isNew(p, win, now) && <span className="badge-new"><span>{t("badge.new")}</span></span>}</div> },
          ]} />
        </>
      ) : (
        <DataTable<Category> rows={[...categories].sort((a, b) => a.order - b.order)} rowKey={(c) => c.id} empty={t("admin.empty")} cols={[
          { key: "n", label: t("admin.name"), cell: (c) => c.name[lang] },
          { key: "f", label: t("admin.featured"), cell: (c) => <label className="inline-flex items-center gap-2"><input type="checkbox" className="size-5 accent-brand-500" checked={c.featured} disabled={!can(role, "featuredCategories", "edit")} onChange={(e) => updateCategory(c.id, { featured: e.target.checked })} />{c.featured ? t("common.yes") : t("common.no")}</label> },
          { key: "o", label: t("admin.order"), cell: (c) => <input type="number" min={1} aria-label={t("admin.order")} className="field min-h-9 w-20" value={c.order} disabled={!can(role, "featuredCategories", "edit")} onChange={(e) => updateCategory(c.id, { order: Number(e.target.value) })} /> },
        ]} />
      )}
    </div>
  );
}
