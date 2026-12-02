import { Link } from "@tanstack/react-router";
import { useTranslation } from "react-i18next";
import { useIsMobile } from "@/hooks/use-mobile";
import { useCart } from "@/store";
import { useCartView } from "@/hooks/use-shop";
import { Panel } from "./Panel";
import { CartLines } from "./CartLines";
import { Price } from "./Price";

export function MiniCart() {
  const { t } = useTranslation();
  const open = useCart((s) => s.miniOpen);
  const setOpen = useCart((s) => s.setMiniOpen);
  const mobile = useIsMobile();
  const { rows, totals } = useCartView();
  const close = () => setOpen(false);
  return (
    <Panel open={open} onOpenChange={setOpen} side={mobile ? "bottom" : "end"} title={t("cart.title")} width="w-full md:w-[400px] lg:w-[420px]" className={mobile ? "h-[92dvh]" : ""}
      footer={rows.length ? (
        <div className="space-y-3">
          <div className="flex justify-between font-bold"><span>{t("cart.subtotal")}</span><Price amount={totals.subtotal} /></div>
          <div className="grid grid-cols-2 gap-2">
            <Link to="/cart" onClick={close} className="btn-secondary">{t("cart.viewCart")}</Link>
            <Link to="/checkout" onClick={close} className="btn-primary">{t("cart.checkout")}</Link>
          </div>
        </div>
      ) : undefined}>
      <div className="px-4">
        {rows.length ? <CartLines onNavigate={close} /> : <p className="py-12 text-center text-ink-600">{t("cart.empty")}</p>}
      </div>
    </Panel>
  );
}
