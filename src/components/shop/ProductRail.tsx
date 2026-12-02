import { ChevronLeft, ChevronRight } from "lucide-react";
import { useRef } from "react";
import { useTranslation } from "react-i18next";
import { useLang } from "@/hooks/use-shop";
import type { Product } from "@/types";
import { ProductCard } from "./ProductCard";

/** Mobile: scroll-snap (~2.2 cards). Tablet: 3 + arrows. Desktop: 5 + arrows. */
export function ProductRail({ products, label }: { products: Product[]; label: string }) {
  const { t } = useTranslation();
  const lang = useLang();
  const ref = useRef<HTMLUListElement>(null);
  const scroll = (dir: 1 | -1) => {
    const el = ref.current;
    if (!el) return;
    const sign = lang === "ar" ? -1 : 1;
    el.scrollBy({ left: dir * sign * el.clientWidth * 0.9, behavior: "smooth" });
  };
  return (
    <div className="relative">
      <ul ref={ref} aria-label={label} className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-2 md:mx-0 md:gap-4 md:px-0">
        {products.map((p, i) => (
          <li key={p.id} className="w-[42%] shrink-0 snap-start md:w-[calc((100%-2rem)/3)] lg:w-[calc((100%-4rem)/5)]">
            <ProductCard p={p} eager={i < 2} />
          </li>
        ))}
      </ul>
      {products.length > 3 && (
        <div className="pointer-events-none absolute inset-x-0 top-[35%] hidden justify-between md:flex">
          <button type="button" onClick={() => scroll(-1)} aria-label={t("common.previous")} className="pointer-events-auto -ms-5 inline-flex size-11 items-center justify-center rounded border border-ink-200 bg-white shadow-card hover:bg-ink-50">
            <ChevronLeft className="size-5 rtl:rotate-180" />
          </button>
          <button type="button" onClick={() => scroll(1)} aria-label={t("common.next")} className="pointer-events-auto -me-5 inline-flex size-11 items-center justify-center rounded border border-ink-200 bg-white shadow-card hover:bg-ink-50">
            <ChevronRight className="size-5 rtl:rotate-180" />
          </button>
        </div>
      )}
    </div>
  );
}

export function ProductGrid({ products }: { products: Product[] }) {
  return (
    <ul className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4 lg:grid-cols-4">
      {products.map((p, i) => <li key={p.id}><ProductCard p={p} eager={i < 4} /></li>)}
    </ul>
  );
}
