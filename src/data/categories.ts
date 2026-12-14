// REAL CATALOGUE — generated from ibns-catalogue/data/products.json (79 products, 8 categories). Prices (OMR) are the priceOMR values in that file.
// PLACEHOLDERS the owner must replace in Admin → Products: stock (10 per product/size, not counted), createdAt, ratings and units sold (none yet).
import type { Category } from "@/types";

const qf = () => [
  { label: { ar: "عليها تخفيض", en: "On sale" }, query: "sale=1" },
  { label: { ar: "جديد", en: "New" }, query: "sort=newest" },
  { label: { ar: "متوفر", en: "In stock" }, query: "inStock=1" },
];

export const categories: Category[] = [
  { id: "cat-footballs", slug: "footballs", name: { ar: "كرة القدم", en: "Footballs" }, image: "/images/products/footballs/football-01-mobile.jpg", featured: true, order: 1, quickFilters: qf() },
  { id: "cat-pumps-gauges", slug: "pumps-gauges", name: { ar: "المنافيخ والمقاييس", en: "Pumps & Gauges" }, image: "/images/products/pumps-gauges/ball-pressure-gauge-01-mobile.jpg", featured: true, order: 2, quickFilters: qf(),
    subcategories: [{ slug: "gauge", name: { ar: "مقاييس", en: "Gauges" } },{ slug: "pump", name: { ar: "منافيخ", en: "Pumps" } }] },
  { id: "cat-supports-protectors", slug: "supports-protectors", name: { ar: "الدعامات والواقيات", en: "Supports & Protectors" }, image: "/images/products/supports-protectors/finger-support-01-mobile.jpg", featured: true, order: 3, quickFilters: qf(),
    subcategories: [{ slug: "finger", name: { ar: "الإصبع", en: "Finger" } },{ slug: "knee", name: { ar: "الركبة", en: "Knee" } },{ slug: "foot", name: { ar: "القدم", en: "Foot" } },{ slug: "elbow", name: { ar: "المرفق", en: "Elbow" } },{ slug: "wrist", name: { ar: "المعصم", en: "Wrist" } },{ slug: "shoulder", name: { ar: "الكتف", en: "Shoulder" } },{ slug: "leg", name: { ar: "الساق", en: "Leg" } },{ slug: "face", name: { ar: "الوجه", en: "Face" } }] },
  { id: "cat-fitness-training", slug: "fitness-training", name: { ar: "اللياقة والتمارين", en: "Fitness & Training" }, image: "/images/products/fitness-training/resistance-band-01-mobile.jpg", featured: true, order: 4, quickFilters: qf(),
    subcategories: [{ slug: "bands", name: { ar: "أشرطة المقاومة", en: "Bands" } },{ slug: "cardio", name: { ar: "كارديو وقفز", en: "Cardio & jumping" } },{ slug: "strength-aids", name: { ar: "أدوات تقوية", en: "Strength aids" } },{ slug: "core", name: { ar: "عضلات البطن", en: "Core" } },{ slug: "balance", name: { ar: "التوازن", en: "Balance" } }] },
  { id: "cat-weights-strength", slug: "weights-strength", name: { ar: "الأوزان والقوة", en: "Weights & Strength" }, image: "/images/products/weights-strength/rehabilitation-sand-weight-01-mobile.jpg", featured: true, order: 5, quickFilters: qf(),
    subcategories: [{ slug: "weights", name: { ar: "أوزان", en: "Weights" } },{ slug: "grip", name: { ar: "قبضة اليد", en: "Grip" } }] },
  { id: "cat-team-sports", slug: "team-sports", name: { ar: "معدات الفرق الرياضية", en: "Team-Sports Equipment" }, image: "/images/products/team-sports/foldable-goals-01-mobile.jpg", featured: true, order: 6, quickFilters: qf(),
    subcategories: [{ slug: "goals", name: { ar: "الأهداف", en: "Goals" } },{ slug: "training", name: { ar: "التدريب", en: "Training" } },{ slug: "accessories", name: { ar: "ملحقات", en: "Accessories" } },{ slug: "basketball", name: { ar: "كرة السلة", en: "Basketball" } },{ slug: "ball-storage", name: { ar: "حفظ الكرات", en: "Ball storage" } }] },
  { id: "cat-massage-recovery", slug: "massage-recovery", name: { ar: "المساج والتعافي", en: "Massage & Recovery" }, image: "/images/products/massage-recovery/massage-device-01-mobile.jpg", featured: true, order: 7, quickFilters: qf(),
    subcategories: [{ slug: "massage", name: { ar: "مساج", en: "Massage" } },{ slug: "roller", name: { ar: "أسطوانة", en: "Roller" } }] },
  { id: "cat-apparel-footwear-bags", slug: "apparel-footwear-bags", name: { ar: "الملابس والأحذية والحقائب", en: "Apparel, Footwear & Bags" }, image: "/images/products/apparel-footwear-bags/sports-jersey-01-mobile.jpg", featured: true, order: 8, quickFilters: qf(),
    subcategories: [{ slug: "apparel", name: { ar: "ملابس", en: "Apparel" } },{ slug: "bags", name: { ar: "حقائب", en: "Bags" } },{ slug: "footwear", name: { ar: "أحذية", en: "Footwear" } }] },
];
