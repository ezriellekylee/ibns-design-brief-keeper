# Wishlist: keep items after sign-in + wishlist analytics

## 1. Keep wishlists after sign-in

Current state (checked in code): signing in already moves the guest list into the account list (`mergeGuestInto` in `signInCustomer`), account items stay first, duplicates are dropped and the guest list is emptied. What is missing:

- No feedback: the shopper isn't told their saved items came with them.
- Edge cases not tested: same product in both lists, empty account list, empty guest list, removed products, signing out then back in.

Changes:
- After sign-in, when guest items were carried over, show a short toast: "We added N saved items to your wishlist" (Arabic + English). Count only items that were new to the account.
- Signing out keeps the account list with the account; the guest list starts empty (no copy back), so nothing duplicates on the next sign-in.
- Undo on a toast made as a guest that fires after sign-in must not touch the account list (keep the owner captured at toggle time — already true; covered by a test).

## 2. Track wishlists

Three events through the app's built-in visit analytics (no outside service, no keys):

| Event | When | Properties |
|---|---|---|
| project.wishlist_item_saved | heart turned on (card, deal card, product page) | product_id, source, signed_in |
| project.wishlist_item_removed | heart turned off or Remove on Wishlist page | product_id, source, signed_in |
| project.wishlist_add_to_cart | product added to cart from the Wishlist page | product_id, signed_in |

- `source`: "card" | "product_page" | "wishlist_page" | "undo".
- "Clear all" fires one removal per item with source "wishlist_page".
- No personal data (no customer id, names or emails).
- Events only show up from the published app, not the editor preview.

## Technical details

- `src/lib/selectors.ts`: `mergeWishlists` unchanged; add `countNewItems(account, guest)` for the toast. Tests for the edge cases above in `src/test/selectors.test.ts`.
- `src/store/wishlist.ts`: `mergeGuestInto` returns the number added; `signInCustomer` shows the toast when > 0.
- `src/lib/shop-actions.ts`: `toggleWishlist(productId, source)` emits saved/removed via `window.__lovableEvents?.track?.(...)` after the toggle; Undo emits with source "undo".
- Add `track?` to the existing `LovableEvents` type in `src/lib/lovable-error-reporting.ts` (no second declaration).
- Wishlist page: wrap each item's add-to-cart (ProductCard quick add + variant picker) with an `onAdded` callback that fires `project.wishlist_add_to_cart`; ProductCard/VariantPicker get an optional `onAdded` prop, no other behaviour change.
- Register the three events in `.lovable/events.json` and run the schema check.
- New strings in `src/i18n/locales/{ar,en}.json`.
