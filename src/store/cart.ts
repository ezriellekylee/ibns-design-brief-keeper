import { create } from "zustand";
import type { OrderLine } from "@/types";
import { opts, persist } from "./persist";

export type CartLine = Omit<OrderLine, "unitPrice">;
interface CartState {
  lines: CartLine[]; promoCode: string | null; perkId: string | null; pointsToUse: number; miniOpen: boolean;
  add: (productId: string, variantId: string, qty: number, max: number) => void;
  setQty: (variantId: string, qty: number, max: number) => void;
  remove: (variantId: string) => void;
  setPromo: (c: string | null) => void; setPerk: (id: string | null) => void; setPointsToUse: (n: number) => void;
  setMiniOpen: (o: boolean) => void;
  clear: () => void;
}
export const useCart = create<CartState>()(
  persist(
    (set) => ({
      lines: [], promoCode: null, perkId: null, pointsToUse: 0, miniOpen: false,
      add: (productId, variantId, qty, max) => set((s) => {
        const ex = s.lines.find((l) => l.variantId === variantId);
        const lines = ex ? s.lines.map((l) => (l.variantId === variantId ? { ...l, qty: Math.min(max, l.qty + qty) } : l)) : [...s.lines, { productId, variantId, qty: Math.min(max, qty) }];
        return { lines };
      }),
      setQty: (variantId, qty, max) => set((s) => ({ lines: s.lines.map((l) => (l.variantId === variantId ? { ...l, qty: Math.max(1, Math.min(max, qty)) } : l)) })),
      remove: (variantId) => set((s) => ({ lines: s.lines.filter((l) => l.variantId !== variantId) })),
      setPromo: (promoCode) => set({ promoCode }), setPerk: (perkId) => set({ perkId }), setPointsToUse: (pointsToUse) => set({ pointsToUse }),
      setMiniOpen: (miniOpen) => set({ miniOpen }),
      clear: () => set({ lines: [], promoCode: null, perkId: null, pointsToUse: 0 }),
    }),
    opts("cart", { version: 1, /* v1: product ids changed with the real catalogue; old saved carts are dropped */ partialize: (s) => ({ lines: s.lines, promoCode: s.promoCode, perkId: s.perkId, pointsToUse: s.pointsToUse }) as CartState }),
  ),
);
