import { createFileRoute } from "@tanstack/react-router";
import { useTranslation } from "react-i18next";
import { can } from "@/auth/rbac";
import { Forbidden, Guard, PageHeader, useStaffRole } from "@/components/admin/ui";
import { ProductForm } from "@/components/admin/ProductForm";

export const Route = createFileRoute("/admin/products/new")({ component: () => <Guard module="productsStock"><NewProduct /></Guard> });
function NewProduct() {
  const { t } = useTranslation();
  const role = useStaffRole();
  if (!can(role, "productsStock", "create")) return <Forbidden />;
  return <div><PageHeader title={t("admin.addProduct")} /><ProductForm /></div>;
}
