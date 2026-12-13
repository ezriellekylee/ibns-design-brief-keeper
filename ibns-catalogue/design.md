# IBNS (ابن الصحراء) — Storefront `design.md`

**UI only. No database. No server code.** This file is the build brief for lovable.dev: upload the `public/` folder (images and brand files) next to it, paste this file as the prompt, and attach `src/data/products.ts` (generated from the verified data in Appendix A).

> Everything below that is a **measurement** (colours, prices, codes, counts, phone, handle) was read from your Instagram posts. Everything marked **Proposal** is my suggestion and is meant to be changed. English product names and all UI labels are **my translations** of the Arabic on your posts.

---

## 1. Hard rules

| Rule | Value |
|---|---|
| Scope | Storefront UI + a **mock, in-memory data layer**. No database, no API calls, no authentication, no payment gateway, no server. |
| Stack | React + TypeScript + Vite + Tailwind CSS + react-router, as a **PWA** (installable from any browser, no app-store download). |
| Languages | Arabic (**default**, RTL) and English (LTR). Switchable at any time; choice remembered on the device. |
| Breakpoints | **Mobile** < 768 px · **Tablet** 768–1023 px · **Desktop** ≥ 1024 px (Tailwind: base / `md` / `lg`). |
| Currency | OMR, printed as `OMR 0.000` (three decimals) in both languages. |
| Images | Every product has three square JPGs (800 / 1200 / 1600 px). Use `srcset`; never stretch a smaller file. |
| Shop contact (printed on every post) | WhatsApp **+968 98090989** · Instagram **@ibn.s_sports** |

## 2. Brand tokens

**Measured** from the logo file you supplied and from your website hero images (pixel samples):

| Token | Value | Source |
|---|---|---|
| `ibns-maroon` | `#560014` | logo gradient, left end |
| `ibns-maroon-mid` | `#810023` | logo gradient, middle |
| `ibns-crimson` | `#C50034` | logo gradient, right end |
| `ibns-ink` | `#372E2D` | hero splash ink |
| `ibns-studio` | `#F7F6F5` | hero off-white studio |
| `ibns-studio-mid` | `#EEECE9` | hero studio, centre |
| `ibns-sky` | `#AF381E` | hero sunset sky |
| `ibns-stands` | `#2F1C1D` | hero stadium stands |
| `ibns-grass` | `#522C09` | hero pitch |

**Proposal (not measured, derived/chosen by me):** text `#2A0A10`, surface `#FFFFFF`, border `#E7E0E1`, success `#1E7B4F`, error `#B3261E`.
**Proposal – fonts (your brand fonts were not supplied):** Arabic `Cairo`, Latin `Inter`; load with `display=swap` and cache them in the service worker.

```ts
// tailwind.config.ts
import type { Config } from "tailwindcss";
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    screens: { md: "768px", lg: "1024px" },          // mobile < 768 = base
    extend: {
      colors: {
        ibns: {
          maroon: "#560014",        // logo gradient, left end (measured)
          "maroon-mid": "#810023",  // logo gradient, middle (measured)
          crimson: "#C50034",       // logo gradient, right end (measured)
          ink: "#372E2D",           // hero splash ink (measured)
          studio: "#F7F6F5",        // hero off-white studio (measured)
          "studio-mid": "#EEECE9",  // hero off-white studio, centre (measured)
          sky: "#AF381E",           // hero sunset sky (measured)
          stands: "#2F1C1D",        // hero stadium stands (measured)
          grass: "#522C09",         // hero pitch (measured)
          text: "#2A0A10",          // proposal
          border: "#E7E0E1",        // proposal
        },
      },
      backgroundImage: {
        "ibns-logo-gradient": "linear-gradient(90deg,#560014 0%,#810023 50%,#C50034 100%)",
      },
      fontFamily: { ar: ["Cairo", "sans-serif"], en: ["Inter", "sans-serif"] },
      borderRadius: { card: "16px" },
    },
  },
} satisfies Config;
```

## 3. Assets (already edited, ready to upload)

```
public/
  images/
    brand/
      ibns-logo-crimson.png      # transparent, logo gradient colours, for light backgrounds
      ibns-logo-white.png        # transparent, for dark / photo backgrounds
      icons/ icon-192.png icon-512.png icon-maskable-512.png apple-touch-icon.png favicon-32.png
      backgrounds/ ibns-bg-<name>.jpg                        # optional decorative brand plates for sections/banners (NOT used behind products)
    hero/                         # 20 text-free hero JPGs (football, boots, players-1, players-2) + 6 boots JPGs WITH the approved text (`ibns-hero-boots-{desktop|tablet|mobile}-{ar|en}-text.jpg`)
    products/
      <category-slug>/<product-slug>-mobile.jpg    # 800 × 800
      <category-slug>/<product-slug>-tablet.jpg    # 1200 × 1200
      <category-slug>/<product-slug>-desktop.jpg   # 1600 × 1600
src/data/products.ts              # 79 products + 8 categories (generated from Appendix A)
```

