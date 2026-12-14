import { createFileRoute } from "@tanstack/react-router";
import { useTranslation } from "react-i18next";
import { ShopShell } from "@/components/shop/ShopShell";
import { BestSelling, FeaturedCategories, FeaturedReviews, LoyaltySection, NewArrivals, Recommended, RecentlyViewed, SaleDeals } from "@/components/shop/Sections";
import { BenefitsRow, HeroSlider, LifestyleBanner, PromoPair, Reveal, TopStrip } from "@/components/shop/home/HomeSections";
import { Splash } from "@/components/shop/home/Splash";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/")({
  head: () => seo("meta.homeTitle"),
  component: Index,
});

function Index() {
  const { t } = useTranslation();
  return (
    <>
    <Splash />
    <ShopShell>
      <h1 className="sr-only">{t("meta.homeTitle")}</h1>
      <TopStrip />
      <HeroSlider />
      <BenefitsRow />
      <Reveal><PromoPair /></Reveal>
      <Reveal><FeaturedCategories /></Reveal>
      <Reveal><SaleDeals /></Reveal>
      <Reveal><BestSelling /></Reveal>
      <Reveal><NewArrivals /></Reveal>
      <Reveal><LifestyleBanner /></Reveal>
      <Reveal><Recommended /></Reveal>
      <RecentlyViewed />
      <Reveal><FeaturedReviews /></Reveal>
      <Reveal><LoyaltySection /></Reveal>
    </ShopShell>
    </>
  );
}
