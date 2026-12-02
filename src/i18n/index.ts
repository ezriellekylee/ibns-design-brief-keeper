import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import ar from "./locales/ar.json";
import en from "./locales/en.json";
import type { Lang } from "@/types";

if (!i18n.isInitialized) {
  void i18n.use(initReactI18next).init({
    resources: { ar: { translation: ar }, en: { translation: en } },
    lng: "ar", // DEFAULT: Arabic
    fallbackLng: "ar",
    interpolation: { escapeValue: false },
    initAsync: false,
    react: { useSuspense: false },
  });
} else {
  // Hot reload: refresh dictionaries so newly added keys appear without a restart.
  i18n.addResourceBundle("ar", "translation", ar, true, true);
  i18n.addResourceBundle("en", "translation", en, true, true);
}

export function applyDir(lng: Lang) {
  document.documentElement.lang = lng;
  document.documentElement.dir = lng === "ar" ? "rtl" : "ltr";
  // Reveal only after React has redrawn in the saved language (see LANG_GATE in __root).
  requestAnimationFrame(() => requestAnimationFrame(() => document.documentElement.removeAttribute("data-lang-pending")));
}

/** Client-only: read saved language (ibns.lang) after hydration. */
export function readSavedLang(): Lang | null {
  try { const v = localStorage.getItem("ibns.lang"); return v === "ar" || v === "en" ? v : null; } catch { return null; }
}

export default i18n;
