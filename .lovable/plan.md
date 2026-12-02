# IBN.S — full storefront + admin back-office (UI only)

The whole brief (A.0–A.13) is the source of truth. Nothing outside it gets added.

## Step 1 — Brief
- Append the second half (A.6–A.13) to `design.md`, unchanged.

## Step 2 — Build, in the brief's A.13 order
1. Brand tokens, fonts, logo, Arabic default + RTL with English switch, store config, responsive shell (header, menu bar, drawers, bottom tabs, mini-cart, footer, live-chat button).
2. Mock data in `src/data/` (marked SAMPLE) and client stores saved in the browser, with shared price/stock/total calculations in OMR (3 decimals).
3. Storefront: home (8 sections in order), category, search, collections, product, cart, checkout (simulated payment), order confirmation + timeline, account area, help pages, offline page, 404.
4. Admin: demo staff sign-in with role picker, role-aware dashboard and every admin screen in A.6/A.8, with menus, pages and buttons gated by the A.9 permission matrix; "Reset demo data" for Super Admin.
5. Installable app with offline catalogue, offline banner, install button / iOS hint; never active inside the editor preview.
6. Walk through the A.10 shopper journey in the browser in both languages and all three screen sizes.

## Technical details
- No database, sign-in service or payments, as the brief requires; Lovable Cloud stays off.
- The project runs on TanStack Start, so routing uses TanStack Router file routes instead of React Router v6, with the same URLs. Everything else follows A.1 (Tailwind tokens, shadcn, Zustand persist, i18next, lucide, recharts, react-hook-form + zod, vite-plugin-pwa).
- Browser-only state (localStorage, the `ibns_rv` cookie, install prompt) is read on the client to avoid page-load mismatches.
- Checkout maths and permission checks get small unit tests.
- App icons from the uploads: IMG_2570 → pwa-192x192.png, IMG_2571 → pwa-512x512.png, IMG_2572 (more padding) → maskable-512x512.png, IMG_2573 → apple-touch-icon-180x180.png, all in public/icons/; the 180 icon also becomes the browser-tab icon.
- No separate 350×100 logo was uploaded, so the header logo is the 512 icon with only its white margin trimmed. The logo itself isn't redrawn, recoloured or cut. It has a white background, not a transparent one, which is fine because the brief only allows the logo on white or very light surfaces.
