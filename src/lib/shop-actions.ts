// Cross-store actions (simulated backend). Client-only: call from event handlers.
import { toast } from "sonner";
import i18n from "@/i18n";
import { useActivity, useCart, useCatalog, useLoyalty, useOrders, useReviews, useSession, useSettings, useSupport } from "@/store";
import { uid } from "@/store/persist";
import { GUEST, useWishlist } from "@/store/wishlist";
import { pointsEarned } from "@/lib/selectors";
import type { Address, Order, OrderStatus } from "@/types";

export function logProductView(productId: string) {
  const { customerId } = useSession.getState();
  useActivity.getState().log({ customerId, productId, kind: "view" });
  const max = useSettings.getState().recentlyViewedMax;
  if (customerId) {
    const c = useLoyalty.getState().customers.find((x) => x.id === customerId);
    if (c) useLoyalty.getState().updateCustomer(customerId, { recentlyViewed: [productId, ...c.recentlyViewed.filter((x) => x !== productId)].slice(0, max) });
  } else {
    const rv = useActivity.getState().guestRv;
    useActivity.getState().setGuestRv([productId, ...rv.filter((x) => x !== productId)].slice(0, max));
  }
}
export function clearRecentlyViewed() {
  const { customerId } = useSession.getState();
  if (customerId) useLoyalty.getState().updateCustomer(customerId, { recentlyViewed: [] });
  else useActivity.getState().setGuestRv([]);
}

/** Returns true when the item went into the cart. */
export function addToCart(productId: string, variantId: string, qty: number): boolean {
  const p = useCatalog.getState().products.find((x) => x.id === productId);
  const v = p?.variants.find((x) => x.id === variantId);
  if (!p || !v || v.stock <= 0) return false;
  useCart.getState().add(productId, variantId, qty, v.stock);
  useActivity.getState().log({ customerId: useSession.getState().customerId, productId, kind: "addToCart" });
  useCart.getState().setMiniOpen(true);
  toast.success(i18n.t("toast.addedToCart"));
  return true;
}

/** Demo sign-in: merges guest Recently Viewed cookie into the account. */
export function signInCustomer(id: string) {
  const guest = useActivity.getState().guestRv;
  const c = useLoyalty.getState().customers.find((x) => x.id === id);
  if (c && guest.length) {
    const max = useSettings.getState().recentlyViewedMax;
    useLoyalty.getState().updateCustomer(id, { recentlyViewed: [...new Set([...guest, ...c.recentlyViewed])].slice(0, max) });
    useActivity.getState().setGuestRv([]);
  }
  const carried = useWishlist.getState().mergeGuestInto(id);
  useSession.getState().signInCustomer(id);
  if (carried > 0) toast.success(i18n.t("wishlist.carried", { count: carried }));
}

export function nextOrderNumber(): string {
  const nums = useOrders.getState().orders.map((o) => Number(o.number.replace(/\D/g, ""))).filter(Number.isFinite);
  return `IBN-${Math.max(10010, ...nums) + 1}`;
}

export function placeOrder(input: Omit<Order, "id" | "number" | "status" | "timeline" | "reviewPromptSent" | "pointsCredited" | "createdAt">): Order {
  const at = new Date().toISOString();
  const order: Order = { ...input, id: uid("o"), number: nextOrderNumber(), status: "placed", timeline: [{ status: "placed", at }], reviewPromptSent: false, pointsCredited: false, createdAt: at };
  useOrders.getState().add(order);
  useCatalog.getState().decrementStock(order.lines);
  useCatalog.getState().addUnitsSold(order.lines);
  if (order.perkId && order.customerId) {
    const perk = useLoyalty.getState().perks.find((p) => p.id === order.perkId);
    if (perk) useLoyalty.getState().addEntry({ customerId: order.customerId, kind: "redeem", points: -perk.costPoints, orderId: order.id, ref: { key: "perk", perkId: perk.id, number: order.number } });
  }
  creditPointsAtPayment(order);
  useCart.getState().clear();
  return order;
}

/** Points are spent and earned the moment a card/wallet payment goes through (loyalty members only). */
function creditPointsAtPayment(order: Order) {
  if (!order.customerId) return;
  const L = useLoyalty.getState();
  const c = L.customers.find((x) => x.id === order.customerId);
  if (c?.role !== "loyalty") return;
  if (order.pointsRedeemed) L.addEntry({ customerId: c.id, kind: "redeem", points: -order.pointsRedeemed, orderId: order.id, ref: { key: "pointsUsed", number: order.number } });
  const earned = pointsEarned(order.total, useSettings.getState().pointsPerCurrencyUnit);
  if (earned > 0) L.addEntry({ customerId: c.id, kind: "earn", points: earned, orderId: order.id, ref: { key: "order", number: order.number } });
  useOrders.getState().update(order.id, (prev) => ({ ...prev, pointsCredited: true, pointsEarned: earned }));
}

