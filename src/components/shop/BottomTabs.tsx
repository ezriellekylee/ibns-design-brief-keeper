import { Link } from "@tanstack/react-router";
import { Home, LayoutGrid, ShoppingBag, User } from "lucide-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { useCart } from "@/store";
import { useCartView, useCustomer, useLang } from "@/hooks/use-shop";
import { formatNumber } from "@/lib/format";
import { MobileMenu } from "./MobileMenu";

export function BottomTabs() {
  const { t } = useTranslation();
  const lang = useLang();
  const { count } = useCartView();
  const setMini = useCart((s) => s.setMiniOpen);
  const c = useCustomer();
  const [menu, setMenu] = useState(false);
  const cls = "flex min-h-14 flex-1 flex-col items-center justify-center gap-0.5 text-xs font-semibold text-ink-600";
  return (
    <>
      <nav aria-label={t("nav.tabs")} className="fixed inset-x-0 bottom-0 z-40 flex border-t border-ink-200 bg-white pb-[env(safe-area-inset-bottom)] md:hidden">
        <Link to="/" className={cls} activeOptions={{ exact: true }} activeProps={{ className: "!text-brand-700" }}><Home className="size-5" />{t("nav.home")}</Link>
        <button type="button" onClick={() => setMenu(true)} className={cls}><LayoutGrid className="size-5" />{t("nav.categories")}</button>
        <button type="button" onClick={() => setMini(true)} className={`${cls} relative`}>
          <span className="relative"><ShoppingBag className="size-5" />{count > 0 && <span className="absolute -top-2 -end-3 min-w-5 rounded-sm bg-brand-500 px-1 text-center text-[11px] text-white">{formatNumber(count, lang)}</span>}</span>{t("nav.cart")}
        </button>
        <Link to={c ? "/account" : "/account/sign-in"} className={cls} activeProps={{ className: "!text-brand-700" }}><User className="size-5" />{t("nav.account")}</Link>
      </nav>
      <MobileMenu open={menu} onOpenChange={setMenu} />
    </>
  );
}
