export type Lang = "ar" | "en";
export type Category = { slug: string; name: Record<Lang, string>; count: number };
export type SpecKind = "weight" | "height" | "length" | "depth" | "dimensions" | "size" | "sizes" | "capacity";
/** value is stored in English units ("2.5 kg", "43 cm", "30 players"); the UI converts units to Arabic. source = where it was printed in the Instagram post. */
export type Spec = { kind: SpecKind; value: string; source?: string };
export type Product = {
  id: string; slug: string; category: string; sub: string;
  name: Record<Lang, string>; variant: string; priceOMR: number;
  count: number | null; code: string | null; size: string | null; note?: string | null;
  /** Structured measurements printed on the original post (weight, height, length, capacity ...). Show these on the card and product page. */
  specs?: Spec[];
  images: { mobile: string; tablet: string; desktop: string };
  alt: Record<Lang, string>;
};
/** Every catalogue photo is shot on this seamless matte studio backdrop. Use it as the card / image-well background. */
export const PRODUCT_IMAGE_BG = "#F4F2F2";
