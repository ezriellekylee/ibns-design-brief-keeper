import { create } from "zustand";
import { countNewItems, mergeWishlists, toggleWishlistId } from "@/lib/selectors";
import { opts, persist } from "./persist";

export const GUEST = "guest";
interface WishlistState {
  lists: Record<string, string[]>;
  toggle: (owner: string, productId: string) => void;
  set: (owner: string, ids: string[]) => void;
  /** Moves guest items into the owner list; returns how many were new. */
  mergeGuestInto: (owner: string) => number;
  reset: () => void;
}
export const useWishlist = create<WishlistState>()(
  persist(
    (set, get) => ({
      lists: {},
      toggle: (owner, id) => set((s) => ({ lists: { ...s.lists, [owner]: toggleWishlistId(s.lists[owner] ?? [], id) } })),
      set: (owner, ids) => set((s) => ({ lists: { ...s.lists, [owner]: ids } })),
      mergeGuestInto: (owner) => {
        const s = get();
        const guest = s.lists[GUEST] ?? [];
        if (!guest.length || owner === GUEST) return 0;
        const account = s.lists[owner] ?? [];
        const added = countNewItems(account, guest);
        set({ lists: { ...s.lists, [owner]: mergeWishlists(account, guest), [GUEST]: [] } });
        return added;
      },
      reset: () => set({ lists: {} }),
    }),
    opts<WishlistState>("wishlist", { version: 1 }), // v1: product ids changed with the real catalogue; old saved lists are dropped
  ),
);
