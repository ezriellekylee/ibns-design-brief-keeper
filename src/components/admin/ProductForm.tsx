import { useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { toast } from "sonner";
import { Plus, Trash2 } from "lucide-react";
import { useCatalog } from "@/store";
import { uid } from "@/store/persist";
import { can } from "@/auth/rbac";
import { useLang } from "@/hooks/use-shop";
import type { Product, Variant } from "@/types";
import { MoneyInput, useStaffRole } from "./ui";

export function ProductForm({ initial }: { initial?: Product }) {
  const { t } = useTranslation();
  const lang = useLang();
  const role = useStaffRole();
  const navigate = useNavigate();
  const { categories, upsertProduct, deleteProduct } = useCatalog();
  const [p, setP] = useState<Product>(initial ?? { id: uid("p"), slug: "", name: { ar: "", en: "" }, description: { ar: "", en: "" }, categoryId: categories[0]?.id ?? "", tags: [], images: [""], price: 0, variants: [{ id: uid("v"), sku: "", stock: 0 }], createdAt: "", unitsSold: 0, ratingAvg: 0, ratingCount: 0 });
  const isNewP = !initial;
  const full = can(role, "productsStock", isNewP ? "create" : "editStockPrice");
  const desc = can(role, "productsStock", "editDescriptionsTags");
  const readOnly = !full && !desc;
  const setVar = (i: number, patch: Partial<Variant>) => setP({ ...p, variants: p.variants.map((v, j) => (j === i ? { ...v, ...patch } : v)) });
  const save = (e: React.FormEvent) => {
    e.preventDefault();
    const slug = p.slug || p.name.en.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "") || p.id;
    const out: Product = { ...p, slug, images: p.images.filter(Boolean).length ? p.images.filter(Boolean) : ["/img/c/fitness.svg"], variants: p.variants.map((v) => ({ ...v, sku: v.sku || `IBN-${v.id.toUpperCase()}` })) };
    if (isNewP) out.createdAt = new Date().toISOString(); // auto-tag New
    upsertProduct(out);
    toast.success(t("admin.saved"));
    void navigate({ to: "/admin/products" });
  };
  const L = ({ htmlFor, children }: { htmlFor: string; children: React.ReactNode }) => <label htmlFor={htmlFor} className="label">{children}</label>;
  return (
    <form onSubmit={save} className="space-y-6">
      <fieldset className="card-flat grid gap-4 p-4 md:grid-cols-2" disabled={readOnly}>
        <legend className="px-1 font-bold">{t("admin.details")}</legend>
        <div><L htmlFor="na">{t("admin.nameAr")}</L><input id="na" dir="rtl" lang="ar" required className="field" readOnly={!full} value={p.name.ar} onChange={(e) => setP({ ...p, name: { ...p.name, ar: e.target.value } })} /></div>
        <div><L htmlFor="ne">{t("admin.nameEn")}</L><input id="ne" dir="ltr" lang="en" required className="field" readOnly={!full} value={p.name.en} onChange={(e) => setP({ ...p, name: { ...p.name, en: e.target.value } })} /></div>
        <div><L htmlFor="da">{t("admin.descAr")}</L><textarea id="da" dir="rtl" lang="ar" className="field min-h-24" readOnly={!desc} value={p.description.ar} onChange={(e) => setP({ ...p, description: { ...p.description, ar: e.target.value } })} /></div>
        <div><L htmlFor="de">{t("admin.descEn")}</L><textarea id="de" dir="ltr" lang="en" className="field min-h-24" readOnly={!desc} value={p.description.en} onChange={(e) => setP({ ...p, description: { ...p.description, en: e.target.value } })} /></div>
        <div><L htmlFor="tg">{t("admin.tags")}</L><input id="tg" dir="ltr" className="field" readOnly={!desc} value={p.tags.join(", ")} onChange={(e) => setP({ ...p, tags: e.target.value.split(",").map((x) => x.trim()).filter(Boolean) })} /></div>
        {full && <>
          <div><L htmlFor="ct">{t("filters.category")}</L><select id="ct" className="field" value={p.categoryId} onChange={(e) => setP({ ...p, categoryId: e.target.value })}>{categories.map((c) => <option key={c.id} value={c.id}>{c.name[lang]}</option>)}</select></div>
          <div><L htmlFor="pr">{t("admin.price")}</L><MoneyInput id="pr" value={p.price} onChange={(n) => setP({ ...p, price: n })} /></div>
          <div className="md:col-span-2"><L htmlFor="im">{t("admin.images")}</L><textarea id="im" dir="ltr" className="field min-h-20" value={p.images.join("\n")} onChange={(e) => setP({ ...p, images: e.target.value.split("\n") })} /></div>
        </>}
      </fieldset>
      {full && (
        <fieldset className="card-flat space-y-2 p-4">
          <legend className="px-1 font-bold">{t("admin.variantStock")}</legend>
          {p.variants.map((v, i) => (
            <div key={v.id} className="grid grid-cols-2 gap-2 md:grid-cols-[1fr_1fr_1fr_6rem_auto] md:items-end" dir="ltr">
              <div><label className="label" htmlFor={`sz${i}`}>{t("product.size")}</label><input id={`sz${i}`} className="field" value={v.size ?? ""} onChange={(e) => { const nv: Variant = { ...v }; if (e.target.value) nv.size = e.target.value; else delete nv.size; setP({ ...p, variants: p.variants.map((x, j) => (j === i ? nv : x)) }); }} /></div>
              <div><label className="label" htmlFor={`cl${i}`}>{t("product.color")}</label><input id={`cl${i}`} className="field" value={v.color?.name.en ?? ""} onChange={(e) => setVar(i, { color: { name: { en: e.target.value, ar: e.target.value }, hex: v.color?.hex ?? "#16161A" } })} /></div>
              <div><label className="label" htmlFor={`sk${i}`}>SKU</label><input id={`sk${i}`} className="field" value={v.sku} onChange={(e) => setVar(i, { sku: e.target.value })} /></div>
              <div><label className="label" htmlFor={`st${i}`}>{t("admin.stock")}</label><input id={`st${i}`} type="number" min={0} className="field" value={v.stock} onChange={(e) => setVar(i, { stock: Number(e.target.value) })} /></div>
              <button type="button" className="btn-ghost text-brand-700" aria-label={t("cart.remove")} disabled={p.variants.length <= 1} onClick={() => setP({ ...p, variants: p.variants.filter((_, j) => j !== i) })}><Trash2 className="size-4" /></button>
            </div>
          ))}
          <button type="button" className="btn-secondary" onClick={() => setP({ ...p, variants: [...p.variants, { id: uid("v"), sku: "", stock: 0 }] })}><Plus className="size-4" />{t("admin.addVariant")}</button>
        </fieldset>
      )}
      {!readOnly && <div className="flex flex-wrap gap-2">
        <button className="btn-primary">{t("common.save")}</button>
        {!isNewP && can(role, "productsStock", "delete") && <button type="button" className="btn-secondary" onClick={() => { deleteProduct(p.id); toast.success(t("admin.deleted")); void navigate({ to: "/admin/products" }); }}>{t("admin.delete")}</button>}
      </div>}
    </form>
  );
}
