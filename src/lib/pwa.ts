// Service worker registration — the only registrar (vite-plugin-pwa, injectRegister: null).
// Never registers in dev, iframes or Lovable preview hosts; unregisters stale workers there.
const PREVIEW_LABEL = /^(?:id-preview|preview)(?:-[a-z0-9]+)?--.+$/;
function refused(): boolean {
  if (!import.meta.env.PROD) return true;
  try { if (window.self !== window.top) return true; } catch { return true; }
  const h = window.location.hostname.toLowerCase();
  const label = h.split(".")[0] ?? "";
  if (/\.(lovable\.app|gpt-eng\.com|gptengineer\.run)$/.test(h) && (PREVIEW_LABEL.test(label) || /^project--.+-dev$/.test(label))) return true;
  if (h === "lovableproject.com" || h.endsWith(".lovableproject.com")) return true;
  if (h === "lovableproject-dev.com" || h.endsWith(".lovableproject-dev.com")) return true;
  if (h === "beta.lovable.dev" || h.endsWith(".beta.lovable.dev")) return true;
  if (new URLSearchParams(window.location.search).has("sw") && new URLSearchParams(window.location.search).get("sw") === "off") return true;
  return false;
}

export function registerPwa() {
  if (!("serviceWorker" in navigator)) return;
  if (refused()) {
    void navigator.serviceWorker.getRegistrations().then((regs) => regs.forEach((r) => { if (r.active?.scriptURL.endsWith("/sw.js") || r.installing || r.waiting) void r.unregister(); }));
    return;
  }
  void navigator.serviceWorker.register("/sw.js", { scope: "/" }).then(async (reg) => {
    try {
      const cache = await caches.open(`workbox-runtime-${reg.scope}`);
      if (!(await cache.match(location.pathname))) await cache.add(location.pathname);
    } catch { /* ignore */ }
  });
}
