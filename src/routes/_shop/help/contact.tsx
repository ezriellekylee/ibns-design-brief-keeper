import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { toast } from "sonner";
import { Mail, Phone } from "lucide-react";
import { STORE } from "@/config/store";
import { submitContact } from "@/lib/shop-actions";
import { seo } from "@/lib/seo";
export const Route = createFileRoute("/_shop/help/contact")({ head: () => seo("support.contact"), component: Contact });
function Contact() {
  const { t } = useTranslation();
  const [f, setF] = useState({ name: "", email: "", message: "" });
  return (
    <div className="container-x max-w-3xl py-8">
      <h1 className="h1 mb-4">{t("support.contact")}</h1>
      <div className="mb-6 grid gap-2 sm:grid-cols-2">
        <p className="card-flat flex items-center gap-2 p-3"><Mail className="size-5 text-brand-700" /><bdi dir="ltr">{STORE.support.email}</bdi></p>
        <p className="card-flat flex items-center gap-2 p-3"><Phone className="size-5 text-brand-700" /><bdi dir="ltr">{STORE.support.phone}</bdi></p>
      </div>
      <form className="card-flat space-y-4 p-4" onSubmit={(e) => { e.preventDefault(); submitContact(f.name, f.email, f.message); setF({ name: "", email: "", message: "" }); toast.success(t("help.sent")); }}>
        <div><label htmlFor="cn" className="label">{t("checkout.name")}</label><input id="cn" required autoComplete="name" className="field" value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} /></div>
        <div><label htmlFor="ce" className="label">{t("checkout.email")}</label><input id="ce" required type="email" dir="ltr" autoComplete="email" className="field" value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} /></div>
        <div><label htmlFor="cm" className="label">{t("help.message")}</label><textarea id="cm" required minLength={5} className="field min-h-32" value={f.message} onChange={(e) => setF({ ...f, message: e.target.value })} /></div>
        <button className="btn-primary">{t("help.send")}</button>
      </form>
    </div>
  );
}
