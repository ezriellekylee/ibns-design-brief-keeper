import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { useLoyalty } from "@/store";
import { uid } from "@/store/persist";
import { signInCustomer } from "@/lib/shop-actions";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/_shop/account_/register")({
  validateSearch: (s: Record<string, unknown>): { redirect?: string } => (typeof s["redirect"] === "string" && s["redirect"].startsWith("/") ? { redirect: s["redirect"] } : {}),
  head: () => seo("account.register"),
  component: Register,
});

function Register() {
  const { t } = useTranslation();
  const { redirect } = Route.useSearch();
  const navigate = useNavigate();
  const add = useLoyalty((s) => s.addCustomer);
  const [f, setF] = useState({ name: "", email: "", pw: "" });
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const id = uid("u");
    add({ id, name: f.name.trim(), email: f.email.trim(), role: "registered", addresses: [], points: 0, recentlyViewed: [] });
    signInCustomer(id);
    void navigate({ to: redirect ?? "/account" });
  };
  return (
    <div className="container-x max-w-md py-8 md:py-12">
      <h1 className="h1 mb-2">{t("account.register")}</h1>
      <p className="mb-6 rounded bg-warning/10 p-2 text-sm font-semibold text-warning">{t("account.demoMode")}</p>
      <form onSubmit={submit} className="card-flat space-y-4 p-4">
        <div><label htmlFor="rn" className="label">{t("checkout.name")}</label><input id="rn" required minLength={2} autoComplete="name" value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} className="field" /></div>
        <div><label htmlFor="re" className="label">{t("checkout.email")}</label><input id="re" type="email" required autoComplete="email" dir="ltr" value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} className="field" /></div>
        <div><label htmlFor="rp" className="label">{t("account.password")}</label><input id="rp" type="password" required minLength={6} autoComplete="new-password" value={f.pw} onChange={(e) => setF({ ...f, pw: e.target.value })} className="field" /></div>
        <button className="btn-primary w-full">{t("account.createAccount")}</button>
      </form>
    </div>
  );
}
