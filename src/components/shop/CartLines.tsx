import { Link } from "@tanstack/react-router";
import { Trash2 } from "lucide-react";
import { useTranslation } from "react-i18next";
import { useCart } from "@/store";
import { useCartView, useLang, type CartRow } from "@/hooks/use-shop";
import { Price } from "./Price";
import { QtyStepper } from "./VariantPicker";

export function CartLines({ onNavigate, rows: given }: { onNavigate?: () => void; rows?: CartRow[] | undefined }) {
  const { t } = useTranslation();
  const lang = useLang();
  const view = useCartView();
  const rows = given ?? view.rows;
  const { setQty, remove } = useCart();
  return (
    <ul className="divide-y divide-ink-200">
      {rows.map((r) => (
        <li key={r.variantId} className="flex gap-3 py-3">
          <Link to="/product/$slug" params={{ slug: r.product.slug }} onClick={onNavigate} className="shrink-0" tabIndex={-1} aria-hidden="true"><img src={r.product.images[0]} alt="" className="size-20 rounded object-cover" /></Link>
          <div className="min-w-0 flex-1 space-y-1">
            <Link to="/product/$slug" params={{ slug: r.product.slug }} onClick={onNavigate} className="line-clamp-2 text-sm font-semibold">{r.product.name[lang]}</Link>
            <p className="text-xs text-ink-500">{[r.variant.size && `${t("product.size")}: ${r.variant.size}`, r.variant.color?.name[lang]].filter(Boolean).join(" · ")}</p>
            <Price amount={r.unitPrice} className="text-sm text-ink-600" />
            <div className="flex items-center justify-between gap-2">
              <QtyStepper value={r.qty} max={r.variant.stock} onChange={(n) => setQty(r.variantId, n, r.variant.stock)} />
              <button type="button" onClick={() => remove(r.variantId)} className="btn-ghost text-brand-700" aria-label={`${t("cart.remove")} ${r.product.name[lang]}`}><Trash2 className="size-4" /></button>
            </div>
          </div>
          <Price amount={r.lineTotal} className="text-sm font-bold" />
        </li>
      ))}
    </ul>
  );
}
