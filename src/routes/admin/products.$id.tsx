import { createFileRoute } from "@tanstack/react-router";
import { useTranslation } from "react-i18next";
import { useCatalog } from "@/store";
import { Guard, PageHeader } from "@/components/admin/ui";
import { ProductForm } from "@/components/admin/ProductForm";
import { useLang } from "@/hooks/use-shop";

export const Route = createFileRoute("/admin/products/$id")({ component: () => <Guard module="productsStock"><EditProduct /></Guard> });
function EditProduct() {
  const { id } = Route.useParams();
  const { t } = useTranslation();
  const lang = useLang();
  const p = useCatalog((s) => s.products.find((x) => x.id === id));
  if (!p) return <p>{t("errors.notFoundTitle")}</p>;
  return <div><PageHeader title={p.name[lang]} module="productsStock" /><ProductForm key={p.id} initial={p} /></div>;
}
