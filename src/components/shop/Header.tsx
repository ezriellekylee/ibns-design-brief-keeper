import { Link, useRouterState } from "@tanstack/react-router";
import { ChevronDown, Menu, ShoppingBag, User } from "lucide-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import * as DM from "@radix-ui/react-dropdown-menu";
import { Logo } from "@/components/brand/Logo";
import { useCatalog } from "@/store";
import { useCartView, useCustomer, useLang } from "@/hooks/use-shop";
import { formatNumber } from "@/lib/format";
import { SearchBox } from "./SearchBox";
import { LanguageSwitch } from "./LanguageSwitch";
import { MobileMenu } from "./MobileMenu";
import { useCart } from "@/store";
import { WishlistLink } from "./wishlist/Wishlist";

export function CartButton({ className = "btn-ghost relative" }: { className?: string }) {
  const { t } = useTranslation();
  const lang = useLang();
  const { count } = useCartView();
  const setMini = useCart((s) => s.setMiniOpen);
  return (
    <button type="button" onClick={() => setMini(true)} className={className} aria-label={t("nav.cartWithCount", { count })}>
      <ShoppingBag className="size-6" aria-hidden />
      {count > 0 && <span className="absolute -top-0.5 end-0 inline-flex min-w-5 items-center justify-center rounded-sm bg-brand-500 px-1 text-xs font-bold text-white">{formatNumber(count, lang)}</span>}
    </button>
  );
}

function AccountLink() {
  const { t } = useTranslation();
  const c = useCustomer();
  return (
    <Link to={c ? "/account" : "/account/sign-in"} className="btn-ghost" aria-label={t("nav.account")}>
      <User className="size-6" aria-hidden /><span className="hidden lg:inline">{c ? c.name.split(" ")[0] : t("nav.account")}</span>
    </Link>
  );
}

function MenuBar() {
  const { t } = useTranslation();
  const lang = useLang();
  const cats = useCatalog((s) => s.categories);
  const path = useRouterState({ select: (s) => s.location.pathname });
  const activeCls = (on: boolean) => `relative inline-flex min-h-12 items-center gap-1 px-3 font-semibold ${on ? "text-brand-700" : "text-ink-700 hover:text-brand-700"}`;
  const Underline = () => <span aria-hidden className="absolute inset-x-3 bottom-1 h-[3px] -skew-x-[14deg] bg-brand-500" />;
  return (
    <nav aria-label={t("nav.main")} className="hidden border-t border-ink-200 lg:block">
      <ul className="container-x flex flex-wrap items-center">
        {[...cats].sort((a, b) => a.order - b.order).map((c) => {
          const on = path === `/category/${c.slug}`;
          return (
            <li key={c.id}>
              <DM.Root modal={false}>
                <DM.Trigger className={activeCls(on)}>{c.name[lang]}<ChevronDown className="size-4" />{on && <Underline />}</DM.Trigger>
                <DM.Portal>
                  <DM.Content align="start" sideOffset={0} className="z-50 grid min-w-72 grid-cols-2 gap-4 rounded-b-lg border border-ink-200 bg-white p-4 shadow-lift">
                    <div>
                      <DM.Item asChild><Link to="/category/$slug" params={{ slug: c.slug }} className="mb-2 block font-bold text-brand-700 outline-hidden data-[highlighted]:underline">{t("nav.shopAll", { name: c.name[lang] })}</Link></DM.Item>
                      {c.subcategories?.map((s) => (
                        <DM.Item key={s.slug} asChild><Link to="/category/$slug" params={{ slug: c.slug }} search={{ q: s.name.en }} className="block rounded px-1 py-1.5 text-sm outline-hidden data-[highlighted]:bg-ink-50">{s.name[lang]}</Link></DM.Item>
                      ))}
                    </div>
                    <div>
                      <p className="mb-2 text-xs font-bold uppercase text-ink-500">{t("nav.quickFilters")}</p>
                      {c.quickFilters.map((f) => (
                        <DM.Item key={f.query} asChild><Link to="/category/$slug" params={{ slug: c.slug }} search={Object.fromEntries(new URLSearchParams(f.query))} className="block rounded px-1 py-1.5 text-sm outline-hidden data-[highlighted]:bg-ink-50">{f.label[lang]}</Link></DM.Item>
                      ))}
                    </div>
                  </DM.Content>
                </DM.Portal>
              </DM.Root>
            </li>
          );
        })}
        {([["/collections/sale", "nav.sale"], ["/collections/new", "nav.newArrivals"], ["/collections/best-sellers", "nav.bestSellers"]] as const).map(([to, key]) => (
          <li key={to}><Link to={to} className={activeCls(path === to)}>{t(key)}{path === to && <Underline />}</Link></li>
        ))}
      </ul>
    </nav>
  );
}

export function Header() {
  const { t } = useTranslation();
  const [menu, setMenu] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-ink-200 bg-white">
      <div className="container-x flex min-h-14 items-center gap-2 md:min-h-16 md:gap-3 lg:min-h-[72px] lg:gap-6">
        <button type="button" onClick={() => setMenu(true)} className="btn-ghost lg:hidden" aria-label={t("nav.menu")}><Menu className="size-6" /></button>
        <Link to="/" aria-label={t("nav.home")} className="flex flex-1 justify-center p-[0.4rem] md:flex-none lg:p-2"><Logo /></Link>
        <SearchBox className="hidden flex-1 md:block lg:mx-auto lg:max-w-[640px]" />
        <div className="hidden md:block"><LanguageSwitch /></div>
        <div className="hidden md:block"><AccountLink /></div>
        <WishlistLink />
        <CartButton />
      </div>
      <div className="container-x pb-2 md:hidden"><SearchBox /></div>
      <MenuBar />
      <MobileMenu open={menu} onOpenChange={setMenu} />
    </header>
  );
}