/** Cancel/refund: take back points earned on the order and return points spent on it. */
function reversePoints(o: Order) {
  const L = useLoyalty.getState();
  if (!o.customerId) return;
  const back = (o.pointsRedeemed ?? 0) - (o.pointsEarned ?? 0);
  if (back !== 0) L.addEntry({ customerId: o.customerId, kind: "adjust", points: back, orderId: o.id, ref: { key: "reversal", number: o.number } });
}

export function genTracking(): string {
  return `TRK${Date.now().toString().slice(-8)}`;
}

export function setOrderStatus(orderId: string, status: OrderStatus, by: string) {
  const o = useOrders.getState().orders.find((x) => x.id === orderId);
  if (!o || o.status === status) return;
  const at = new Date().toISOString();
  useOrders.getState().update(orderId, (prev) => {
    const next: Order = { ...prev, status, timeline: [...prev.timeline, { status, at, by }] };
    if (status === "shipped" && !next.trackingNumber) next.trackingNumber = genTracking();
    next.timeline.push({ status: "trackingUpdate", at, note: next.trackingNumber ? `${status} · ${next.trackingNumber}` : status, by: "system" });
    if (status === "delivered") next.reviewPromptSent = true;
    return next;
  });
  if (status === "cancelled" || status === "refunded") {
    // return stock to inventory
    const cat = useCatalog.getState();
    for (const l of o.lines) {
      const p = cat.products.find((x) => x.id === l.productId);
      const v = p?.variants.find((x) => x.id === l.variantId);
      if (v) cat.setVariantStock(l.productId, l.variantId, v.stock + l.qty);
    }
  }
  if ((status === "cancelled" || status === "refunded") && o.customerId && o.status !== "cancelled" && o.status !== "refunded") reversePoints(o);
  toast.success(i18n.t("toast.trackingSent"));
}

export function assignTracking(orderId: string) {
  useOrders.getState().update(orderId, (o) => (o.trackingNumber ? o : { ...o, trackingNumber: genTracking() }));
}

export function startLiveChat(text: string, customerName: string) {
  const s = useSession.getState();
  const at = new Date().toISOString();
  let id = s.liveChatId;
  if (!id || !useSupport.getState().threads.some((t) => t.id === id)) {
    id = uid("th");
    useSupport.getState().add({ id, customerName, channel: "liveChat", status: "open", messages: [] });
    s.setLiveChatId(id);
  }
  useSupport.getState().addMessage(id, { from: "customer", text, at });
  const threadId = id;
  setTimeout(() => useSupport.getState().addMessage(threadId, { from: "agent", text: i18n.t("chat.autoReply"), at: new Date().toISOString() }), 1200);
}

export function submitContact(name: string, email: string, message: string) {
  useSupport.getState().add({ id: uid("th"), customerName: `${name} <${email}>`, channel: "contactForm", status: "open", messages: [{ from: "customer", text: message, at: new Date().toISOString() }] });
}

export function submitReview(productId: string, rating: 1 | 2 | 3 | 4 | 5, body: string, photos: string[], spam: boolean) {
  const c = useLoyalty.getState().customers.find((x) => x.id === useSession.getState().customerId);
  if (!c) return;
  useReviews.getState().add({ id: uid("r"), productId, customerId: c.id, customerName: c.name, rating, body, lang: i18n.language === "en" ? "en" : "ar", photos, verifiedBuyer: true, status: spam ? "spam" : "pending", featured: false, spamFlag: spam, createdAt: new Date().toISOString() });
}

/** Empties the current shopper's wishlist from the Wishlist page. */
export function clearWishlist() {
  const owner = useSession.getState().customerId ?? GUEST;
  for (const id of useWishlist.getState().lists[owner] ?? []) trackWishlist(false, id, "wishlist_page", owner);
  useWishlist.getState().set(owner, []);
}
/** Called after a successful add to cart from the Wishlist page. */
export function trackWishlistAddToCart(productId: string) {
  window.__lovableEvents?.track?.("project.wishlist_add_to_cart", { product_id: productId, signed_in: useSession.getState().customerId !== null });
}

export type { Address };

export type WishlistSource = "card" | "product_page" | "wishlist_page" | "undo";

function trackWishlist(saved: boolean, productId: string, source: WishlistSource, owner: string) {
  window.__lovableEvents?.track?.(saved ? "project.wishlist_item_saved" : "project.wishlist_item_removed", { product_id: productId, source, signed_in: owner !== GUEST });
}

/** Saves or removes a product for the current shopper (guest or signed-in), with Undo. */
export function toggleWishlist(productId: string, source: WishlistSource = "card") {
  const owner = useSession.getState().customerId ?? GUEST;
  const had = (useWishlist.getState().lists[owner] ?? []).includes(productId);
  useWishlist.getState().toggle(owner, productId);
  trackWishlist(!had, productId, source, owner);
  const undo = { label: i18n.t("wishlist.undo"), onClick: () => {
    // Undo applies to the list it was made on, even if the shopper signed in meanwhile.
    useWishlist.getState().toggle(owner, productId);
    trackWishlist(had, productId, "undo", owner);
  } };
  if (had) toast(i18n.t("wishlist.removed"), { action: undo });
  else toast.success(i18n.t("wishlist.saved"), { action: undo });
}
