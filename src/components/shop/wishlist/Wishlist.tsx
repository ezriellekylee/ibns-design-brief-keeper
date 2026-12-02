import { Link } from "@tanstack/react-router";
import { Heart } from "lucide-react";
import { useMemo } from "react";
import { useTranslation } from "react-i18next";
import { useCatalog, useSession, useWishlist } from "@/store";
import { GUEST } from "@/store/wishlist";
import { useLang } from "@/hooks/use-shop";
import { formatNumber } from "@/lib/format";
import { liveWishlistIds } from "@/lib/selectors";
import { toggleWishlist, type WishlistSource } from "@/lib/shop-actions";

/** Saved product ids for the current shopper, limited to products still in the catalogue. */
export function useWishlistIds(): string[] {
  const owner = useSession((s) => s.customerId) ?? GUEST;
  const ids = useWishlist((s) => s.lists[owner]);
  const products = useCatalog((s) => s.products);
  return useMemo(() => liveWishlistIds(ids ?? [], products), [ids, products]);
}

export function WishlistButton({ productId, name, className = "", source = "card" }: { productId: string; name: string; className?: string; source?: WishlistSource | undefined }) {
  const { t } = useTranslation();
  const saved = useWishlistIds().includes(productId);
  return (
    <button type="button" onClick={(e) => { e.preventDefault(); e.stopPropagation(); toggleWishlist(productId, source); }} aria-pressed={saved}
      aria-label={t(saved ? "wishlist.removeNamed" : "wishlist.saveNamed", { name })}
      className={`inline-flex size-10 items-center justify-center rounded-full bg-white/90 shadow-card backdrop-blur-sm transition hover:scale-110 active:scale-95 ${saved ? "text-brand-600" : "text-ink-700 hover:text-brand-600"} ${className}`}>
      <Heart className={`size-5 transition ${saved ? "fill-brand-500" : ""}`} aria-hidden />
    </button>
  );
}

export function WishlistLink({ className = "btn-ghost relative" }: { className?: string }) {
  const { t } = useTranslation();
  const lang = useLang();
  const count = useWishlistIds().length;
  return (
    <Link to="/wishlist" className={className} aria-label={t("wishlist.withCount", { count })}>
      <Heart className="size-6" aria-hidden />
      {count > 0 && <span className="absolute -top-0.5 end-0 inline-flex min-w-5 items-center justify-center rounded-sm bg-brand-500 px-1 text-xs font-bold text-white">{formatNumber(count, lang)}</span>}
    </Link>
  );
}
