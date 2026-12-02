import { startTransition, useEffect } from "react";
import i18n, { applyDir, readSavedLang } from "@/i18n";
import { hydrateStores, syncAcrossTabs, useLocale } from "@/store";
import { registerPwa } from "@/lib/pwa";

let done = false;
/**
 * Restores saved language + stores once. Called from page-level layouts (lazy route
 * chunks) so it runs only after the page itself has hydrated with the SSR defaults.
 */
export function useRestoreClientState() {
  useEffect(() => {
    if (done) return;
    done = true;
    void hydrateStores();
    syncAcrossTabs();
    const saved = readSavedLang();
    // Transition: lets React finish hydrating suspended parts of the page before redrawing in the saved language.
    startTransition(() => {
      if (saved && saved !== i18n.language) { void i18n.changeLanguage(saved); useLocale.setState({ lang: saved }); }
    });
    applyDir(saved ?? "ar");
    registerPwa();
  }, []);
}
