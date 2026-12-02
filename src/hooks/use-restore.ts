import { startTransition, useEffect } from "react";
import { useRouter } from "@tanstack/react-router";
import i18n, { applyDir, readSavedLang } from "@/i18n";
import { hydrateStores, syncAcrossTabs, useLocale } from "@/store";
import { registerPwa } from "@/lib/pwa";

let done = false;
/**
 * Restores saved language + stores once. Called from page-level layouts (lazy route
 * chunks) so it runs only after the page itself has hydrated with the SSR defaults.
 */
export function useRestoreClientState() {
  const router = useRouter();
  useEffect(() => {
    if (done) return;
    done = true;
    // Leaf pages (product, category…) are lazy chunks that hydrate after this layout. Wait until
    // every matched chunk has loaded and React has had a turn to hydrate it, so it never sees
    // the saved language/stores before hydrating (otherwise: hydration mismatch on English deep links).
    const chunks = router.state.matches.map((m) => router.loadRouteChunk((router.routesById as unknown as Record<string, Parameters<typeof router.loadRouteChunk>[0]>)[m.routeId]!));
    void Promise.all(chunks)
      .catch(() => undefined)
      .then(waitForPageHydrated)
      .then(restore);
  }, [router]);
}

function restore() {
    void hydrateStores();
    syncAcrossTabs();
    const saved = readSavedLang();
    // Transition: lets React finish hydrating suspended parts of the page before redrawing in the saved language.
    startTransition(() => {
      if (saved && saved !== i18n.language) { void i18n.changeLanguage(saved); useLocale.setState({ lang: saved }); }
    });
    applyDir(saved ?? "ar");
    registerPwa();
}

/** Resolves once React has attached to the page content inside <main> (the lazy leaf), or after 3 s. */
function waitForPageHydrated(): Promise<void> {
  const start = performance.now();
  return new Promise((resolve) => {
    const tick = () => {
      const els = document.querySelectorAll("main *");
      const hasFiber = (el: Element | undefined) => !el || Object.keys(el).some((k) => k.startsWith("__reactFiber"));
      const hydrated = hasFiber(els[0]) && hasFiber(els[els.length - 1]) && hasFiber(document.querySelector("main nav, main h1") ?? undefined);
      if (hydrated || performance.now() - start > 3000) resolve();
      else requestAnimationFrame(tick);
    };
    tick();
  });
}
