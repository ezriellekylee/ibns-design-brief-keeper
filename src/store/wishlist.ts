import { create } from "zustand";
import { mergeWishlists, toggleWishlistId } from "@/lib/selectors";
import { opts, persist } from "./persist";

export const GUEST = "guest";
interface WishlistState {
  lists: Record<string, string[]>;
  toggle: (owner: string, productId: string) => void;
  set: (owner: string, ids: string[]) => void;
  mergeGuestInto: (owner: string) => void;
  reset: () => void;
}
export const useWishlist = create<WishlistState>()(
  persist(
    (set) => ({
      lists: {},
      toggle: (owner, id) => set((s) => ({ lists: { ...s.lists, [owner]: toggleWishlistId(s.lists[owner] ?? [], id) } })),
      set: (owner, ids) => set((s) => ({ lists: { ...s.lists, [owner]: ids } })),
      mergeGuestInto: (owner) => set((s) => {
        const guest = s.lists[GUEST] ?? [];
        if (!guest.length) return s;
        return { lists: { ...s.lists, [owner]: mergeWishlists(s.lists[owner] ?? [], guest), [GUEST]: [] } };
      }),
      reset: () => set({ lists: {} }),
    }),
    opts("wishlist"),
  ),
);
