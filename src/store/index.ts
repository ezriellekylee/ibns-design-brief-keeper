import { useCatalog } from "./catalog";
import { usePromotions } from "./promotions";
import { useCart } from "./cart";
import { useOrders } from "./orders";
import { useReviews } from "./reviews";
import { useLoyalty } from "./loyalty";
import { useSettings } from "./settings";
import { useActivity, readRvCookie } from "./activity";
import { useSupport } from "./support";
import { useSession, useLocale } from "./session";
import { useWishlist } from "./wishlist";

export { useCatalog, usePromotions, useCart, useOrders, useReviews, useLoyalty, useSettings, useActivity, useSupport, useSession, useLocale, useWishlist };

const persisted = [useCatalog, usePromotions, useCart, useOrders, useReviews, useLoyalty, useSettings, useActivity, useSupport, useSession, useWishlist];

/** Call once after mount: restores saved state from localStorage. */
export async function hydrateStores() {
  await Promise.all(persisted.map((s) => s.persist.rehydrate()));
  useActivity.setState({ guestRv: readRvCookie() });
}

/** Re-read a store when another tab (e.g. the admin) saves it, so the storefront updates without a reload. */
export function syncAcrossTabs() {
  const onStorage = (e: StorageEvent) => {
    if (!e.key?.startsWith("ibns.")) return;
    for (const s of persisted) if (s.persist.getOptions().name === e.key) void s.persist.rehydrate();
  };
  window.addEventListener("storage", onStorage);
}

/** Super Admin "Reset demo data". */
export function resetDemoData() {
  useCatalog.getState().reset(); usePromotions.getState().reset(); useOrders.getState().reset();
  useReviews.getState().reset(); useLoyalty.getState().reset(); useSettings.getState().reset();
  useActivity.getState().reset(); useSupport.getState().reset(); useCart.getState().clear();
}