**How the product images were made (catalogue v2 — studio style).** Only the **primary product** (or the primary athlete / body part wearing it) was extracted from each Instagram post. Everything else was removed: the Instagram frame, the yellow / grey flyer template, the top IBNS logo, the Arabic banners, price / quantity / code pills, phone numbers, dotted accents, diagonal stripes, liquid splashes, the watermark pattern, and every secondary inset or duplicate smaller figure. **The shop's IBNS watermark overlays were retouched away** (inpainted with the surrounding fabric, rubber, plastic or metal texture). **The IBNS logos that are really printed on the sold items — the red jersey chest (`sports-jersey-01`) and the maroon kit chest and shorts band (`sports-kit-01`) — are kept and visible.** Shapes, stitching and colours of the products were not changed.

Each subject sits on one **seamless matte warm off-white studio backdrop, `#F4F2F2`**, with an ultra-soft floor horizon, neutral-warm ambient light, and a **tight ambient-occlusion contact shadow** (plus a very soft broader shadow) under every point where the product touches the surface, so nothing floats. No coloured pattern, stripe or splash overlaps any product, and the photos carry no price, size, weight or dimension text (those come from the data, see *Specs*) and no shop watermark. All images are 1:1, 1600 / 1200 / 800 px JPEG. Because the backdrop is the same for all 79 products, there is **no per-product background field** any more; `PRODUCT_IMAGE_BG = "#F4F2F2"` in `types.ts` is the colour to use for card and image wells so the photo edges are invisible.

Products photographed on a limb (supports on arms, legs, hands, shoulders) are cropped where the original photo cut the limb; the limb fades softly into the backdrop there and has **no ground shadow** because it does not touch the floor. The brand plates in `public/images/brand/backgrounds/` are kept only as optional decoration for sections and banners; no product uses them.

Third-party marks printed on the products by their manufacturers (Nike, Molten, LiveUp, Ninja, XS, York and so on) are **kept as photographed**. Names, prices and codes are rendered by the UI so they can be translated and edited.

### Specs (weight, height, length, depth, capacity)

The photos no longer carry any measurement text, so every measurement is **structured data** (`specs` in `products.json` / `products.ts`) and the UI prints it next to the photo:

```ts
export type SpecKind = "weight" | "height" | "length" | "depth" | "dimensions" | "size" | "sizes" | "capacity";
export type Spec = { kind: SpecKind; value: string; source?: string }; // value in English units: "2.5 kg", "43 cm", "30 players"
```

* **Card:** one white chip at the bottom-start corner of the photo, e.g. `2.5 كجم` / `2.5 kg`, `الارتفاع 43 سم` / `Height 43 cm`, `الأبعاد 40 × 60 سم`. Priority when a product has several: weight, capacity, dimensions, height, length, size, sizes, depth. Products with no printed measurement show no chip.
* **Product page:** the spec table lists code, every spec row (labelled), then pieces.
* **Cart and order-recorded page:** the line reads `name — variant (code) — الوزن 2.5 كجم`.
* **Search:** matches the value and the label in both languages (`kg`, `كجم`, `weight`, `الوزن`).
* **Units in Arabic:** `kg` → `كجم`, `cm` → `سم`, `players` → `لاعب`, `Size 5` → `مقاس 5`. These Arabic words are the designer's translation — please review.
* **Source of every value:** `IBNS-product-specs.csv` lists all 79 products with the spec as printed and where it was printed (`pill`, `tag`, `printed arrow on photo`, `printed on post`). Nothing was measured or estimated.
* **Where the arrows were on the photo (not on a pill):** hand pumps NQ3011 = 43 cm and NQ032 = 34 cm (one vertical arrow each → labelled *Height*); iron goals = 80 cm (vertical arrow → *Height*), 120 cm (arrow along the front → *Length*), 55 cm (arrow along the side → *Depth*); stopwatch printed "تخزين 30 لاعب" → *Capacity 30 players*. The labels height / length / depth are read from the direction of each arrow.
* **Single "CM" pills** (foldable trampoline 100, trampoline with handlebar 115, balance disc 33, rebound wall 100, basketball hoop 45, massage roller 45) do not say whether the number is length, height or diameter, so they are shown as neutral *Size*.
* The iron-goals pill `120X80` was previously stored as a code; it is now `length 120 cm` / `height 80 cm` and the code is empty.

