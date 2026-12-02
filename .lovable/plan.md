# Wishlist + AI shopping advisor

Product ratings and reviews already exist on product pages, so they are not part of this plan.

## 1. Wishlist (fully in the browser, like the cart)
- Heart button on every product card: home rails, promo cards, category, collection and search pages. One tap saves; tap again removes. A short "Saved to wishlist" confirmation with an Undo option.
- Heart button on the product page next to Add to cart.
- Heart icon with a count in the header (and in the phone menu), opening the new Wishlist page.
- Wishlist page (`/account/wishlist`, reachable as a guest too): grid of saved items showing current price, sale badge and stock. Each item has "Add to cart" (opens the size/colour picker when needed) and "Remove". There is also "Clear all", and an empty state with a link back to shopping.
- Saved items survive reloads. Guests keep theirs on the device; when a demo shopper signs in, guest items merge into their list.
- Added to the account area menu.

## 2. AI shopping advisor (the one approved server exception)
- "Find my gear" entry: a button in the header and a block on the home page below the benefits row.
- Opens a panel where the shopper fills in three things: Occasion (free text plus quick chips such as Running, Gym, Football match, Gift), Style (chips plus text) and Budget (OMR maximum). Then they press "Get recommendations".
- The AI sees only the in-stock catalogue (names, category, tags, current sale price, sizes) and the shopper's answers. It returns 3–6 product picks, each with one sentence on why it fits, in the shopper's current language.
- Results show as normal product cards (with the heart and quick add) plus the reason line. Only real catalogue products within budget are shown; anything else the AI returns is dropped.
- A loading state while it thinks. Clear messages when nothing matches, when the AI is busy (try again shortly), or when AI credits run out. The shopper's answers are kept so they can adjust and retry.

## Technical details
- Wishlist: new persisted Zustand store `src/store/wishlist.ts` (skipHydration, rehydrated in `__root` like other stores; keyed per session user with guest merge on sign-in in `shop-actions`). `WishlistButton` component used in `ProductCard`, `PromoPair`, product page. Route `src/routes/_shop/account/wishlist.tsx`; check the account layout lets guests view this one child.
- Wishlist rules (toggle, no duplicates, merge on sign-in, drop products no longer in catalogue) as pure helpers in `selectors.ts` with tests in `src/test`.
- Advisor: `bun add @lovable.dev/ai-gateway`; ensure `LOVABLE_API_KEY`; default chat model on the Responses surface with streaming read to completion on the server, JSON schema output `{ picks: [{ productId, reason }] }`.
- `src/lib/advisor.functions.ts` (createServerFn, Zod-validated input: occasion, style, budget, lang, compact catalogue sent from the client store so admin-added products count). Server re-validates ids and budget; client filters again against the store.
- Map GatewayError to friendly messages (rate limit, credits, other). No timeouts or auto-retries.
- UI in `src/components/shop/advisor/`; all strings in ar/en locale files; prices via `<Price>`.
- Update AGENTS.md "No backend" rule to record the advisor exception.
- Check in browser: save/remove from home and listings, wishlist page after reload, Arabic + English; advisor end-to-end with one real request.
