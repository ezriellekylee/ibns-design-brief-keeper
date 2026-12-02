import { Link } from "@tanstack/react-router";
import * as Acc from "@radix-ui/react-accordion";
import { ChevronDown, Instagram } from "lucide-react";
import type { ReactNode } from "react";
import { useTranslation } from "react-i18next";
import { Logo } from "@/components/brand/Logo";
import { STORE } from "@/config/store";
import { useCatalog } from "@/store";
import { useLang } from "@/hooks/use-shop";
import { InstallButton } from "./Pwa";

export function Footer() {
  const { t } = useTranslation();
  const lang = useLang();
  const cats = useCatalog((s) => s.categories);
  const A = "block py-1.5 text-sm text-ink-700 hover:text-brand-700";
  const groups: { id: string; title: string; body: ReactNode }[] = [
    { id: "shop", title: t("footer.shop"), body: <>
      {cats.map((c) => <Link key={c.id} to="/category/$slug" params={{ slug: c.slug }} className={A}>{c.name[lang]}</Link>)}
      <Link to="/collections/sale" className={A}>{t("nav.sale")}</Link>
      <Link to="/collections/new" className={A}>{t("nav.newArrivals")}</Link>
      <Link to="/collections/best-sellers" className={A}>{t("nav.bestSellers")}</Link>
    </> },
    { id: "support", title: t("footer.support"), body: <>
      <Link to="/help/shipping" className={A}>{t("support.shipping")}</Link>
      <Link to="/help/returns" className={A}>{t("support.returns")}</Link>
      <Link to="/help/faq" className={A}>{t("support.faq")}</Link>
      <Link to="/help/contact" className={A}>{t("support.contact")}</Link>
    </> },
    { id: "account", title: t("footer.account"), body: <>
      <Link to="/account" className={A}>{t("nav.account")}</Link>
      <Link to="/account/orders" className={A}>{t("account.orders")}</Link>
      <Link to="/cart" className={A}>{t("nav.cart")}</Link>
      <div className="pt-2"><InstallButton /></div>
    </> },
    { id: "follow", title: t("footer.follow"), body: <a href={STORE.instagramUrl} target="_blank" rel="noreferrer" className={`${A} inline-flex items-center gap-2`}><Instagram className="size-4" />Instagram</a> },
  ];
  return (
    <footer className="mt-12 pb-16 md:pb-0">
      <div className="h-0.5 bg-brand-gradient" />
      <div className="bg-ink-50">
        <div className="container-x py-8 md:py-12">
          <div className="mb-6 lg:hidden"><Link to="/" aria-label={t("nav.home")} className="inline-block bg-white p-2"><Logo className="h-8" /></Link></div>
          {/* Mobile: accordions */}
          <Acc.Root type="multiple" className="md:hidden">
            {groups.map((g) => (
              <Acc.Item key={g.id} value={g.id} className="border-b border-ink-200">
                <Acc.Header><Acc.Trigger className="group flex min-h-12 w-full items-center justify-between font-bold">{g.title}<ChevronDown className="size-4 transition group-data-[state=open]:rotate-180" /></Acc.Trigger></Acc.Header>
                <Acc.Content className="pb-3">{g.body}</Acc.Content>
              </Acc.Item>
            ))}
          </Acc.Root>
          {/* Tablet 2 col / Desktop 4 col */}
          <div className="hidden gap-8 md:grid md:grid-cols-2 lg:grid-cols-4">
            {groups.map((g, i) => (
              <div key={g.id}>
                {i === 0 && <Link to="/" aria-label={t("nav.home")} className="mb-4 hidden bg-white p-2 lg:inline-block"><Logo className="h-9" /></Link>}
                <h2 className="mb-2 font-display text-lg font-extrabold">{g.title}</h2>
                {g.body}
              </div>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap items-center justify-between gap-2 border-t border-ink-200 pt-4 text-xs text-ink-600">
            <p>{t("footer.legal", { year: 2026 })}</p>
            <Link to="/admin/sign-in" className="hover:text-brand-700">{t("footer.staff")}</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
