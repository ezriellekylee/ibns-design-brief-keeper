# Points on product pages, account page and cart subtotal

The 100 points = OMR 1.000 rate is confirmed and stays the default.

## What shoppers will see
1. **Product page** (under the price, next to Add to cart):
   - Signed-in loyalty member: "Your points: 420 (worth OMR 4.200)" plus "Earn 11 points with this item", updating with the selected size/colour price.
   - Guest or non-member: only "Earn 11 points" with a link to sign in / join.
2. **Account overview page**: a clear points balance card at the top (balance, its OMR value, tier) linking to points history. The existing loyalty widget stays below.
3. **Cart page**: a line directly beside/under the subtotal: "Your points: 420 · worth OMR 4.200" for members, so balance sits next to the subtotal in the summary box (not only in the separate widget).
4. All new text in Arabic and English, numbers and money via the existing formatters; checked at phone, tablet and desktop in both languages.

## Technical details
- New `PointsBalance` component in src/components/shop/ (variants: `inline` for cart/product, `card` for account), reading `useCustomer()` and `pointsPerOmr` from settings; value via a selector in src/lib/selectors.ts (`pointsValue(points, rate)`) and earn amount via the existing earn selector so storefront/admin agree.
- Product page: add to src/routes/_shop/product.$slug.tsx price block (both phone and desktop renders; useId if any field).
- Account: src/routes/_shop/account/index.tsx above `LoyaltyWidget`.
- Cart: `Totals` in src/components/shop/CartSummary.tsx gets an optional `showPoints` prop, enabled from cart.tsx only (checkout already shows spend control).
- Locale keys `loyalty.yourPoints`, `loyalty.worth`, `loyalty.earnOnItem`, `loyalty.joinToEarn` in ar/en.json.
- Tests: pointsValue (420 pts → OMR 4.200) and per-item earn in src/test.
- Browser check: member and guest, ar/en, 3 widths; cross-tab balance change after admin points adjustment.
