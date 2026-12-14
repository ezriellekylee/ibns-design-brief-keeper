import type { StaffRole } from "@/auth/rbac";

export type L10n = { ar: string; en: string };
export type Lang = "ar" | "en";

export interface Category {
  id: string; slug: string; name: L10n; image: string;
  featured: boolean; order: number;
  quickFilters: { label: L10n; query: string }[];
  subcategories?: { slug: string; name: L10n }[];
}
export interface Variant {
  id: string; sku: string;
  size?: string;
  color?: { name: L10n; hex: string };
  stock: number;
}
export type SpecKind = "weight" | "height" | "length" | "depth" | "dimensions" | "size" | "sizes" | "capacity";
/** value is stored in English units ("2.5 kg", "43 cm", "30 players"); the UI converts units to Arabic. */
export interface Spec { kind: SpecKind; value: string }
export interface Product {
  id: string; slug: string; name: L10n; description: L10n;
  categoryId: string; tags: string[];
  /** Sub-category slug inside the category (matches Category.subcategories[].slug). */
  sub?: string;
  /** Model code printed on the product post, if any. */
  code?: string;
  /** Pieces in the pack when more than one (e.g. a pair = 2). */
  pieces?: number;
  /** Measurements printed on the product post (weight, height, size ...). */
  specs?: Spec[];
  images: string[];
  price: number;
  variants: Variant[];
  createdAt: string;
  unitsSold: number;
  ratingAvg: number; ratingCount: number;
}
export interface Markdown {
  id: string; name: L10n; percentOff: number;
  productIds: string[]; categoryIds: string[];
  startsAt: string; endsAt: string;
  createdBy: string;
}
export interface PromoCode {
  code: string; type: "percent" | "fixed"; value: number;
  minSubtotal?: number; startsAt: string; endsAt: string; active: boolean;
}
export type ReviewStatus = "pending" | "approved" | "hidden" | "spam";
export interface Review {
  id: string; productId: string; customerId: string; customerName: string;
  rating: 1 | 2 | 3 | 4 | 5; body: string; lang: Lang;
  photos: string[]; verifiedBuyer: boolean;
  status: ReviewStatus; featured: boolean; spamFlag: boolean; createdAt: string;
}
export type OrderStatus = "placed" | "packed" | "shipped" | "delivered" | "cancelled" | "refunded";
export interface OrderLine { productId: string; variantId: string; qty: number; unitPrice: number }
export interface Address { name: string; phone: string; line1: string; city: string; regionId: string }
export interface Order {
  id: string; number: string;
  customerId: string | null; guestEmail?: string;
  lines: OrderLine[];
  subtotal: number; promoCode?: string; promoDiscount: number;
  perkId?: string; loyaltyCredit: number;
  shippingOptionId: string; regionId: string; shippingFee: number;
  taxRatePercent: number; tax: number; total: number;
  paymentMethod: "card" | "wallet";
  address: Address;
  status: OrderStatus; trackingNumber?: string;
  timeline: { status: OrderStatus | "trackingUpdate"; at: string; note?: string; by?: string }[];
  reviewPromptSent: boolean; pointsCredited: boolean;
  /** Points spent as money off, their OMR value, and points earned at payment. */
  pointsRedeemed?: number; pointsCredit?: number; pointsEarned?: number;
  createdAt: string;
}
export interface LoyaltyTier { id: string; name: L10n; minPoints: number; perkIds: string[] }
export interface Perk { id: string; name: L10n; costPoints: number; value: { kind: "amount" | "percent" | "freeShipping"; amount?: number } }
export interface LedgerEntry { id: string; customerId: string; at: string; kind: "earn" | "redeem" | "adjust"; points: number; orderId?: string; note?: string; staffId?: string; ref?: LedgerRef }
/** Machine-readable reason so the UI can word it in the shopper's language. */
export interface LedgerRef { key: "order" | "pointsUsed" | "reversal" | "perk" | "goodwill"; number?: string; perkId?: string }
export interface Customer {
  id: string; name: string; email: string;
  role: "registered" | "loyalty";
  addresses: Address[];
  points: number;
  tierId?: string;
  recentlyViewed: string[];
}
export interface StaffUser { id: string; name: string; email: string; role: StaffRole }
export interface ActivityEvent { id: string; at: string; customerId: string | null; productId: string; kind: "view" | "addToCart" }
export interface ChatThread { id: string; customerName: string; channel: "liveChat" | "contactForm"; status: "open" | "resolved"; messages: { from: "customer" | "agent"; text: string; at: string }[] }
export interface ShippingRegion { id: string; name: L10n; fee: number }
export interface ShippingOption { id: string; name: L10n; extraFee: number; etaDays: string }
