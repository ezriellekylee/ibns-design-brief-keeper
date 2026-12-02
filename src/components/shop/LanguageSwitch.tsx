import { Globe } from "lucide-react";
import { useTranslation } from "react-i18next";
import i18n, { applyDir } from "@/i18n";
import { useLocale } from "@/store";

export function switchLanguage() {
  const next = i18n.language === "ar" ? "en" : "ar";
  void i18n.changeLanguage(next);
  applyDir(next);
  useLocale.getState().setLang(next);
}

export function LanguageSwitch({ className = "btn-ghost" }: { className?: string }) {
  const { t } = useTranslation();
  return (
    <button type="button" onClick={switchLanguage} className={className} lang={t("nav.languageCode")}>
      <Globe className="size-5" aria-hidden />
      <span>{t("nav.language")}</span>
    </button>
  );
}
