import { createFileRoute, Outlet } from "@tanstack/react-router";
import { ShopShell } from "@/components/shop/ShopShell";

export const Route = createFileRoute("/_shop")({
  component: () => <ShopShell><Outlet /></ShopShell>,
});
