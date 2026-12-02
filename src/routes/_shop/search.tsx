import { createFileRoute } from "@tanstack/react-router";
import { useTranslation } from "react-i18next";
import { useCatalog } from "@/store";
import { Listing } from "@/components/shop/Listing";
import { validateListingSearch } from "@/lib/listing-search";
import { searchProducts } from "@/lib/selectors";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/_shop/search")({
  validateSearch: validateListingSearch,
  head: () => seo("meta.searchTitle"),
  component: SearchPage,
});

function SearchPage() {
  const { t } = useTranslation();
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const products = useCatalog((s) => s.products);
  const categories = useCatalog((s) => s.categories);
  const base = search.q ? searchProducts(search.q, products, categories) : products;
  return <Listing title={search.q ? t("search.resultsFor", { q: search.q }) : t("search.all")} base={base} search={search} onSearch={(s) => navigate({ to: ".", search: s, replace: true })} />;
}
