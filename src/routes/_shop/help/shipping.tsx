import { createFileRoute } from "@tanstack/react-router";
import { PolicyPage } from "@/components/shop/PolicyPage";
import { seo } from "@/lib/seo";
export const Route = createFileRoute("/_shop/help/shipping")({ head: () => seo("support.shipping"), component: () => <PolicyPage titleKey="support.shipping" /> });
