import { createFileRoute } from "@tanstack/react-router";
import { useTranslation } from "react-i18next";
import { useCatalog, usePromotions } from "@/store";
import { useNow } from "@/hooks/use-shop";
import { Listing } from "@/components/shop/Listing";
import { validateListingSearch } from "@/lib/listing-search";
import { bestSellers, newArrivals, saleProducts } from "@/lib/selectors";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/_shop/collections/best-sellers")({
  validateSearch: validateListingSearch,
  head: () => seo("sections.bestSelling"),
  component: Page,
});

function Page() {
  const { t } = useTranslation();
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const products = useCatalog((s) => s.products);
  const md = usePromotions((s) => s.markdowns);
  const now = useNow();
  void md; void now;
  const base = bestSellers(products);
  return <Listing title={t("sections.bestSelling")} base={base} search={search.sort ? search : { ...search, sort: "bestSelling" }} onSearch={(s) => navigate({ to: ".", search: s, replace: true })} />;
}