**Logo.** `ibns-logo-*.png` are the logo you supplied, isolated onto a transparent background and upscaled 4×. Replace with your original vector artwork when you have it; keep the same file names.

**Responsive image component (use everywhere a product image appears):**

```tsx
// src/components/ProductImage.tsx
import type { Product } from "@/data/products";
type Props = { product: Product; lang: "ar" | "en"; priority?: boolean; sizes?: string };
export function ProductImage({ product, lang, priority = false, sizes }: Props) {
  const { mobile, tablet, desktop } = product.images;
  return (
    <img
      src={tablet}
      srcSet={`${mobile} 800w, ${tablet} 1200w, ${desktop} 1600w`}
      sizes={sizes ?? "(min-width:1024px) 25vw, (min-width:768px) 33vw, 50vw"}
      width={1600}
      height={1600}
      alt={product.alt[lang]}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : "auto"}
      decoding="async"
      className="aspect-square w-full rounded-card object-cover"
    />
  );
}
```

Grid columns: **mobile 2 · tablet 3 · desktop 4** (product page: image full width on mobile, 50 % on tablet and desktop).

## 4. Catalogue sections (**Proposal** — my grouping of the 79 products; edit freely)

| Slug | Arabic | English | Products |
|---|---|---|---|
| `footballs` | كرة القدم | Footballs | 13 |
| `pumps-gauges` | المنافيخ والمقاييس | Pumps & Gauges | 4 |
| `supports-protectors` | الدعامات والواقيات | Supports & Protectors | 20 |
| `fitness-training` | اللياقة والتمارين | Fitness & Training | 17 |
| `weights-strength` | الأوزان والقوة | Weights & Strength | 7 |
| `team-sports` | معدات الفرق الرياضية | Team-Sports Equipment | 11 |
| `massage-recovery` | المساج والتعافي | Massage & Recovery | 2 |
| `apparel-footwear-bags` | الملابس والأحذية والحقائب | Apparel, Footwear & Bags | 5 |

## 5. Data model

```ts
// src/data/types.ts
export type Lang = "ar" | "en";
export type Category = { slug: string; name: Record<Lang, string>; count: number };
export type Product = {
  id: string;               // "P001"…
  slug: string;             // used in the URL and image file names
  category: string;         // Category.slug
  sub: string;              // sub-group, e.g. "knee"
  name: Record<Lang, string>;   // ar = banner text from the post; en = translation
  variant: string;          // visible variant detail, English only
  priceOMR: number;         // from the price pill
  count: number | null;     // the number printed after "العدد :" — null when the post has none
  code: string | null;      // model code from the third pill
  size: string | null;      // size / weight / dimensions pill or size line (kept for search; the UI shows `specs`)
  specs?: Spec[];           // structured measurements: weight, height, length, depth, dimensions, size, sizes, capacity
  note?: string;            // extra text printed on the post
  images: { mobile: string; tablet: string; desktop: string };
  alt: Record<Lang, string>;
};
```

"العدد" (count) is shown exactly as printed on the post, labelled **Pieces / العدد**. Two posts (sports bag, walking shoe) have no count pill: do not invent one.

## 6. Pages and routes

| Route | Page | Content |
|---|---|---|
| `/` | Home | Hero slider (images in `images/hero`, `-ar` / `-en` variants per language, `mobile` file below 768 px; the boots slide uses the `-text.jpg` images, whose text is part of the picture, and the slide links to `/shop/footballs`), category tiles, "all products" grid preview, contact strip. |
| `/shop` | Catalogue | All products; category chips; text search (Arabic, English, model code); sort (default / price ↑ / price ↓); grid 2/3/4. |
| `/shop/:category` | Category | Same page filtered. Supports also get sub-filters (knee, elbow, wrist, shoulder, finger, foot, leg, face). |
| `/product/:slug` | Product | Large image, name, variant, price, spec rows (code, then each `specs` row: weight / height / length / depth / dimensions / size / capacity, then pieces), add to cart, same-category products. |
| `/cart` | Cart | Lines, quantity stepper, remove, total, **Checkout** (records the order on the device only). |
| `/wishlist` | Wishlist | Saved products (this device only). |
| `/contact` | Contact | WhatsApp and Instagram contact links (contact only, not ordering). |
| `*` | Not found | Link back to `/shop`. |

## 7. Components and responsive behaviour

