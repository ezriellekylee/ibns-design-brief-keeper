import { Link, useNavigate } from "@tanstack/react-router";
import { BarChart3, Boxes, ClipboardList, Cog, Gift, LayoutDashboard, LogOut, Menu, MessageSquare, MousePointerClick, RotateCcw, Star, Tag, Users } from "lucide-react";
import { useState, type ReactNode } from "react";
import { useTranslation } from "react-i18next";
import * as DM from "@radix-ui/react-dropdown-menu";
import { toast } from "sonner";
import { Logo } from "@/components/brand/Logo";
import { Panel } from "@/components/shop/Panel";
import { LanguageSwitch } from "@/components/shop/LanguageSwitch";
import { useSession, resetDemoData } from "@/store";
import { canSee, STAFF_ROLES, type Module } from "@/auth/rbac";
import { useLang } from "@/hooks/use-shop";
import { useStaffRole } from "./ui";

export const ADMIN_NAV: { to: string; key: string; module: Module | null; icon: typeof Cog }[] = [
  { to: "/admin", key: "admin.dashboard", module: null, icon: LayoutDashboard },
  { to: "/admin/orders", key: "admin.orders", module: "ordersShipping", icon: ClipboardList },
  { to: "/admin/products", key: "admin.products", module: "productsStock", icon: Boxes },
  { to: "/admin/promotions", key: "admin.promotions", module: "promotions", icon: Tag },
  { to: "/admin/reviews", key: "admin.reviews", module: "reviewsModeration", icon: Star },
  { to: "/admin/loyalty", key: "admin.loyalty", module: "loyaltyRules", icon: Gift },
  { to: "/admin/analytics", key: "admin.analytics", module: "analytics", icon: BarChart3 },
  { to: "/admin/personalization", key: "admin.personalization", module: "personalization", icon: MousePointerClick },
  { to: "/admin/support", key: "admin.supportInbox", module: "supportInbox", icon: MessageSquare },
  { to: "/admin/staff", key: "admin.staff", module: "staff", icon: Users },
  { to: "/admin/settings", key: "admin.paymentTaxSecurity", module: "paymentTaxSecurity", icon: Cog },
];

function NavList({ compact, onNav }: { compact?: boolean; onNav?: () => void }) {
  const { t } = useTranslation();
  const role = useStaffRole();
  return (
    <ul className="space-y-0.5 p-2">
      {ADMIN_NAV.filter((n) => !n.module || canSee(role, n.module)).map((n) => (
        <li key={n.to}>
          <Link to={n.to} onClick={onNav} activeOptions={{ exact: n.to === "/admin" }} title={compact ? t(n.key) : undefined} aria-label={compact ? t(n.key) : undefined}
            className={`flex min-h-11 items-center gap-3 rounded px-3 text-sm font-semibold text-ink-700 hover:bg-ink-50 ${compact ? "justify-center" : ""}`}
            activeProps={{ className: "!bg-brand-50 !text-brand-700" }}>
            <n.icon className="size-5 shrink-0" />{!compact && <span>{t(n.key)}</span>}
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function AdminShell({ children }: { children: ReactNode }) {
  const { t } = useTranslation();
  const lang = useLang();
  const role = useStaffRole();
  const { signInStaff, signOutStaff } = useSession();
  const navigate = useNavigate();
  const [drawer, setDrawer] = useState(false);
  return (
    <div className="min-h-screen bg-ink-50">
      <header className="sticky top-0 z-40 flex min-h-14 items-center gap-2 border-b border-ink-200 bg-white px-3 md:px-4">
        <button type="button" className="btn-ghost md:hidden" onClick={() => setDrawer(true)} aria-label={t("nav.menu")}><Menu className="size-6" /></button>
        <Link to="/admin" className="p-1.5" aria-label={t("admin.dashboard")}><Logo className="h-7" /></Link>
        <span className="hidden text-xs font-bold uppercase text-ink-500 lg:inline">{t("admin.backOffice")}</span>
        <div className="ms-auto flex items-center gap-1">
          <div className="hidden md:block"><LanguageSwitch /></div>
          <DM.Root>
            <DM.Trigger className="btn-ghost max-w-[50vw] text-sm"><span className="truncate">{t(`roles.${role}`)}</span></DM.Trigger>
            <DM.Portal>
              <DM.Content align="end" dir={lang === "ar" ? "rtl" : "ltr"} className="z-50 min-w-64 rounded-lg border border-ink-200 bg-white p-1 shadow-lift">
                <DM.Label className="px-3 py-1.5 text-xs font-bold text-ink-500">{t("admin.switchRole")}</DM.Label>
                {STAFF_ROLES.map((r) => (
                  <DM.Item key={r} onSelect={() => { signInStaff(r); void navigate({ to: "/admin" }); }} className={`flex min-h-10 cursor-pointer items-center rounded px-3 text-sm outline-hidden data-[highlighted]:bg-ink-50 ${r === role ? "font-bold text-brand-700" : ""}`}>{t(`roles.${r}`)}</DM.Item>
                ))}
                <DM.Separator className="my-1 h-px bg-ink-200" />
                <div className="px-1 md:hidden"><LanguageSwitch className="btn-ghost w-full justify-start text-sm" /></div>
                {role === "superAdmin" && <DM.Item onSelect={() => { resetDemoData(); toast.success(t("admin.resetDone")); }} className="flex min-h-10 cursor-pointer items-center gap-2 rounded px-3 text-sm outline-hidden data-[highlighted]:bg-ink-50"><RotateCcw className="size-4" />{t("admin.resetDemo")}</DM.Item>}
                <DM.Item asChild><Link to="/" className="flex min-h-10 items-center rounded px-3 text-sm outline-hidden data-[highlighted]:bg-ink-50">{t("admin.viewStore")}</Link></DM.Item>
                <DM.Item onSelect={() => { signOutStaff(); void navigate({ to: "/admin/sign-in" }); }} className="flex min-h-10 cursor-pointer items-center gap-2 rounded px-3 text-sm text-brand-700 outline-hidden data-[highlighted]:bg-ink-50"><LogOut className="size-4" />{t("admin.signOut")}</DM.Item>
              </DM.Content>
            </DM.Portal>
          </DM.Root>
        </div>
      </header>
      <div className="flex">
        <nav aria-label={t("admin.navigation")} className="sticky top-14 hidden h-[calc(100vh-3.5rem)] shrink-0 overflow-y-auto border-e border-ink-200 bg-white md:block md:w-16 lg:w-[260px]">
          <div className="lg:hidden"><NavList compact /></div>
          <div className="hidden lg:block"><NavList /></div>
        </nav>
        <main id="main" className="min-w-0 flex-1 p-4 md:p-6">{children}</main>
      </div>
      <Panel open={drawer} onOpenChange={setDrawer} side="start" title={t("admin.navigation")}><NavList onNav={() => setDrawer(false)} /></Panel>
    </div>
  );
}
