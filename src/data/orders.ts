// SAMPLE DATA — not IBN.S's real catalogue, prices, policies or customers. Replace with real data.
import type { Order, OrderStatus } from "@/types";

const addrU2 = { name: "Maryam Al-Balushi", phone: "+968 9000 0002", line1: "Way 1504, Building 7, Flat 3", city: "Al Khuwair", regionId: "r1" };
const addrU1 = { name: "Salim Al-Harthy", phone: "+968 9000 0001", line1: "Way 3021, House 12", city: "Seeb", regionId: "r1" };
const addrG = { name: "Guest Buyer", phone: "+968 9000 0099", line1: "Street 18, Villa 4", city: "Sohar", regionId: "r2" };

const FLOW: OrderStatus[] = ["placed", "packed", "shipped", "delivered"];
function mk(n: number, customerId: string | null, status: OrderStatus, date: string, lines: Order["lines"], fee = 1.5): Order {
  const subtotal = Math.round(lines.reduce((s, l) => s + l.unitPrice * l.qty, 0) * 1000) / 1000;
  const total = Math.round((subtotal + fee) * 1000) / 1000;
  const base = new Date(date).getTime();
  const steps: OrderStatus[] = status === "cancelled" ? ["placed", "cancelled"] : status === "refunded" ? ["placed", "packed", "shipped", "delivered", "refunded"] : FLOW.slice(0, FLOW.indexOf(status) + 1);
  const timeline: Order["timeline"] = steps.map((s, i) => ({ status: s, at: new Date(base + i * 86400000).toISOString() }));
  const o: Order = {
    id: `o${n}`, number: `IBN-1000${n}`.replace("IBN-100010", "IBN-10010"), customerId, lines, subtotal, promoDiscount: 0, loyaltyCredit: 0,
    shippingOptionId: "so1", regionId: customerId ? "r1" : "r2", shippingFee: fee, taxRatePercent: 0, tax: 0, total,
    paymentMethod: n % 2 ? "card" : "wallet", address: customerId === "u2" ? addrU2 : customerId === "u1" ? addrU1 : addrG,
    status, timeline, reviewPromptSent: status === "delivered", pointsCredited: status === "delivered" && customerId === "u2", createdAt: date,
  };
  if (!customerId) o.guestEmail = "guest@example.com";
  if (["shipped", "delivered", "refunded"].includes(status)) o.trackingNumber = `TRK${700000 + n}`;
  return o;
}

export const orders: Order[] = [
  mk(1, "u2", "delivered", "2026-06-15T10:00:00Z", [{ productId: "p13", variantId: "p13-7-x", qty: 1, unitPrice: 13.25 }, { productId: "p16", variantId: "p16-m-white", qty: 2, unitPrice: 4.25 }]),
  mk(2, "u2", "delivered", "2026-07-28T10:00:00Z", [{ productId: "p9", variantId: "p9-x-x", qty: 1, unitPrice: 59 }]),
  mk(3, "u1", "delivered", "2026-09-02T10:00:00Z", [{ productId: "p8", variantId: "p8-x-red", qty: 2, unitPrice: 3.9 }]),
  mk(4, "u2", "shipped", "2026-11-26T10:00:00Z", [{ productId: "p7", variantId: "p7-m-black", qty: 1, unitPrice: 9.5 }]),
  mk(5, null, "placed", "2026-11-30T10:00:00Z", [{ productId: "p5", variantId: "p5-42-red", qty: 1, unitPrice: 30.8 }], 2.5),
  mk(6, "u1", "packed", "2026-11-29T10:00:00Z", [{ productId: "p11", variantId: "p11-x-x", qty: 1, unitPrice: 6.5 }]),
  mk(7, null, "cancelled", "2026-10-11T10:00:00Z", [{ productId: "p20", variantId: "p20-x-maroon", qty: 1, unitPrice: 5.5 }], 2.5),
  mk(8, null, "refunded", "2026-08-19T10:00:00Z", [{ productId: "p17", variantId: "p17-g2-x", qty: 1, unitPrice: 35 }], 2.5),
  mk(9, "u2", "placed", "2026-12-01T10:00:00Z", [{ productId: "p10", variantId: "p10-x-red", qty: 1, unitPrice: 12 }]),
  mk(10, null, "shipped", "2026-11-27T10:00:00Z", [{ productId: "p2", variantId: "p2-5-x", qty: 2, unitPrice: 7.25 }], 2.5),
];