| Component | Mobile (<768) | Tablet (768–1023) | Desktop (≥1024) |
|---|---|---|---|
| `Header` | Logo, menu button, cart, language switch. Menu opens as a full-height drawer from the start edge. | Logo, inline links, search icon, cart, language. | Logo, links, inline search, wishlist, cart, language. |
| `Hero` | `*-mobile.jpg` (boots: `*-mobile-{lang}-text.jpg`), swipeable, dots. | `*-tablet-{lang}.jpg`. | `*-desktop-{lang}.jpg`, arrows + dots. |
| `CategoryTiles` | 2 columns | 4 columns | 4 columns |
| `ProductCard` | 2-column grid; image, name, price, add button. | 3-column | 4-column |
| `Filters` | Bottom sheet | Side sheet | Left (LTR) / right (RTL) sticky column |
| `ProductPage` | Stacked | Two columns 50/50 | Two columns 50/50, sticky info |
| `CartDrawer` | Full-screen | 420 px side drawer | 420 px side drawer |
| `Footer` | Stacked | Two columns | Four columns |

Rules: use **logical** Tailwind utilities (`ms-*`, `me-*`, `ps-*`, `pe-*`, `start-*`, `end-*`, `text-start`) so RTL needs no duplicate styles; mirror directional icons (arrows, chevrons) in RTL; touch targets ≥ 44 px; visible focus ring; respect `prefers-reduced-motion`.

## 8. Language and direction

```tsx
// src/i18n/LangProvider.tsx
import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { dict } from "./dict";
type Lang = "ar" | "en";
const Ctx = createContext<{ lang: Lang; setLang: (l: Lang) => void; t: (k: keyof typeof dict.en) => string }>(null!);
export const useLang = () => useContext(Ctx);
export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>(() => {
    try { return (localStorage.getItem("ibns.lang") as Lang) || "ar"; } catch { return "ar"; }   // Arabic is the default
  });
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    document.body.classList.toggle("font-ar", lang === "ar");
    document.body.classList.toggle("font-en", lang === "en");
    try { localStorage.setItem("ibns.lang", lang); } catch {}
  }, [lang]);
  const t = (k: keyof typeof dict.en) => dict[lang][k];
  return <Ctx.Provider value={{ lang, setLang, t }}>{children}</Ctx.Provider>;
}
```

```ts
// src/i18n/dict.ts  (UI labels are my translations — please review)
export const dict = {
  ar: {
    shop: "المتجر", home: "الرئيسية", contact: "تواصل معنا", cart: "السلة", wishlist: "المفضلة",
    search: "ابحث بالاسم أو الرمز", sort: "ترتيب", sortDefault: "الافتراضي", sortPriceAsc: "السعر: الأقل أولاً", sortPriceDesc: "السعر: الأعلى أولاً",
    all: "الكل", addToCart: "أضف إلى السلة", price: "السعر", pieces: "العدد",
    code: "الرمز", size: "المقاس", total: "المجموع", remove: "إزالة", emptyCart: "السلة فارغة", related: "منتجات مشابهة",
    language: "English", noResults: "لا توجد نتائج", instagram: "إنستغرام", whatsapp: "واتساب",
  },
  en: {
    shop: "Shop", home: "Home", contact: "Contact", cart: "Cart", wishlist: "Wishlist",
    search: "Search by name or code", sort: "Sort", sortDefault: "Default", sortPriceAsc: "Price: low to high", sortPriceDesc: "Price: high to low",
    all: "All", addToCart: "Add to cart", price: "Price", pieces: "Pieces",
    code: "Code", size: "Size", total: "Total", remove: "Remove", emptyCart: "Your cart is empty", related: "Related products",
    language: "العربية", noResults: "No results", instagram: "Instagram", whatsapp: "WhatsApp",
  },
} as const;
```

Format money everywhere with one helper: `export const omr = (n: number) => \`OMR ${n.toFixed(3)}\`;`

## 9. Client state (no database)

Cart and wishlist live in React context. Optional: mirror them to `localStorage` (wrapped in try/catch) so they survive a refresh **on that device only**. Nothing is sent anywhere.

```ts
// src/state/cart.ts
export type CartLine = { productId: string; qty: number };
export const addLine = (lines: CartLine[], id: string): CartLine[] =>
  lines.some(l => l.productId === id) ? lines.map(l => l.productId === id ? { ...l, qty: l.qty + 1 } : l) : [...lines, { productId: id, qty: 1 }];
export const setQty = (lines: CartLine[], id: string, qty: number): CartLine[] =>
  qty <= 0 ? lines.filter(l => l.productId !== id) : lines.map(l => l.productId === id ? { ...l, qty } : l);
```

## 10. Ordering (**no WhatsApp ordering**)

By your instruction the shop has **no WhatsApp ordering**: no "Order on WhatsApp" button, no pre-filled message, no `wa.me` order link, on any page. Checkout (`/checkout`) collects name, optional phone, receiving method and a note, records the order in the browser (`localStorage`, key `ibns.orders`), clears the cart and opens `/order/IBNS-YYYYMMDD-NNN`, which lists the lines, specs, total and the sentence "saved on this device only, not sent to the shop". There is no payment and no database.

