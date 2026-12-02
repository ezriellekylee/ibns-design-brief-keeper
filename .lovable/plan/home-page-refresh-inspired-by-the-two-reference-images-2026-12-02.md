# Home page refresh inspired by the two reference images

Use the references only for structure and interaction patterns (no copying their text, brands or photos). Keep IBN.S colours, Arabic-first RTL, OMR prices and all existing sections and logic.

## What changes on the home page (top to bottom)

```text
[ Top strip: free delivery · secure payment · easy returns · support ]   (from "running" ref)
[ Big hero slider: 3 slides, headline, short text, Shop now button,     ]
[ product image, price badge, arrows + dots, auto-advance              ]   (both refs)
[ Trust/benefit row: 4–5 icon tiles                                     ]   (running ref)
[ Two promo cards side by side: sale deal + new arrival, with price     ]   (running ref)
[ Featured categories as tall image tiles with overlay title + button   ]   (gear ref)
[ Sale deals rail ]  [ Best selling ]  [ New arrivals ]  (existing, kept)
[ Full-width dark "lifestyle" banner with slogan + CTA                  ]   (gear ref)
[ Recommended ] [ Recently viewed ] [ Reviews ] [ Loyalty ] (existing)
```

## Interactivity added
- Hero slider: arrows, dots, swipe on phone, pause on hover/focus, auto-advance off when the user prefers reduced motion; arrows flip correctly in Arabic.
- Product cards: lift + second-angle zoom on hover, quick "add to cart" and wishlist buttons appearing on hover (always visible on touch), sale % badge.
- Section headings with a "View all" link and rail scroll arrows.
- Category tiles: image zoom on hover with overlay button.
- Subtle fade-up as sections scroll into view (disabled for reduced motion).

## Images
Generate 3 hero/banner sports photos plus a dark lifestyle banner (athletes, footwear, gym) in brand colours, since current product art is simple drawings. Clearly marked as sample imagery.

## Technical details
- New components in `src/components/shop/home/`: `TopStrip`, `HeroSlider`, `BenefitsRow`, `PromoPair`, `CategoryTiles`, `LifestyleBanner`, `Reveal`; wire into `src/routes/index.tsx`.
- Hero slides data in `src/data/promotions.ts` (bilingual), prices via `<Price>`, products/sale price via `selectors.ts`.
- Enhance `ProductCard.tsx` and `ProductRail.tsx` (scroll buttons using logical start/end).
- New strings in both `ar.json` and `en.json`; new tokens (hero overlay gradient, dark banner) in `styles.css`.
- Images via Lovable assets, `media-loading` skill for sizing to avoid page jumps; follow `auto-advancing-content` skill for the slider.
- Check in browser at desktop and phone widths, Arabic and English.
