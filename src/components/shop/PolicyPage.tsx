import { useTranslation } from "react-i18next";
export function PolicyPage({ titleKey }: { titleKey: string }) {
  const { t } = useTranslation();
  return (
    <div className="container-x max-w-3xl py-8">
      <h1 className="h1 mb-4">{t(titleKey)}</h1>
      <div className="card-flat space-y-3 p-4 text-ink-700"><p className="font-semibold text-warning">{t("help.placeholder")}</p><p>{t("help.placeholder")}</p><p>{t("help.placeholder")}</p></div>
    </div>
  );
}
