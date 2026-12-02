import { useTranslation } from "react-i18next";
import { useCatalog } from "@/store";
import { useLang } from "@/hooks/use-shop";
import type { OrganizeSort, OrganizeStock } from "@/lib/selectors";

export interface OrganizeValue { sort?: OrganizeSort | undefined; cat?: string | undefined; stock?: OrganizeStock | undefined }

/** Sort + category + availability controls for the Wishlist and Cart pages. Only shows categories present in the list. */
export function OrganizeBar({ value, onChange, categoryIds, shown, total }: { value: OrganizeValue; onChange: (v: OrganizeValue) => void; categoryIds: string[]; shown: number; total: number }) {
  const { t } = useTranslation();
  const lang = useLang();
  const cats = useCatalog((s) => s.categories).filter((c) => categoryIds.includes(c.id));
  const active = !!(value.sort || value.cat || value.stock);
  const set = (patch: OrganizeValue) => onChange({ ...value, ...patch });
  return (
    <div className="mb-4 flex flex-wrap items-end gap-3" role="group" aria-label={t("organize.label")}>
      <label className="flex flex-col gap-1 text-sm"><span className="label">{t("organize.sort")}</span>
        <select className="field min-h-11 w-auto" value={value.sort ?? "saved"} onChange={(e) => set({ sort: e.target.value === "saved" ? undefined : (e.target.value as OrganizeSort) })}>
          {(["saved", "priceAsc", "priceDesc", "availability"] as const).map((k) => <option key={k} value={k}>{t(`organize.sorts.${k}`)}</option>)}
        </select>
      </label>
      <label className="flex flex-col gap-1 text-sm"><span className="label">{t("organize.category")}</span>
        <select className="field min-h-11 w-auto" value={value.cat ?? ""} onChange={(e) => set({ cat: e.target.value || undefined })}>
          <option value="">{t("organize.allCategories")}</option>
          {cats.map((c) => <option key={c.id} value={c.id}>{c.name[lang]}</option>)}
        </select>
      </label>
      <label className="flex flex-col gap-1 text-sm"><span className="label">{t("organize.availability")}</span>
        <select className="field min-h-11 w-auto" value={value.stock ?? "all"} onChange={(e) => set({ stock: e.target.value === "all" ? undefined : (e.target.value as OrganizeStock) })}>
          <option value="all">{t("organize.allStock")}</option>
          {(["in", "low", "out"] as const).map((k) => <option key={k} value={k}>{t(`stock.${k}`)}</option>)}
        </select>
      </label>
      {active && <button type="button" className="btn-ghost min-h-11" onClick={() => onChange({})}>{t("organize.reset")}</button>}
      <p className="ms-auto text-sm text-ink-600" aria-live="polite">{t("organize.showing", { shown, total })}</p>
    </div>
  );
}
