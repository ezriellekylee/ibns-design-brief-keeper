import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { useLoyalty } from "@/store";
import { signInCustomer } from "@/lib/shop-actions";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/_shop/account_/sign-in")({
  validateSearch: (s: Record<string, unknown>): { redirect?: string } => (typeof s["redirect"] === "string" && s["redirect"].startsWith("/") ? { redirect: s["redirect"] } : {}),
  head: () => seo("account.signInTitle"),
  component: SignIn,
});

function SignIn() {
  const { t } = useTranslation();
  const { redirect } = Route.useSearch();
  const navigate = useNavigate();
  const customers = useLoyalty((s) => s.customers);
  const [email, setEmail] = useState("");
  const [pw, setPw] = useState("");
  const go = (id: string) => { signInCustomer(id); void navigate({ to: redirect ?? "/account" }); };
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const found = customers.find((c) => c.email.toLowerCase() === email.trim().toLowerCase());
    go(found?.id ?? customers.find((c) => c.role === "registered")?.id ?? "u1");
  };
  return (
    <div className="container-x max-w-md py-8 md:py-12">
      <h1 className="h1 mb-2">{t("account.signInTitle")}</h1>
      <p className="mb-6 rounded bg-warning/10 p-2 text-sm font-semibold text-warning">{t("account.demoMode")}</p>
      <form onSubmit={submit} className="card-flat space-y-4 p-4">
        <div><label htmlFor="em" className="label">{t("checkout.email")}</label><input id="em" type="email" required autoComplete="email" dir="ltr" value={email} onChange={(e) => setEmail(e.target.value)} className="field" /></div>
        <div><label htmlFor="pw" className="label">{t("account.password")}</label><input id="pw" type="password" required autoComplete="current-password" value={pw} onChange={(e) => setPw(e.target.value)} className="field" /></div>
        <button className="btn-primary w-full">{t("checkout.signIn")}</button>
      </form>
      <div className="mt-4 grid gap-2">
        <button type="button" className="btn-secondary" onClick={() => go("u1")}>{t("account.demoRegistered")}</button>
        <button type="button" className="btn-secondary" onClick={() => go("u2")}>{t("account.demoLoyalty")}</button>
      </div>
      <p className="mt-6 text-center text-sm">{t("account.noAccount")} <Link to="/account/register" search={redirect ? { redirect } : {}} className="font-semibold text-brand-700 underline">{t("account.register")}</Link></p>
    </div>
  );
}
