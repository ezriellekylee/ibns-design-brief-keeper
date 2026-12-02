import { createFileRoute } from "@tanstack/react-router";
import * as Acc from "@radix-ui/react-accordion";
import { ChevronDown } from "lucide-react";
import { useTranslation } from "react-i18next";
import { seo } from "@/lib/seo";
export const Route = createFileRoute("/_shop/help/faq")({ head: () => seo("support.faq"), component: Faq });
function Faq() {
  const { t } = useTranslation();
  return (
    <div className="container-x max-w-3xl py-8">
      <h1 className="h1 mb-4">{t("support.faq")}</h1>
      <p className="mb-4 rounded bg-warning/10 p-2 text-sm font-semibold text-warning">{t("help.placeholder")}</p>
      <Acc.Root type="single" collapsible className="card-flat divide-y divide-ink-200">
        {[1, 2, 3, 4, 5].map((n) => (
          <Acc.Item key={n} value={`q${n}`}>
            <Acc.Header><Acc.Trigger className="group flex min-h-14 w-full items-center justify-between gap-2 px-4 text-start font-semibold">{t("help.faqQ", { n })}<ChevronDown className="size-4 shrink-0 transition group-data-[state=open]:rotate-180" /></Acc.Trigger></Acc.Header>
            <Acc.Content className="px-4 pb-4 text-ink-700">{t("help.placeholder")}</Acc.Content>
          </Acc.Item>
        ))}
      </Acc.Root>
    </div>
  );
}
