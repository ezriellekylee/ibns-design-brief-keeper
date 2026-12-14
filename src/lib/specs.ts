import type { Lang, Product, Spec, SpecKind } from "@/types";

const unitsAr: [RegExp, string][] = [[/\bkg\b/g, "كجم"], [/\bcm\b/g, "سم"], [/\bplayers\b/g, "لاعب"], [/^Size /, "مقاس "]];

/** "2.5 kg" -> "2.5 كجم" in Arabic; unchanged in English. */
export const specValue = (s: Spec, lang: Lang) => (lang === "ar" ? unitsAr.reduce((v, [re, to]) => v.replace(re, to), s.value) : s.value);

/** Which spec the product card shows (the one a customer compares most). */
const priority: SpecKind[] = ["weight", "capacity", "dimensions", "height", "length", "size", "sizes", "depth"];
export const cardSpec = (p: Pick<Product, "specs">): Spec | undefined =>
  p.specs && [...p.specs].sort((a, b) => priority.indexOf(a.kind) - priority.indexOf(b.kind))[0];
