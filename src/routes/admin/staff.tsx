import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { staff as seedStaff } from "@/data/staff";
import { CUSTOMER_RBAC, STAFF_RBAC, STAFF_ROLES, type StaffRole } from "@/auth/rbac";
import { Guard, PageHeader, DataTable } from "@/components/admin/ui";
import type { StaffUser } from "@/types";

export const Route = createFileRoute("/admin/staff")({ component: () => <Guard module="staff"><Staff /></Guard> });

const MOD_KEY: Record<string, string> = { paymentTaxSecurity: "admin.paymentTaxSecurity", promotions: "admin.promotions", loyaltyRules: "admin.loyalty", productsStock: "admin.products", ordersShipping: "admin.orders", reviewsModeration: "admin.reviews", analytics: "admin.analytics", featuredCategories: "admin.featuredCategories", personalization: "admin.personalization", staff: "admin.staff", supportInbox: "admin.supportInbox" };

function Staff() {
  const { t } = useTranslation();
  const [list, setList] = useState<StaffUser[]>(seedStaff);
  return (
    <div className="space-y-8">
      <PageHeader title={t("admin.staff")} module="staff" />
      <DataTable<StaffUser> rows={list} rowKey={(s) => s.id} empty={t("admin.empty")} cols={[
        { key: "n", label: t("admin.name"), cell: (s) => s.name },
        { key: "e", label: t("checkout.email"), cell: (s) => <bdi dir="ltr">{s.email}</bdi> },
        { key: "r", label: t("staff.role"), cell: (s) => <select aria-label={t("staff.role")} className="field min-h-9" value={s.role} onChange={(e) => setList(list.map((x) => (x.id === s.id ? { ...x, role: e.target.value as StaffRole } : x)))}>{STAFF_ROLES.map((r) => <option key={r} value={r}>{t(`roles.${r}`)}</option>)}</select> },
      ]} />
      <section>
        <h2 className="mb-3 font-bold">{t("staff.matrix")}</h2>
        <div className="overflow-x-auto rounded border border-ink-200 bg-white"><table className="w-full min-w-[720px] text-sm">
          <thead className="bg-ink-50"><tr><th className="p-2 text-start">{t("staff.module")}</th>{STAFF_ROLES.map((r) => <th key={r} className="p-2 text-start">{t(`roles.${r}`)}</th>)}</tr></thead>
          <tbody className="divide-y divide-ink-200">{Object.entries(STAFF_RBAC).map(([m, row]) => <tr key={m}><th scope="row" className="p-2 text-start font-semibold">{t(MOD_KEY[m] ?? m)}</th>{STAFF_ROLES.map((r) => <td key={r} className={`p-2 ${row[r] === "none" ? "text-ink-500" : ""}`}>{t(`perm.${row[r]}`)}</td>)}</tr>)}</tbody>
        </table></div>
      </section>
      <section>
        <h2 className="mb-3 font-bold">{t("staff.customerMatrix")}</h2>
        <div className="overflow-x-auto rounded border border-ink-200 bg-white"><table className="w-full min-w-[600px] text-sm">
          <thead className="bg-ink-50"><tr><th className="p-2 text-start">{t("staff.feature")}</th>{(["guest", "registered", "loyalty"] as const).map((r) => <th key={r} className="p-2 text-start">{t(`roles.${r}`)}</th>)}</tr></thead>
          <tbody className="divide-y divide-ink-200">{Object.entries(CUSTOMER_RBAC).map(([k, row]) => <tr key={k}><th scope="row" className="p-2 text-start font-semibold">{t(`staff.cust.${k}`)}</th>{(["guest", "registered", "loyalty"] as const).map((r) => <td key={r} className="p-2">{t(`perm.${row[r]}`)}</td>)}</tr>)}</tbody>
        </table></div>
      </section>
    </div>
  );
}
