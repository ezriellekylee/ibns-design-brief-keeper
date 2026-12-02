import { Download, WifiOff } from "lucide-react";
import { useEffect, useState, useSyncExternalStore } from "react";
import { useTranslation } from "react-i18next";

type BIP = Event & { prompt: () => Promise<void>; userChoice: Promise<{ outcome: string }> };
let deferred: BIP | null = null;
const subs = new Set<() => void>();
const emit = () => subs.forEach((f) => f());
export function initInstallCapture() {
  window.addEventListener("beforeinstallprompt", (e) => { e.preventDefault(); deferred = e as BIP; emit(); });
  window.addEventListener("appinstalled", () => { deferred = null; emit(); });
}
const sub = (f: () => void) => { subs.add(f); return () => subs.delete(f); };

export function useOnline(): boolean {
  return useSyncExternalStore(
    (f) => { window.addEventListener("online", f); window.addEventListener("offline", f); return () => { window.removeEventListener("online", f); window.removeEventListener("offline", f); }; },
    () => navigator.onLine,
    () => true,
  );
}

export function OfflineBanner() {
  const { t } = useTranslation();
  const online = useOnline();
  if (online) return null;
  return <div role="status" className="flex items-center justify-center gap-2 bg-ink-900 px-4 py-2 text-sm font-semibold text-white"><WifiOff className="size-4" />{t("pwa.offline")}</div>;
}

export function InstallButton({ className = "btn-secondary" }: { className?: string }) {
  const { t } = useTranslation();
  const prompt = useSyncExternalStore(sub, () => deferred, () => null);
  const [env, setEnv] = useState<{ installed: boolean; ios: boolean }>({ installed: true, ios: false });
  useEffect(() => {
    const standalone = window.matchMedia("(display-mode: standalone)").matches || (navigator as Navigator & { standalone?: boolean }).standalone === true;
    setEnv({ installed: standalone, ios: /iphone|ipad|ipod/i.test(navigator.userAgent) });
  }, []);
  if (env.installed) return null;
  if (env.ios) return <p className="text-sm text-ink-600">{t("pwa.iosHint")}</p>;
  if (!prompt) return null;
  return <button type="button" className={className} onClick={() => { void prompt.prompt(); }}><Download className="size-4" />{t("pwa.install")}</button>;
}
