import { createFileRoute } from "@tanstack/react-router";
import { PolicyPage } from "@/components/shop/PolicyPage";
import { seo } from "@/lib/seo";
export const Route = createFileRoute("/_shop/help/returns")({ head: () => seo("support.returns"), component: () => <PolicyPage titleKey="support.returns" /> });
