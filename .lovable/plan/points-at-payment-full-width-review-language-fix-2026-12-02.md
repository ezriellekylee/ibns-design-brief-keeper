# Points at payment, full-width review, language fix

## 1. Earn at payment, spend any points as money off
- **Earn:** when a loyalty member places an order paid by card or wallet, points are added straight away (not on delivery). The amount uses the existing "points per OMR 1.000" rule. Cancelling or refunding the order takes those points back, with a note in the points history.
- **Spend:** a new "Use points" box at checkout and in the cart, for loyalty members only. They type any number of points up to their balance, or tap "Use all". The amount comes off the total as its own line, separate from promo codes and perks. The total can't go below the delivery fee.
- **Value:** sample rate of 100 points = OMR 1.000. Super Admin and Merchandising can change it in Admin → Loyalty → Rules. Please confirm the real rate.
- **Balance:** the header, account page, checkout and admin Customer points all update the moment the order is placed. Open tabs update too.
- **Rules kept:** registered customers see their balance only, and guests see the sign-in prompt. Points can't go above the balance. If an admin turns card or wallet off in Settings, checkout only offers the method still on.
- **Admin:** the order page shows "Points earned" and "Points used". The points history lists earn, spend and reversal entries with the order number.

## 2. Check every screen at three widths, in Arabic and English
- Open every storefront page and every admin section at phone (390), tablet (820) and desktop (1280), in both languages.
- Fix anything that overflows, gets cut off or reads in the wrong direction. Report what was checked.

## 3. Arabic body text under an English header
- First reproduce it: open a product page in a new tab with English saved, and record which text stays Arabic.
- Likely cause, to confirm first: the page body draws once in the default language before the saved language loads, and some parts don't redraw. The fix makes those parts follow the language change, then re-checks the product page and the home page in a fresh tab.

## Technical details
- `src/lib/selectors.ts`: `pointsEarned(total, rate)`, `pointsCreditValue(points, rate)`, `clampPointsToRedeem(points, balance, maxAmount)`. Add tests for each rule in `src/test/selectors.test.ts`.
- `src/store/settings.ts`: `pointsValuePerOmr` (sample 100).
- `src/lib/shop-actions.ts`: `placeOrder` earns at placement and records a `redeem` entry for the points used. `setOrderStatus` cancelled/refunded reverses both. Drop delivery-time earning so points aren't counted twice. Order type gains `pointsEarned` and `pointsRedeemed`.
- Cart/checkout totals in `selectors.ts` take a `pointsCredit` line. Strings in both locale files.
- Width review: Playwright screenshots under /tmp/browser per route × width × language. For the language bug, also read the console for hydration errors.
