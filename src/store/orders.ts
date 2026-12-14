import { create } from "zustand";
import { orders as seedOrders } from "@/data/orders";
import type { Order } from "@/types";
import { opts, persist } from "./persist";

interface OrdersState { orders: Order[]; add: (o: Order) => void; update: (id: string, fn: (o: Order) => Order) => void; reset: () => void }
export const useOrders = create<OrdersState>()(
  persist(
    (set) => ({
      orders: structuredClone(seedOrders),
      add: (o) => set((s) => ({ orders: [o, ...s.orders] })),
      update: (id, fn) => set((s) => ({ orders: s.orders.map((o) => (o.id === id ? fn(o) : o)) })),
      reset: () => set({ orders: structuredClone(seedOrders) }),
    }),
    opts<OrdersState>("orders", { version: 1 }), // v1: sample orders removed; old saved data is dropped
  ),
);
