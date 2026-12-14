import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { Logo } from "@/components/brand/Logo";
import { useLang } from "@/hooks/use-shop";

/** sessionStorage flag: set once the intro has been shown, so it appears once per visit (per browser tab session). */
export const SPLASH_KEY = "ibns.splash";
const SHOW_MS = 2800;
const LEAVE_MS = 350;
const useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

/**
 * Intro screen for the home page: the supplied logo with the tagline layered over a clean white screen.
 * Rendered on the server so the first paint is already the intro. The inline gate in __root (data-splash-seen) and the
 * layout effect below hide it for visitors who already saw it in this visit; CSS (.ibns-splash) also hides it by itself
 * after a few seconds, so it can never get stuck if scripts fail to load. Tap, click, Esc, Enter or "Skip" close it early.
 */
export function Splash() {
  const { t, i18n } = useTranslation();
  const lang = useLang();
  const other = lang === "ar" ? "en" : "ar";
  const [open, setOpen] = useState(true);
  const [leaving, setLeaving] = useState(false);

  // Once per visit: if this visit already saw the intro (coming back to Home, a reload), close it before it paints;
  // otherwise remember right now that it is being shown. The ref keeps React's dev double-run from hiding it on first show.
  const checked = useRef(false);
  useIsoLayoutEffect(() => {
    if (checked.current) return;
    checked.current = true;
    try {
      if (sessionStorage.getItem(SPLASH_KEY)) setOpen(false);
      else sessionStorage.setItem(SPLASH_KEY, "1");
    } catch { /* storage blocked: just show it */ }
  }, []);

  const finish = useCallback(() => setLeaving(true), []);

  useEffect(() => {
    if (!open) return;
    const id = setTimeout(finish, SHOW_MS);
    return () => clearTimeout(id);
  }, [open, finish]);

  useEffect(() => {
    if (!leaving) return;
    const id = setTimeout(() => setOpen(false), LEAVE_MS);
    return () => clearTimeout(id);
  }, [leaving]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape" || e.key === "Enter" || e.key === " ") { e.preventDefault(); finish(); } };
    window.addEventListener("keydown", onKey);
    const root = document.documentElement;
    const prev = root.style.overflow;
    root.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", onKey); root.style.overflow = prev; };
  }, [open, finish]);

  if (!open) return null;
  const primary = t("home.splash.tagline");
  const secondary = i18n.getFixedT(other)("home.splash.tagline");
  return (
    <div role="dialog" aria-modal="true" aria-label={primary} data-leaving={leaving ? "" : undefined} onClick={finish}
      className="ibns-splash fixed inset-0 z-[100] flex flex-col items-center justify-center bg-white px-6 text-center">
      <div className="ibns-splash-logo"><Logo className="h-14 md:h-20 lg:h-24" /></div>
      <span aria-hidden className="ibns-splash-tag mt-6 block h-1 w-16 -skew-x-[14deg] bg-brand-gradient" />
      <p lang={lang} className="ibns-splash-tag mt-5 font-display text-3xl font-extrabold uppercase leading-tight tracking-wide text-ink-900 md:text-5xl">{primary}</p>
      <p lang={other} dir={other === "ar" ? "rtl" : "ltr"} className="ibns-splash-tag2 mt-3 text-base font-semibold text-ink-600 md:text-xl">{secondary}</p>
      <div className="absolute inset-x-0 bottom-6 flex justify-center">
        <button type="button" onClick={(e) => { e.stopPropagation(); finish(); }} className="min-h-11 px-4 text-sm font-semibold text-ink-600 underline-offset-4 hover:underline">{t("home.splash.skip")}</button>
      </div>
    </div>
  );
}
