import { create } from "zustand";
import { categories as seedCats } from "@/data/categories";
import { products as seedProducts } from "@/data/products";
import type { Category, Product } from "@/types";
import { opts, persist } from "./persist";

interface CatalogState {
  categories: Category[];
  products: Product[];
  upsertProduct: (p: Product) => void;
  deleteProduct: (id: string) => void;
  setVariantStock: (productId: string, variantId: string, stock: number) => void;
  decrementStock: (lines: { productId: string; variantId: string; qty: number }[]) => void;
  addUnitsSold: (lines: { productId: string; qty: number }[]) => void;
  updateCategory: (id: string, patch: Partial<Category>) => void;
  reset: () => void;
}
const seed = () => ({ categories: structuredClone(seedCats), products: structuredClone(seedProducts) });

export const useCatalog = create<CatalogState>()(
  persist(
    (set) => ({
      ...seed(),
      upsertProduct: (p) => set((s) => ({ products: s.products.some((x) => x.id === p.id) ? s.products.map((x) => (x.id === p.id ? p : x)) : [p, ...s.products] })),
      deleteProduct: (id) => set((s) => ({ products: s.products.filter((p) => p.id !== id) })),
      setVariantStock: (pid, vid, stock) => set((s) => ({ products: s.products.map((p) => (p.id !== pid ? p : { ...p, variants: p.variants.map((v) => (v.id === vid ? { ...v, stock: Math.max(0, stock) } : v)) })) })),
      decrementStock: (lines) => set((s) => ({ products: s.products.map((p) => ({ ...p, variants: p.variants.map((v) => { const l = lines.find((x) => x.productId === p.id && x.variantId === v.id); return l ? { ...v, stock: Math.max(0, v.stock - l.qty) } : v; }) })) })),
      addUnitsSold: (lines) => set((s) => ({ products: s.products.map((p) => { const q = lines.filter((l) => l.productId === p.id).reduce((a, l) => a + l.qty, 0); return q ? { ...p, unitsSold: p.unitsSold + q } : p; }) })),
      updateCategory: (id, patch) => set((s) => ({ categories: s.categories.map((c) => (c.id === id ? { ...c, ...patch } : c)) })),
      reset: () => set(seed()),
    }),
    opts<CatalogState>("catalog", { version: 1 }), // v1: real catalogue replaced the sample products; old saved data is dropped
  ),
);
