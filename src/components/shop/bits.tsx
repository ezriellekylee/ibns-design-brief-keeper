import { Star, ChevronRight } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { formatNumber } from "@/lib/format";
import { useLang } from "@/hooks/use-shop";
import type { StockStatus } from "@/lib/selectors";

export function Stars({ value, count, size = 14 }: { value: number; count?: number; size?: number }) {
  const { t } = useTranslation();
  const lang = useLang();
  return (
    <span className="inline-flex items-center gap-1" aria-label={t("product.ratingLabel", { value: value.toFixed(1) })}>
      <span className="inline-flex" dir="ltr" aria-hidden>
        {[1, 2, 3, 4, 5].map((i) => (
          <Star key={i} style={{ width: size, height: size }} className={i <= Math.round(value) ? "fill-brand-500 text-brand-500" : "fill-ink-200 text-ink-200"} />
        ))}
      </span>
      {count !== undefined && <span className="text-xs text-ink-500">({formatNumber(count, lang)})</span>}
    </span>
  );
}

export function StockChip({ status }: { status: StockStatus }) {
  const { t } = useTranslation();
  const cls = status === "out" ? "text-brand-700 bg-brand-50" : status === "low" ? "text-warning bg-warning/10" : "text-success bg-success/10";
  return <span className={`inline-flex rounded-sm px-1.5 py-0.5 text-xs font-semibold ${cls}`}>{t(`stock.${status}`)}</span>;
}

export function SectionHeader({ title, viewAll, id }: { title: string; viewAll?: "/collections/sale" | "/collections/new" | "/collections/best-sellers"; id?: string }) {
  const { t } = useTranslation();
  return (
    <div className="mb-4 flex items-end justify-between gap-4 md:mb-6">
      <h2 id={id} className="section-title">{title}</h2>
      {viewAll && (
        <Link to={viewAll} className="inline-flex min-h-11 items-center gap-1 font-semibold text-brand-700 hover:underline">
          {t("sections.viewAll")} <ChevronRight className="size-4 rtl:rotate-180" />
        </Link>
      )}
    </div>
  );
}

export function Section({ children, labelledBy, className = "" }: { children: ReactNode; labelledBy: string; className?: string }) {
  return <section aria-labelledby={labelledBy} className={`container-x py-8 md:py-12 ${className}`}>{children}</section>;
}

export function Empty({ title, action }: { title: string; action?: ReactNode }) {
  return (
    <div className="card-flat flex flex-col items-center gap-3 px-6 py-12 text-center">
      <p className="font-semibold text-ink-600">{title}</p>
      {action}
    </div>
  );
}

export function Ltr({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <bdi dir="ltr" className={className}>{children}</bdi>;
}