**Consequence:** in this build the shop does not receive orders. Before launch a real channel must be added (e-mail, a form service or a backend). The WhatsApp number remains only as a plain contact link (top bar, footer, Home tile, Contact page).

## 11. Mock data layer ("backend", UI only)

A thin async facade over the static data file, shaped like a future API so a real backend could replace it later without touching components. **It performs no network request.**

```ts
// src/services/catalogue.ts
import { products, categories } from "@/data/products";
import type { Product, Category } from "@/data/types";
export type Query = { category?: string; sub?: string; q?: string; sort?: "default" | "asc" | "desc" };
const norm = (s: string) => s.normalize("NFKD").replace(/[ً-ٟـ]/g, "").toLowerCase();
export const listCategories = async (): Promise<Category[]> => categories;
export const getProduct = async (slug: string) => products.find(p => p.slug === slug) ?? null;
export async function listProducts(q: Query = {}): Promise<Product[]> {
  let r = products.filter(p => (!q.category || p.category === q.category) && (!q.sub || p.sub === q.sub));
  if (q.q) { const n = norm(q.q); r = r.filter(p => norm([p.name.ar, p.name.en, p.variant, p.code ?? "", p.size ?? ""].join(" ")).includes(n)); }
  if (q.sort === "asc") r = [...r].sort((a, b) => a.priceOMR - b.priceOMR);
  if (q.sort === "desc") r = [...r].sort((a, b) => b.priceOMR - a.priceOMR);
  return r;
}
```

## 12. PWA

```ts
// vite.config.ts  (npm i -D vite-plugin-pwa)
import { VitePWA } from "vite-plugin-pwa";
VitePWA({
  registerType: "autoUpdate",
  includeAssets: ["images/brand/icons/favicon-32.png", "images/brand/icons/apple-touch-icon.png"],
  manifest: {
    name: "IBNS ابن الصحراء", short_name: "IBNS", lang: "ar", dir: "rtl",
    start_url: "/", scope: "/", display: "standalone",
    background_color: "#560014", theme_color: "#560014",
    icons: [
      { src: "/images/brand/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/images/brand/icons/icon-512.png", sizes: "512x512", type: "image/png" },
      { src: "/images/brand/icons/icon-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  },
  workbox: {
    navigateFallback: "/index.html",
    runtimeCaching: [
      { urlPattern: ({ url }) => url.pathname.startsWith("/images/"), handler: "CacheFirst",
        options: { cacheName: "ibns-images", expiration: { maxEntries: 400, maxAgeSeconds: 60 * 60 * 24 * 30 } } },
      { urlPattern: ({ url }) => /fonts\.(googleapis|gstatic)\.com/.test(url.host), handler: "StaleWhileRevalidate", options: { cacheName: "ibns-fonts" } },
    ],
  },
});
```

`index.html`: `<meta name="viewport" content="width=device-width, initial-scale=1">`, `<meta name="theme-color" content="#560014">`, `<link rel="apple-touch-icon" href="/images/brand/icons/apple-touch-icon.png">`, `<html lang="ar" dir="rtl">`.

## 13. Acceptance checklist

1. The site opens in Arabic, RTL; the language button switches to English, LTR; the choice survives a refresh.
2. At 390 px, 820 px and 1280 px wide the grid shows 2, 3 and 4 columns, with no horizontal scroll.
3. Browser dev tools show the 800 px file loading on a phone, 1200 px on a tablet, 1600 px on desktop.
4. Every product page shows the price as `OMR 0.000`, the model code and size only where Appendix A has one, and the count only where it has one.
5. Search finds products by Arabic name, English name and model code (for example `NH751`).
6. The cart total equals the sum of price × quantity; **Checkout** records the order and opens the order page; no WhatsApp order button or message exists.
7. The site can be installed from the browser menu and reopens offline with the images already viewed.
8. There is no database, no API request and no sign-in anywhere in the project.

## 14. Open items and defaults I took

