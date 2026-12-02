// SAMPLE DATA — not IBN.S's real catalogue, prices, policies or customers. Replace with real data.
import type { ChatThread } from "@/types";

export const threads: ChatThread[] = [
  { id: "th1", customerName: "Guest", channel: "liveChat", status: "open", messages: [{ from: "customer", text: "Do the Velocity shoes run true to size?", at: "2026-11-30T08:10:00Z" }] },
  { id: "th2", customerName: "Maryam Al-Balushi", channel: "contactForm", status: "open", messages: [{ from: "customer", text: "أريد استبدال مقاس القميص في طلبي الأخير.", at: "2026-11-29T15:00:00Z" }] },
  { id: "th3", customerName: "Salim Al-Harthy", channel: "liveChat", status: "resolved", messages: [{ from: "customer", text: "Is Dhofar delivery available?", at: "2026-11-20T12:00:00Z" }, { from: "agent", text: "Yes, delivery to Dhofar is available.", at: "2026-11-20T12:03:00Z" }] },
];
