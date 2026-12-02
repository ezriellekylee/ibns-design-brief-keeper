import { createFileRoute, Link } from "@tanstack/react-router";
import { useTranslation } from "react-i18next";
import { useCatalog, useOrders, useReviews, useSupport, useSettings } from "@/store";
import { canSee } from "@/auth/rbac";
import { ADMIN_NAV } from "@/components/admin/AdminShell";
import { useStaffRole, PageHeader } from "@/components/admin/ui";
import { totalStock } from "@/lib/selectors";
import { formatNumber } from "@/lib/format";
import { useLang } from "@/hooks/use-shop";

export const Route = createFileRoute("/admin/")({ component: Dashboard });

function Dashboard() {
  const { t } = useTranslation();
  const lang = useLang();
  const role = useStaffRole();
  const orders = useOrders((s) => s.orders);
  const products = useCatalog((s) => s.products);
  const reviews = useReviews((s) => s.reviews);
  const threads = useSupport((s) => s.threads);
  const low = useSettings((s) => s.lowStockThreshold);
  const stat: Record<string, string> = {
    "/admin/orders": t("admin.stat.openOrders", { n: formatNumber(orders.filter((o) => ["placed", "packed", "shipped"].includes(o.status)).length, lang) }),
    "/admin/products": t("admin.stat.lowStock", { n: formatNumber(products.filter((p) => totalStock(p) <= low).length, lang) }),
    "/admin/reviews": t("admin.stat.pendingReviews", { n: formatNumber(reviews.filter((r) => r.status === "pending" || r.status === "spam").length, lang) }),
    "/admin/support": t("admin.stat.openThreads", { n: formatNumber(threads.filter((x) => x.status === "open").length, lang) }),
  };
  return (
    <div>
      <PageHeader title={t("admin.dashboard")} />
      <p className="mb-4 text-ink-600">{t("admin.welcome", { role: t(`roles.${role}`) })}</p>
      <ul className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {ADMIN_NAV.filter((n) => n.module && canSee(role, n.module)).map((n) => (
          <li key={n.to}><Link to={n.to} className="card-flat flex h-full items-start gap-3 p-4 transition hover:border-brand-500 hover:shadow-lift">
            <n.icon className="size-8 shrink-0 text-brand-700" />
            <span><span className="block font-bold">{t(n.key)}</span>{stat[n.to] && <span className="text-sm text-ink-600">{stat[n.to]}</span>}</span>
          </Link></li>
        ))}
      </ul>
    </div>
  );
}
