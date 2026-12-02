import { createFileRoute, Link, Outlet, useNavigate } from "@tanstack/react-router";
import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { useHydrated } from "@tanstack/react-router";
import { useSession } from "@/store";
import { useCustomer } from "@/hooks/use-shop";
import { InstallButton } from "@/components/shop/Pwa";

export const Route = createFileRoute("/_shop/account")({ component: AccountLayout });

const TABS = [["/account", "account.overview"], ["/account/orders", "account.orders"], ["/account/addresses", "account.addresses"], ["/account/reviews", "account.reviews"], ["/account/loyalty", "account.loyalty"], ["/wishlist", "wishlist.title"]] as const;

function AccountLayout() {
  const { t } = useTranslation();
  const hydrated = useHydrated();
  const c = useCustomer();
  const sessionId = useSession((s) => s.customerId);
  const navigate = useNavigate();
  const signOut = useSession((s) => s.signOutCustomer);
  useEffect(() => { if (hydrated && !sessionId) { const tm = setTimeout(() => { if (!useSession.getState().customerId) void navigate({ to: "/account/sign-in", search: { redirect: location.pathname } }); }, 50); return () => clearTimeout(tm); } return undefined; }, [hydrated, sessionId]);
  if (!c) return <div className="container-x py-12" aria-busy="true"><div className="h-40 animate-pulse rounded bg-ink-100" /></div>;
  return (
    <div className="container-x py-6 md:py-8">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-2">
        <div><h1 className="h1">{t("account.hello", { name: c.name.split(" ")[0] })}</h1><p className="text-sm text-ink-600">{t(`roles.${c.role}`)}</p></div>
        <div className="flex flex-wrap gap-2"><InstallButton /><button type="button" className="btn-ghost" onClick={() => { signOut(); void navigate({ to: "/" }); }}>{t("account.signOut")}</button></div>
      </div>
      <div className="lg:grid lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-8">
        <nav aria-label={t("nav.account")} className="mb-6 lg:mb-0">
          <ul className="flex flex-col divide-y divide-ink-200 rounded border border-ink-200 md:flex-row md:divide-y-0 md:overflow-x-auto md:border-0 md:border-b lg:flex-col lg:border lg:divide-y lg:rounded">
            {TABS.map(([to, key]) => (
              <li key={to}><Link to={to} activeOptions={{ exact: to === "/account" }} className="flex min-h-12 items-center px-4 font-semibold whitespace-nowrap text-ink-700" activeProps={{ className: "!text-brand-700 bg-brand-50" }}>{t(key)}</Link></li>
            ))}
          </ul>
        </nav>
        <div><Outlet /></div>
      </div>
    </div>
  );
}
