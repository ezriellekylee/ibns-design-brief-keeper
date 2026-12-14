import { create } from "zustand";
import { markdowns as seedMd, promoCodes as seedPromo } from "@/data/promotions";
import type { Markdown, PromoCode } from "@/types";
import { opts, persist } from "./persist";

interface PromoState {
  markdowns: Markdown[]; promoCodes: PromoCode[];
  addMarkdown: (m: Markdown) => void; deleteMarkdown: (id: string) => void;
  addPromo: (p: PromoCode) => void; deletePromo: (code: string) => void;
  reset: () => void;
}
const seed = () => ({ markdowns: structuredClone(seedMd), promoCodes: structuredClone(seedPromo) });
export const usePromotions = create<PromoState>()(
  persist(
    (set) => ({
      ...seed(),
      addMarkdown: (m) => set((s) => ({ markdowns: [m, ...s.markdowns] })),
      deleteMarkdown: (id) => set((s) => ({ markdowns: s.markdowns.filter((m) => m.id !== id) })),
      addPromo: (p) => set((s) => ({ promoCodes: [p, ...s.promoCodes.filter((x) => x.code !== p.code)] })),
      deletePromo: (code) => set((s) => ({ promoCodes: s.promoCodes.filter((p) => p.code !== code) })),
      reset: () => set(seed()),
    }),
    opts<PromoState>("promotions", { version: 1 }), // v1: sample discount campaigns removed; old saved data is dropped
  ),
);
