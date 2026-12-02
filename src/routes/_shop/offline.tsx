import { createFileRoute, Link } from "@tanstack/react-router";
import { WifiOff } from "lucide-react";
import { useTranslation } from "react-i18next";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/_shop/offline")({ head: () => seo("offline.title"), component: Offline });
function Offline() {
  const { t } = useTranslation();
  return <div className="container-x flex flex-col items-center gap-4 py-16 text-center"><WifiOff className="size-12 text-brand-700" /><h1 className="h1">{t("offline.title")}</h1><p className="text-ink-600">{t("offline.body")}</p><Link to="/" className="btn-primary">{t("errors.goHome")}</Link></div>;
}
