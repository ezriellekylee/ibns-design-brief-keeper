import { create } from "zustand";
import { reviews as seedReviews } from "@/data/reviews";
import type { Review } from "@/types";
import { opts, persist } from "./persist";

interface ReviewsState { reviews: Review[]; add: (r: Review) => void; update: (id: string, patch: Partial<Review>) => void; reset: () => void }
export const useReviews = create<ReviewsState>()(
  persist(
    (set) => ({
      reviews: structuredClone(seedReviews),
      add: (r) => set((s) => ({ reviews: [r, ...s.reviews] })),
      update: (id, patch) => set((s) => ({ reviews: s.reviews.map((r) => (r.id === id ? { ...r, ...patch } : r)) })),
      reset: () => set({ reviews: structuredClone(seedReviews) }),
    }),
    opts("reviews"),
  ),
);
