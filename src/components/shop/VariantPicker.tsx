import { useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { Minus, Plus } from "lucide-react";
import { useIsMobile } from "@/hooks/use-mobile";
import { useLang, useProductPrice } from "@/hooks/use-shop";
import { useSettings } from "@/store";
import { stockStatus } from "@/lib/selectors";
import { formatNumber } from "@/lib/format";
import { addToCart } from "@/lib/shop-actions";
import type { Product, Variant } from "@/types";
import { Panel } from "./Panel";
import { PriceBlock } from "./Price";
import { StockChip } from "./bits";

/** Size buttons + colour swatches; unavailable options disabled and struck through. */
export function useVariantSelection(p: Product) {
  const sizes = useMemo(() => [...new Set(p.variants.map((v) => v.size).filter((s): s is string => !!s))], [p]);
  const colors = useMemo(() => { const m = new Map<string, NonNullable<Variant["color"]>>(); for (const v of p.variants) if (v.color) m.set(v.color.hex, v.color); return [...m.values()]; }, [p]);
  const firstInStock = p.variants.find((v) => v.stock > 0) ?? p.variants[0];
  const [size, setSize] = useState<string | undefined>(sizes.length ? firstInStock?.size : undefined);
  const [color, setColor] = useState<string | undefined>(colors.length ? firstInStock?.color?.hex : undefined);
  const variant = p.variants.find((v) => (sizes.length ? v.size === size : true) && (colors.length ? v.color?.hex === color : true));
  const sizeAvail = (s: string) => p.variants.some((v) => v.size === s && (!colors.length || v.color?.hex === color) && v.stock > 0);
  const colorAvail = (h: string) => p.variants.some((v) => v.color?.hex === h && (!sizes.length || v.size === size) && v.stock > 0);
  return { sizes, colors, size, setSize, color, setColor, variant, sizeAvail, colorAvail };
}

export function VariantSelectors({ sel }: { sel: ReturnType<typeof useVariantSelection> }) {
  const { t } = useTranslation();
  const lang = useLang();
  return (
    <div className="space-y-4">
      {sel.sizes.length > 0 && (
        <fieldset>
          <legend className="label">{t("product.size")}</legend>
          <div className="flex flex-wrap gap-2" dir="ltr">
            {sel.sizes.map((s) => {
              const ok = sel.sizeAvail(s);
              return (
                <button key={s} type="button" onClick={() => sel.setSize(s)} aria-pressed={sel.size === s}
                  className={`min-h-11 min-w-11 rounded border px-3 font-semibold ${sel.size === s ? "border-brand-500 bg-brand-50 text-brand-700" : "border-ink-300"} ${ok ? "" : "text-ink-400 line-through"}`}>
                  {s}
                </button>
              );
            })}
          </div>
        </fieldset>
      )}
      {sel.colors.length > 0 && (
        <fieldset>
          <legend className="label">{t("product.color")}: <span className="font-normal">{sel.colors.find((c) => c.hex === sel.color)?.name[lang]}</span></legend>
          <div className="flex flex-wrap gap-2">
            {sel.colors.map((c) => {
              const ok = sel.colorAvail(c.hex);
              return (
                <button key={c.hex} type="button" onClick={() => sel.setColor(c.hex)} aria-pressed={sel.color === c.hex} aria-label={c.name[lang]} title={c.name[lang]}
                  className={`relative size-11 rounded border-2 ${sel.color === c.hex ? "border-brand-500" : "border-ink-200"}`}>
                  <span className="absolute inset-1 rounded-sm border border-ink-200" style={{ background: c.hex }} />
                  {!ok && <span aria-hidden className="absolute inset-0 m-auto h-0.5 w-full -rotate-45 bg-ink-500" />}
                </button>
              );
            })}
          </div>
        </fieldset>
      )}
    </div>
  );
}

export function QtyStepper({ value, onChange, max }: { value: number; onChange: (n: number) => void; max: number }) {
  const { t } = useTranslation();
  const lang = useLang();
  return (
    <div className="inline-flex items-center rounded border border-ink-300" role="group" aria-label={t("product.quantity")}>
      <button type="button" className="btn-ghost" onClick={() => onChange(Math.max(1, value - 1))} disabled={value <= 1} aria-label={t("common.decrease")}><Minus className="size-4" /></button>
      <span className="min-w-8 text-center font-semibold tabular-nums" aria-live="polite">{formatNumber(value, lang)}</span>
      <button type="button" className="btn-ghost" onClick={() => onChange(Math.min(max, value + 1))} disabled={value >= max} aria-label={t("common.increase")}><Plus className="size-4" /></button>
    </div>
  );
}

export function VariantPicker({ product, open, onOpenChange, onAdded }: { product: Product; open: boolean; onOpenChange: (o: boolean) => void; onAdded?: (() => void) | undefined }) {
  const { t } = useTranslation();
  const lang = useLang();
  const mobile = useIsMobile();
  const sel = useVariantSelection(product);
  const low = useSettings((s) => s.lowStockThreshold);
  const sale = useProductPrice(product);
  const v = sel.variant;
  const status = stockStatus(v?.stock ?? 0, low);
  return (
    <Panel open={open} onOpenChange={onOpenChange} side={mobile ? "bottom" : "end"} title={t("product.selectVariant")}
      footer={<button className="btn-primary w-full" disabled={!v || status === "out"} onClick={() => { if (v) { if (addToCart(product.id, v.id, 1)) onAdded?.(); onOpenChange(false); } }}>{t("product.addToCart")}</button>}>
      <div className="space-y-4 p-4">
        <div className="flex gap-3">
          <img src={product.images[0]} alt="" className="size-20 rounded object-cover" />
          <div><p className="font-semibold">{product.name[lang]}</p><PriceBlock price={product.price} sale={sale} /></div>
        </div>
        <VariantSelectors sel={sel} />
        {v && <StockChip status={status} />}
      </div>
    </Panel>
  );
}
