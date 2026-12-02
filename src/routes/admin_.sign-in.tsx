import { useRestoreClientState } from "@/hooks/use-restore";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useTranslation } from "react-i18next";
import { Logo } from "@/components/brand/Logo";
import { LanguageSwitch } from "@/components/shop/LanguageSwitch";
import { useSession } from "@/store";
import { STAFF_ROLES } from "@/auth/rbac";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/admin_/sign-in")({ head: () => seo("admin.signInTitle"), component: AdminSignIn });

function AdminSignIn() {
  const { t } = useTranslation();
  useRestoreClientState();
  const navigate = useNavigate();
  const signIn = useSession((s) => s.signInStaff);
  return (
    <main className="flex min-h-screen items-center justify-center bg-ink-50 p-4">
      <div className="w-full max-w-md space-y-4 rounded-lg border border-ink-200 bg-white p-6">
        <div className="flex items-center justify-between"><Logo className="h-9" /><LanguageSwitch /></div>
        <h1 className="h1">{t("admin.signInTitle")}</h1>
        <p className="rounded bg-warning/10 p-2 text-sm font-semibold text-warning">{t("account.demoMode")}</p>
        <div className="grid gap-2">
          {STAFF_ROLES.map((r) => <button key={r} type="button" className="btn-secondary justify-start text-start" onClick={() => { signIn(r); void navigate({ to: "/admin" }); }}>{t(`roles.${r}`)}</button>)}
        </div>
      </div>
    </main>
  );
}
