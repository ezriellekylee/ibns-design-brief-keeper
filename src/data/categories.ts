// SAMPLE DATA — not IBN.S's real catalogue, prices, policies or customers. Replace with real data.
import type { Category } from "@/types";

const qf = (slug: string) => [
  { label: { ar: "عليها تخفيض", en: "On sale" }, query: "sale=1" },
  { label: { ar: "جديد", en: "New" }, query: "sort=newest" },
  { label: { ar: "متوفر", en: "In stock" }, query: "inStock=1" },
];

export const categories: Category[] = [
  { id: "c1", slug: "football", name: { ar: "كرة القدم", en: "Football" }, image: "/img/c/football.svg", featured: true, order: 1, quickFilters: qf("football"),
    subcategories: [{ slug: "balls", name: { ar: "كرات", en: "Balls" } }, { slug: "boots", name: { ar: "أحذية", en: "Boots" } }, { slug: "gloves", name: { ar: "قفازات", en: "Gloves" } }] },
  { id: "c2", slug: "running", name: { ar: "الجري", en: "Running" }, image: "/img/c/running.svg", featured: true, order: 2, quickFilters: qf("running"),
    subcategories: [{ slug: "shoes", name: { ar: "أحذية", en: "Shoes" } }, { slug: "apparel", name: { ar: "ملابس", en: "Apparel" } }, { slug: "accessories", name: { ar: "إكسسوارات", en: "Accessories" } }] },
  { id: "c3", slug: "fitness", name: { ar: "اللياقة البدنية", en: "Fitness" }, image: "/img/c/fitness.svg", featured: true, order: 3, quickFilters: qf("fitness"),
    subcategories: [{ slug: "weights", name: { ar: "أوزان", en: "Weights" } }, { slug: "yoga", name: { ar: "يوغا", en: "Yoga" } }, { slug: "bags", name: { ar: "حقائب", en: "Bags" } }] },
  { id: "c4", slug: "basketball", name: { ar: "كرة السلة", en: "Basketball" }, image: "/img/c/basketball.svg", featured: true, order: 4, quickFilters: qf("basketball"),
    subcategories: [{ slug: "balls", name: { ar: "كرات", en: "Balls" } }, { slug: "apparel", name: { ar: "ملابس", en: "Apparel" } }] },
  { id: "c5", slug: "racket-sports", name: { ar: "رياضات المضرب", en: "Racket Sports" }, image: "/img/c/racket-sports.svg", featured: false, order: 5, quickFilters: qf("racket-sports"),
    subcategories: [{ slug: "tennis", name: { ar: "تنس", en: "Tennis" } }, { slug: "badminton", name: { ar: "ريشة طائرة", en: "Badminton" } }] },
  { id: "c6", slug: "swimming", name: { ar: "السباحة", en: "Swimming" }, image: "/img/c/swimming.svg", featured: false, order: 6, quickFilters: qf("swimming"),
    subcategories: [{ slug: "goggles", name: { ar: "نظارات", en: "Goggles" } }, { slug: "swimwear", name: { ar: "ملابس سباحة", en: "Swimwear" } }] },
];