* **Third-party marks kept; IBNS watermark overlays removed; IBNS logos printed on the products kept.** Manufacturer logos printed on products stay. IBNS logos that are printed on the jersey and the kit (chest, shorts band) are visible again. The IBNS marks on the body-shaping shirt, the bag and the shoe are shop watermark overlays and stay removed — tell me if any of them are really printed on the item.
* **Logo** is the file you supplied, isolated onto a transparent background and upscaled 4×; swap in your vector original when you have it (same file names).
* **Product backdrop** is one neutral studio colour, `#F4F2F2`, for all 79 photos (see section 3).
* **Secondary pictures were removed** (insets, extra people, duplicate smaller items). Exceptions: P015 pump shows the body only (balls and cord removed); P014 gauge shows the gauge and its adapters only; P055 shows both ankle-weight views.
* **Limb crops** fade out where the original post cut the limb and have no ground shadow.
* **Categories, English names, UI labels are my translations/grouping.**
* **WhatsApp ordering was removed on your instruction;** orders are not delivered anywhere yet (see section 10). Telephone and e-mail are not printed on the posts, so they are not in this file; add them in `src/config/site.ts` if wanted.
* **Image sharpness is limited by the source.** The inputs were ~1,000 px Instagram screenshots; the outputs are sharp and clean at all three sizes but cannot add detail that the screenshot never held. Original product photos would look better.
* The Instagram label "AI content" appears on the original post for wrist support NH751.

---

## Appendix A — Verified product data (79 products)

Each row was transcribed twice, independently, from the posts, and the two readings agree on every price, count and code. *Pieces* = the number after "العدد :"; *—* = none printed.

