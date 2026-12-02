import { Link } from "@tanstack/react-router";
import * as Acc from "@radix-ui/react-accordion";
import { ChevronDown } from "lucide-react";
import { useTranslation } from "react-i18next";
import { useCatalog } from "@/store";
import { useLang } from "@/hooks/use-shop";
import { Panel } from "./Panel";
import { LanguageSwitch } from "./LanguageSwitch";

export function MobileMenu({ open, onOpenChange }: { open: boolean; onOpenChange: (o: boolean) => void }) {
  const { t } = useTranslation();
  const lang = useLang();
  const cats = useCatalog((s) => s.categories);
  const close = () => onOpenChange(false);
  const L = "flex min-h-11 items-center px-4 font-semibold hover:bg-ink-50";
  return (
    <Panel open={open} onOpenChange={onOpenChange} side="start" title={t("nav.menu")}>
      <nav aria-label={t("nav.main")} className="py-2">
        <Acc.Root type="single" collapsible>
          {[...cats].sort((a, b) => a.order - b.order).map((c) => (
            <Acc.Item key={c.id} value={c.id} className="border-b border-ink-100">
              <Acc.Trigger className="group flex min-h-12 w-full items-center justify-between px-4 font-semibold">
                {c.name[lang]}<ChevronDown className="size-4 transition group-data-[state=open]:rotate-180" />
              </Acc.Trigger>
              <Acc.Content className="pb-2">
                <Link to="/category/$slug" params={{ slug: c.slug }} onClick={close} className={`${L} text-brand-700`}>{t("nav.shopAll", { name: c.name[lang] })}</Link>
                {c.quickFilters.map((f) => (
                  <Link key={f.query} to="/category/$slug" params={{ slug: c.slug }} search={Object.fromEntries(new URLSearchParams(f.query))} onClick={close} className={`${L} ps-8 text-sm font-medium`}>{f.label[lang]}</Link>
                ))}
              </Acc.Content>
            </Acc.Item>
          ))}
        </Acc.Root>
        <Link to="/collections/sale" onClick={close} className={L}>{t("nav.sale")}</Link>
        <Link to="/collections/new" onClick={close} className={L}>{t("nav.newArrivals")}</Link>
        <Link to="/collections/best-sellers" onClick={close} className={L}>{t("nav.bestSellers")}</Link>
        <div className="my-2 border-t border-ink-200" />
        <Link to="/help/shipping" onClick={close} className={L}>{t("support.shipping")}</Link>
        <Link to="/help/returns" onClick={close} className={L}>{t("support.returns")}</Link>
        <Link to="/help/faq" onClick={close} className={L}>{t("support.faq")}</Link>
        <Link to="/help/contact" onClick={close} className={L}>{t("support.contact")}</Link>
        <div className="px-2 pt-2"><LanguageSwitch /></div>
      </nav>
    </Panel>
  );
}
