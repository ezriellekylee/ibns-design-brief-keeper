import { createFileRoute } from "@tanstack/react-router";
import { useTranslation } from "react-i18next";
import { ShopShell } from "@/components/shop/ShopShell";
import { BestSelling, FeaturedCategories, FeaturedReviews, LoyaltySection, NewArrivals, Recommended, RecentlyViewed, SaleDeals } from "@/components/shop/Sections";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/")({
  head: () => seo("meta.homeTitle"),
  component: Index,
});

function Index() {
  const { t } = useTranslation();
  return (
    <ShopShell>
      <h1 className="sr-only">{t("meta.homeTitle")}</h1>
      <FeaturedCategories />
      <SaleDeals />
      <BestSelling />
      <NewArrivals />
      <Recommended />
      <RecentlyViewed />
      <FeaturedReviews />
      <LoyaltySection />
    </ShopShell>
  );
}
