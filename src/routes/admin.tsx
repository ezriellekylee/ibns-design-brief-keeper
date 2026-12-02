import { useRestoreClientState } from "@/hooks/use-restore";
import { createFileRoute, Outlet, useNavigate, useHydrated } from "@tanstack/react-router";
import { useEffect } from "react";
import { AdminShell } from "@/components/admin/AdminShell";
import { useSession } from "@/store";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/admin")({ head: () => ({ ...seo("admin.backOffice"), meta: [...seo("admin.backOffice").meta, { name: "robots", content: "noindex" }] }), component: AdminLayout });

function AdminLayout() {
  const hydrated = useHydrated();
  useRestoreClientState();
  const role = useSession((s) => s.staffRole);
  const navigate = useNavigate();
  useEffect(() => {
    if (!hydrated || role) return;
    const tm = setTimeout(() => { if (!useSession.getState().staffRole) void navigate({ to: "/admin/sign-in" }); }, 50);
    return () => clearTimeout(tm);
  }, [hydrated, role]);
  if (!role) return <div className="min-h-screen bg-ink-50" aria-busy="true" />;
  return <AdminShell><Outlet /></AdminShell>;
}
