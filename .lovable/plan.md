# Acceptance run, A.12 / A.13 audit and spec comparison

## Goal
Run the A.10 shopper journey plus every added feature, in Arabic and English, at phone (390), tablet (820) and desktop (1280); fix every failure; then report A.12 and A.13 item by item as Pass / Fixed, confirm the "no backend" rule, and write a spec-vs-app comparison. Brand colours, logo rules, Arabic-default RTL, three layouts and RBAC stay exactly as specified.

## Conflict to flag (already known)
A.13 says "no external API anywhere". The Smart finder on Wishlist/Cart calls the AI model through one server step, which you approved earlier. The report will list it as the single approved exception (not a failure) and confirm nothing else uses a server, database, real payment or real sign-in.

## Step 1 — A.10 journey (6 steps × 2 languages × 3 widths = 36 runs)
Scripted browser runs, fresh storage each run:
1. Home opens Arabic RTL; Featured Categories and Best-Selling links work.
2. Open products → view events in admin Personalization; Recently Viewed and Recommended For You update.
3. Sale badge in Sale & Discount Deals → product page reviews → Add to cart updates count and mini-cart.
4. Checkout → Sign in → Demo: Loyalty Member → back at checkout with saved details and Loyalty widget (balance + tier).
5. Perk + promo code (+ points spend) as separate lines; total updates; simulated payment → confirmation.
6. Admin as Inventory & Fulfillment in a second tab: Packed → Shipped (label + tracking) → Delivered; customer timeline updates; ledger shows earned points; "Review your purchase" prompt on account and order page; submitted review lands in moderation as verified buyer.

## Step 2 — Added features, both languages, three widths
Wishlist (save from home/listings, guest merge on sign-in, analytics events), Wishlist/Cart sort and filters in the URL, hidden-items note and full subtotal on cart, Smart finder (Arabic, English, mixed; Wishlist and Cart), points earn-at-payment and spend-as-money with reversal on cancel, Support inbox (live chat + contact form → admin reply), cross-tab live updates (markdown, new product, stock, review approve/feature, order status, points adjustment), every admin module per role with hidden actions, View Only badge and 403.

## Step 3 — Fix every failure
Each fix re-tested in the failing language and width. Also finish the open item: hydration errors on category/product during fast navigation.

## Step 4 — A.12 accessibility audit (Pass / Fixed per line)
Contrast pairs from A.2.2, focus ring on every control, keyboard for menus/search suggestions/carousel/dialogs/tabs, landmarks and one h1 per page (automated check on all routes), translated aria-labels, aria-live on cart/total/toasts, alt text per language, fixed image ratios and skeletons, form labels/inline errors/autocomplete/card fields dir="ltr", code splitting/lazy images/font swap/no shift on language switch, empty/loading/error states for every list.

## Step 5 — A.13 "Done when" (Pass / Fixed per line)
Including PWA install + offline shell check on a production build and no service worker in the preview.

## Step 6 — No-backend confirmation
Code search for database clients, fetch to outside services, payment SDKs and auth libraries; report results with the one approved exception.

## Step 7 — Spec comparison document
Saved as a downloadable file in your Files (also summarised in chat): for each A.x section, what matches, what differs (e.g. TanStack Router instead of React Router, Smart finder server step) and what was added beyond the spec, split into Storefront and Admin.

## Technical details
- Playwright scripts per step under /tmp/browser, two browser contexts for cross-tab checks, axe-core for contrast/landmark checks.
- Fixes stay in UI code; selectors.ts tests extended for any rule fixed; build log checked after each batch.
- Still unconfirmed business values: 100 points = OMR 1.000 sample rate, tax rate, support contacts.
