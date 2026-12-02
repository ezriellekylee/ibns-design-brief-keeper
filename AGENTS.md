<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules
- design.md (root) is the product spec; read the relevant §A.x before any change.
- No backend: all data from src/data seeds into Zustand stores (src/store) persisted with `skipHydration`; stores rehydrate in __root useEffect so SSR and first client render match.
- Routing uses TanStack Router (platform-fixed) instead of the React Router named in the spec; URLs match §A.6.
- Storefront pages live under the pathless `_shop` layout; admin under `admin` layout; `/admin/sign-in` is `admin_.sign-in.tsx` so it skips the admin shell.
- All derived values (sale price, New, ranking, cart totals) come from src/lib/selectors.ts so storefront and admin agree; covered by tests in src/test.
- Staff permissions only via `can`/`canSee` in src/auth/rbac.ts.
- Every visible string goes through i18n (src/i18n/locales/{ar,en}.json); money only via <Price>/formatPrice.
- Home-page marketing blocks (hero slider, benefits, promo pair, lifestyle banner) live in src/components/shop/home/; sample photos are Lovable assets in src/assets/home. Why: keep Sections.tsx for data-driven rails.
- Use md:/lg: breakpoints, not sm: — the theme sets custom px breakpoints, and sm (rem) sorts after them, overriding lg.
- Wishlist lives at /wishlist (not under /account) so guests can use it; store keyed per customer id or "guest", guest list merges in on signInCustomer. Why: brief allows guest shopping.
- Wishlist analytics: emit project.wishlist_* via window.__lovableEvents?.track?.() inside src/lib/shop-actions.ts actions (catalog in .lovable/events.json). Why: one place fires for every entry point.
- Wishlist/cart sort+filter: shared organizeItems/parseOrganizeSearch in selectors.ts, state in URL (sort, cat, stock) via validateSearch. Why: same rules on both pages, shareable/back-button friendly.
- Wishlist/Cart smart finder: src/lib/item-finder.functions.ts is the only server code (user-approved exception to UI-only); client sends the visible items, server returns ids filtered to those sent. Why: catalogue lives in browser stores.
- Cross-tab live updates: syncAcrossTabs() in src/store/index.ts rehydrates a persisted store on the storage event. Why: admin and storefront in separate tabs must agree without reload.
- Saved English: inline LANG_GATE script in __root hides body until applyDir() runs after i18n switches. Why: SSR always renders Arabic, so English shoppers otherwise see an Arabic first frame.
- Client restore (stores + saved language) waits in use-restore.ts until matched route chunks load and <main> content is hydrated. Why: lazy leaf pages otherwise hydrate in English against Arabic SSR (mismatch/flash).
- Loyalty ledger entries carry a machine `ref` (order/pointsUsed/reversal/perk) worded via ledgerNote(); `note` is only staff free text. Why: system notes must follow the shopper's language.
- Form field ids use useId() in reusable components. Why: checkout/listing render the same component twice (phone + desktop), and fixed ids break label links.
- Member points display (balance, OMR value, earn-on-item) only via src/components/shop/PointsBalance.tsx using selectors pointsCreditValue/pointsEarned. Why: product, cart and account show the same numbers as checkout/admin.
