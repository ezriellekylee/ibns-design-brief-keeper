// No orders yet: the earlier SAMPLE orders were removed when the real catalogue was connected.
// Orders placed in the shop are added here at runtime (src/store/orders.ts).
import type { Order } from "@/types";

export const orders: Order[] = [];
