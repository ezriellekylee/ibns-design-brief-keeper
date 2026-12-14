import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Outlet, Link, createRootRouteWithContext, useRouter, HeadContent, Scripts, type ErrorComponentProps } from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";
import { useTranslation } from "react-i18next";
import i18n from "@/i18n";
import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { Toaster } from "@/components/ui/sonner";
import { initInstallCapture } from "@/components/shop/Pwa";

function NotFoundComponent() {
  const { t } = useTranslation();
  return (
    <div className="flex min-h-[60vh] items-center justify-center px-4">
      <div className="max-w-md text-center">
        <h1 className="font-display text-7xl font-extrabold text-brand-700">404</h1>
        <h2 className="mt-4 text-xl font-semibold">{t("errors.notFoundTitle")}</h2>
        <p className="mt-2 text-sm text-ink-600">{t("errors.notFoundBody")}</p>
        <div className="mt-6"><Link to="/" className="btn-primary">{t("errors.goHome")}</Link></div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  const { t } = useTranslation();
  useEffect(() => { reportLovableError(error, { boundary: "tanstack_root_error_component" }); }, [error]);
  return (
    <div className="flex min-h-screen items-center justify-center px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold">{t("errors.errorTitle")}</h1>
        <p className="mt-2 text-sm text-ink-600">{t("errors.errorBody")}</p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button onClick={() => { router.invalidate(); reset(); }} className="btn-primary">{t("errors.retry")}</button>
          <a href="/" className="btn-secondary">{t("errors.goHome")}</a>
        </div>
      </div>
    </div>
  );
}

/** Home intro screen is shown once per visit: if this tab session already saw it, hide it from the very first paint (see Splash.tsx). */
const SPLASH_GATE = `try{if(sessionStorage.getItem("ibns.splash"))document.documentElement.setAttribute("data-splash-seen","")}catch(e){}`;
const LANG_GATE = `try{if(localStorage.getItem("ibns.lang")==="en"){var d=document.documentElement;d.setAttribute("data-lang-pending","");setTimeout(function(){d.removeAttribute("data-lang-pending")},4000)}}catch(e){}`;

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1, viewport-fit=cover" },
      { title: "IBN.S" },
      { name: "description", content: i18n.t("meta.description") },
      { property: "og:title", content: "IBN.S" },
      { property: "og:description", content: i18n.t("meta.description") },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "theme-color", content: "#560014" },
      { name: "apple-mobile-web-app-capable", content: "yes" },
      { name: "apple-mobile-web-app-title", content: "IBN.S" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Barlow:wght@400;500;600;700&family=Barlow+Condensed:ital,wght@0,600;0,700;0,800;1,700;1,800&family=Cairo:wght@400;500;600;700;800;900&display=swap" },
      { rel: "icon", href: "/icons/pwa-192x192.png", type: "image/png" },
      { rel: "apple-touch-icon", href: "/icons/apple-touch-icon-180x180.png" },
      { rel: "manifest", href: "/manifest.webmanifest" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="ar" dir="rtl" suppressHydrationWarning>
      <head>
        {/* Hide the page until a saved non-Arabic language is applied, so English shoppers never see an Arabic first frame. */}
        <script dangerouslySetInnerHTML={{ __html: LANG_GATE }} />
        <script dangerouslySetInnerHTML={{ __html: SPLASH_GATE }} />
        <HeadContent />
      </head>
      <body>{children}<Scripts /></body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  const { t } = useTranslation();
  useEffect(() => {
    initInstallCapture();
  }, []);
  return (
    <QueryClientProvider client={queryClient}>
      <Outlet />
      <Toaster position="top-center" containerAriaLabel={t("common.notifications")} />
    </QueryClientProvider>
  );
}
