# Wishlist

Product ratings and reviews already exist on product pages, so they are not part of this plan.

## 1. Wishlist (fully in the browser, like the cart)
- Heart button on every product card: home rails, promo cards, category, collection and search pages. One tap saves; tap again removes. A short "Saved to wishlist" confirmation with an Undo option.
- Heart button on the product page next to Add to cart.
- Heart icon with a count in the header (and in the phone menu), opening the new Wishlist page.
- Wishlist page (`/account/wishlist`, reachable as a guest too): grid of saved items showing current price, sale badge and stock. Each item has "Add to cart" (opens the size/colour picker when needed) and "Remove". There is also "Clear all", and an empty state with a link back to shopping.
- Saved items survive reloads. Guests keep theirs on the device; when a demo shopper signs in, guest items merge into their list.
- Added to the account area menu.

## Technical details
- Wishlist: new persisted Zustand store `src/store/wishlist.ts` (skipHydration, rehydrated in `__root` like other stores; keyed per session user with guest merge on sign-in in `shop-actions`). `WishlistButton` component used in `ProductCard`, `PromoPair`, product page. Route `src/routes/_shop/account/wishlist.tsx`; check the account layout lets guests view this one child.
- Wishlist rules (toggle, no duplicates, merge on sign-in, drop products no longer in catalogue) as pure helpers in `selectors.ts` with tests in `src/test`.
- UI in `src/components/shop/advisor/`; all strings in ar/en locale files; prices via `<Price>`.
- Check in browser: save/remove from home and listings, wishlist page after reload, Arabic + English.