| ID | Category | Arabic name | English name | Variant | OMR | Pieces | Code | Size | Note | Slug |
|---|---|---|---|---|---|---|---|---|---|---|
| P001 | footballs | كرة قدم | Football | ACENTEC, white/blue | 23.000 | 1 | 4900 | — | — | `football-01` |
| P002 | footballs | كرة قدم | Football | AFC Asian Qualifiers | 32.000 | 1 | 5000 | — | — | `football-02` |
| P003 | footballs | كرة قدم | Football | white/pink/black | 3.500 | 1 | — | 5 | — | `football-03` |
| P004 | footballs | كرة قدم | Football | white/blue/yellow | 3.500 | 1 | — | 5 | — | `football-04` |
| P005 | footballs | كرة قدم | Football | white/blue/pink/green | 3.500 | 1 | — | 5 | — | `football-05` |
| P006 | footballs | كرة قدم | Football | Vantaggio, orange/white | 5.000 | 1 | — | 5 | — | `football-06` |
| P007 | footballs | كرة قدم | Football | Molten Vantaggio Official Match Ball, blue | 5.000 | 1 | — | 5 | — | `football-07` |
| P008 | footballs | كرة قدم | Football | Molten AFC Champions League, gold | 5.000 | 1 | — | 5 | — | `football-08` |
| P009 | footballs | كرة قدم | Football | Molten AFC 5000, blue | 5.000 | 1 | — | 5 | — | `football-09` |
| P010 | footballs | كرة قدم | Football | Molten, blue/white | 7.000 | 1 | — | 5 | — | `football-10` |
| P011 | footballs | كرة قدم | Football | Molten Vantaggio, blue/white | 7.000 | 1 | — | 5 | — | `football-11` |
| P012 | footballs | كرة قدم | Football | Molten Vantaggio, red/white | 7.000 | 1 | — | 5 | — | `football-12` |
| P013 | footballs | كرة قدم | Football | Molten Vantaggio, yellow/black | 7.000 | 1 | — | 5 | — | `football-13` |
| P014 | pumps-gauges | مقياس ضغط الكور | Ball pressure gauge | — | 2.500 | 1 | MK-872 | — | — | `ball-pressure-gauge-01` |
| P015 | pumps-gauges | منفاخ كهربائي | Electric pump | — | 15.000 | 1 | CM-0830 | — | — | `electric-pump-01` |
| P016 | pumps-gauges | منفاخ يدوي | Hand pump | NQ3011 (43 cm) | 3.000 | 1 | NQ3011 | — | — | `hand-pump-01` |
| P017 | pumps-gauges | منفاخ يدوي | Hand pump | NQ032 (34 cm) | 3.000 | 1 | NQ032 | — | — | `hand-pump-02` |
| P018 | supports-protectors | دعامة الإصبع | Finger support | thumb splint, beige | 1.500 | 1 | 8372 | — | — | `finger-support-01` |
| P019 | supports-protectors | دعامة الأصابع | Finger supports | blue, pack of 10 | 1.500 | 10 | NH735 | — | — | `finger-supports-01` |
| P020 | supports-protectors | دعامة الركبة | Knee support | spring-stabiliser, black | 3.500 | 2 | PRO-3011 | — | — | `knee-support-01` |
| P021 | supports-protectors | دعامة الركبة | Knee support | padded, black | 2.000 | 2 | PRO-7791 | — | — | `knee-support-02` |
| P022 | supports-protectors | دعامة الركبة | Knee support | blue sleeve | 1.500 | 2 | XS136 | — | — | `knee-support-03` |
| P023 | supports-protectors | دعامة الركبة | Knee support | padded, black/white | 2.500 | 2 | NH251 | S-M-L | — | `knee-support-04` |
| P024 | supports-protectors | دعامة الركبة | Knee support | patella strap, black | 1.500 | 1 | NH722 | — | — | `knee-support-05` |
| P025 | supports-protectors | دعامة القدم | Foot support | blue/black sleeve | 1.500 | 2 | XS138 | — | — | `foot-support-01` |
| P026 | supports-protectors | دعامة المرفق | Elbow support | blue/black sleeve | 1.500 | 2 | XS132 | — | — | `elbow-support-01` |
| P027 | supports-protectors | دعامة المرفق | Elbow support | strap, black | 2.000 | 1 | LS5756 | — | — | `elbow-support-02` |
| P028 | supports-protectors | دعامة المرفق | Elbow support | padded sleeve, black | 2.000 | 1 | LS5798 | — | — | `elbow-support-03` |
| P029 | supports-protectors | دعامة المعصم | Wrist support | grey/orange wrap | 2.000 | 1 | LS5632 | — | — | `wrist-support-01` |
| P030 | supports-protectors | دعامة المعصم | Wrist support | grey wrap | 1.500 | 1 | LS5671 | — | — | `wrist-support-02` |
| P031 | supports-protectors | دعامة المعصم | Wrist support | blue palm sleeves | 1.500 | 2 | NH751 | — | Instagram label on the original post: "AI content" | `wrist-support-03` |
| P032 | supports-protectors | دعامة المعصم | Wrist support | black wrap | 1.500 | 1 | NH703 | — | — | `wrist-support-04` |
| P033 | supports-protectors | دعامة المعصم | Wrist support | beige sleeve | 1.000 | 1 | NH211 | S-M-L | — | `wrist-support-05` |
| P034 | supports-protectors | دعامة الكتف | Shoulder support | double shoulder, black | 4.000 | 1 | NH746 | M-L-XL | — | `shoulder-support-01` |
| P035 | supports-protectors | دعامة الكتف | Shoulder support | single shoulder, black | 3.000 | 1 | NH745 | M-L-XL | — | `shoulder-support-02` |
| P036 | supports-protectors | دعامة الساق | Leg support | beige sleeve | 1.500 | 1 | NH266 | S-M-L | — | `leg-support-01` |
| P037 | supports-protectors | قناع واقي الأنف | Nose-guard mask | black | 5.000 | 1 | CM-S099 | — | — | `nose-guard-mask-01` |
| P038 | fitness-training | شريط التقوية | Resistance band | XL, grey | 1.500 | 1 | LS3204 | XL | — | `resistance-band-01` |
| P039 | fitness-training | شريط التقوية | Resistance band | L, blue | 1.500 | 1 | LS3204 | L | — | `resistance-band-02` |
| P040 | fitness-training | شريط التقوية | Resistance band | M, green | 1.500 | 1 | LS3204 | M | — | `resistance-band-03` |
| P041 | fitness-training | شريط التقوية | Resistance band | S, pink | 1.500 | 1 | LS3204 | S | — | `resistance-band-04` |
| P042 | fitness-training | حزام تمارين القفز | Jump-training belt | — | 5.000 | 1 | — | — | — | `jump-training-belt-01` |
| P043 | fitness-training | حبل نط | Skipping rope | — | 1.000 | 1 | 855 | — | — | `skipping-rope-01` |
| P044 | fitness-training | ترامبولين قابل للطي | Foldable trampoline | — | 20.000 | 1 | — | 100 CM | — | `foldable-trampoline-01` |
| P045 | fitness-training | ترامبولين | Trampoline | with handlebar | 35.000 | 1 | — | 115 CM | — | `trampoline-01` |
| P046 | fitness-training | دراجة الرياضة والتأهيل | Exercise & rehabilitation bike | — | 12.000 | 1 | — | — | — | `exercise-and-rehabilitation-bike-01` |
| P047 | fitness-training | كرسي ايروبيك | Aerobic step | — | 7.000 | 1 | 20142 | 68x28x15CM | — | `aerobic-step-01` |
| P048 | fitness-training | جهاز تمارين متعدد | Multi-exercise device | — | 1.500 | 1 | LE10 | — | — | `multi-exercise-device-01` |
| P049 | fitness-training | مسند ضغط | Push-up stand | — | 1.500 | 2 | 1107 | — | — | `push-up-stand-01` |
| P050 | fitness-training | آلة شد البطن | Abdominal machine | — | 10.000 | 1 | LS9030 | — | — | `abdominal-machine-01` |
| P051 | fitness-training | عجلة شد البطن | Ab wheel | — | 1.500 | 1 | 1601 | — | — | `ab-wheel-01` |
| P052 | fitness-training | مسند بلانك | Plank support | — | 4.000 | 1 | — | — | — | `plank-support-01` |
| P053 | fitness-training | كرة توازن | Balance ball | blue spiked disc | 3.000 | 1 | — | 33 CM | — | `balance-ball-01` |
| P054 | fitness-training | كرة توازن | Balance ball | dome with straps | 20.000 | 1 | 6368 | — | — | `balance-ball-02` |
| P055 | weights-strength | وزن رمل للتأهيل | Rehabilitation sand weight | — | 5.000 | 2 | — | 2.5KG | — | `rehabilitation-sand-weight-01` |
| P056 | weights-strength | قبضة تقوية اليد | Hand grip strengthener | — | 1.500 | 2 | N6317 | — | — | `hand-grip-strengthener-01` |
| P057 | weights-strength | كرة طبية | Medicine ball | — | 8.000 | 1 | — | 4 KG | — | `medicine-ball-01` |
| P058 | weights-strength | دنبل حديد | Iron dumbbell | — | 10.000 | 1 | — | 10 KG | — | `iron-dumbbell-01` |
| P059 | weights-strength | قرص أولمبي | Olympic plate | — | 3.000 | 1 | — | 2.5KG | — | `olympic-plate-01` |
| P060 | weights-strength | قرص وزن | Weight plate | — | 2.500 | 1 | — | 2.5 KG | — | `weight-plate-01` |
| P061 | weights-strength | حقيبة أوزان | Dumbbell set in case | — | 15.000 | 1 | — | 15 KG | — | `dumbbell-set-in-case-01` |
| P062 | team-sports | أهداف قابلة للطي | Foldable goals | — | 10.000 | 2 | — | — | — | `foldable-goals-01` |
| P063 | team-sports | أهداف حديد | Iron goals | — | 25.000 | 2 | — | H 80 × L 120 × D 55 cm | — | `iron-goals-01` |
| P064 | team-sports | حائط إرتداد | Rebound wall | — | 24.000 | 1 | — | 100 CM | — | `rebound-wall-01` |
| P065 | team-sports | شاخص مع قاعدة | Training dummy with base | — | 18.000 | 1 | — | — | — | `training-dummy-with-base-01` |
| P066 | team-sports | سبورة تدريب | Training board | — | 7.000 | 1 | — | 40x60CM | — | `training-board-01` |
| P067 | team-sports | لوحة نتائج | Scoreboard | — | 4.000 | 1 | — | — | — | `scoreboard-01` |
| P068 | team-sports | ساعة إيقاف | Stopwatch | — | 5.000 | 1 | FS-830 | — | Printed on the post: "تخزين 30 لاعب" (translation: stores 30 players) | `stopwatch-01` |
| P069 | team-sports | حلقة كرة سلة | Basketball hoop | — | 6.000 | 1 | — | 45 CM | — | `basketball-hoop-01` |
| P070 | team-sports | شبك تجميع الكور | Ball collection net | — | 1.000 | 1 | — | — | — | `ball-collection-net-01` |
| P071 | team-sports | سلة تجميع الكور | Ball collection basket | — | 30.000 | 1 | — | — | — | `ball-collection-basket-01` |
| P072 | team-sports | حقيبة تجميع الكور | Ball collection bag | — | 3.500 | 1 | — | — | — | `ball-collection-bag-01` |
| P073 | massage-recovery | جهاز مساج | Massage device | — | 2.500 | 1 | — | — | — | `massage-device-01` |
| P074 | massage-recovery | رول مساج | Massage roller | — | 3.000 | 1 | — | 45 CM | — | `massage-roller-01` |
| P075 | apparel-footwear-bags | فانيلة رياضية | Sports jersey | red | 4.000 | 1 | — | M-6XL | — | `sports-jersey-01` |
| P076 | apparel-footwear-bags | بدلة رياضية | Sports kit | maroon/white | 3.500 | 1 | — | M-2XL | — | `sports-kit-01` |
| P077 | apparel-footwear-bags | قميص شد الجسم | Body-shaping shirt | white and black | 3.500 | 1 | — | S-3XL | — | `body-shaping-shirt-01` |
| P078 | apparel-footwear-bags | حقيبة رياضية | Sports bag | black drawstring | 1.000 | — | — | 43x33CM | — | `sports-bag-01` |
| P079 | apparel-footwear-bags | حذاء مشي | Walking shoe | brown/black sandal | 9.000 | — | SS7650 | 40-45 | — | `walking-shoe-01` |

The `ibns-…-desktop.jpg` file of each product is at `public/images/products/<category>/<slug>-desktop.jpg` (and `-tablet`, `-mobile`).
