import { formatPrice } from "@/lib/format";
import { useLang } from "@/hooks/use-shop";

export function Price({ amount, className = "" }: { amount: number; className?: string }) {
  const lang = useLang();
  return <bdi dir="ltr" className={`whitespace-nowrap tabular-nums ${className}`}>{formatPrice(amount, lang)}</bdi>;
}

/** Sale price + struck-through original. */
export function PriceBlock({ price, sale, size = "md" }: { price: number; sale: number; size?: "md" | "lg" }) {
  const onSale = sale < price;
  const big = size === "lg" ? "!text-2xl md:!text-3xl" : "";
  return (
    <span className="inline-flex flex-wrap items-baseline gap-x-2">
      <Price amount={sale} className={`${onSale ? "price-sale" : "price-now"} ${big}`} />
      {onSale && <Price amount={price} className="price-was" />}
    </span>
  );
}
