import { useRestoreClientState } from "@/hooks/use-restore";
import type { ReactNode } from "react";
import { useTranslation } from "react-i18next";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { BottomTabs } from "./BottomTabs";
import { MiniCart } from "./MiniCart";
import { LiveChat } from "./LiveChat";
import { OfflineBanner } from "./Pwa";

export function ShopShell({ children }: { children: ReactNode }) {
  const { t } = useTranslation();
  useRestoreClientState();
  return (
    <div className="flex min-h-screen flex-col">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:start-2 focus:top-2 focus:z-50 focus:bg-white focus:p-2">{t("common.skip")}</a>
      <OfflineBanner />
      <Header />
      <main id="main" className="flex-1">{children}</main>
      <Footer />
      <BottomTabs />
      <MiniCart />
      <LiveChat />
    </div>
  );
}
