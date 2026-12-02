import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { Lock, Loader2, ChevronDown, Wallet, CreditCard, Check } from "lucide-react";
import { useCart, useSettings } from "@/store";
import { useCartView, useCustomer, useLang } from "@/hooks/use-shop";
import { CartLines } from "@/components/shop/CartLines";
import { PromoField, Totals } from "@/components/shop/CartSummary";
import { LoyaltyWidget } from "@/components/shop/LoyaltyWidget";
import { Empty } from "@/components/shop/bits";
import { Price } from "@/components/shop/Price";
import { useOnline } from "@/components/shop/Pwa";
import { placeOrder } from "@/lib/shop-actions";
import { seo } from "@/lib/seo";
import type { Address } from "@/types";

export const Route = createFileRoute("/_shop/checkout")({ head: () => seo("checkout.title"), component: Checkout });

const STEPS = ["contact", "address", "shippingOption", "payment", "review"] as const;
const luhn = (n: string) => { let s = 0; let alt = false; for (let i = n.length - 1; i >= 0; i--) { let d = Number(n[i]); if (alt) { d *= 2; if (d > 9) d -= 9; } s += d; alt = !alt; } return n.length >= 13 && s % 10 === 0; };


function F({ id, label, value, onChange, error, ...rest }: { id: string; label: string; value: string; onChange: (v: string) => void; error?: string | undefined } & Omit<React.InputHTMLAttributes<HTMLInputElement>, "onChange" | "value" | "id">) {
  return (
    <div>
      <label htmlFor={id} className="label">{label}</label>
      <input id={id} value={value} onChange={(e) => onChange(e.target.value)} aria-invalid={!!error} aria-describedby={error ? `${id}-err` : undefined} className={`field ${error ? "border-brand-700" : ""}`} {...rest} />
      {error && <p id={`${id}-err`} className="mt-1 text-sm text-brand-700">{error}</p>}
    </div>
  );
}

function Checkout() {
  const { t } = useTranslation();
  const lang = useLang();
  const navigate = useNavigate();
  const customer = useCustomer();
  const settings = useSettings();
  const online = useOnline();
  const [mode, setMode] = useState<"choose" | "guest" | "account">(customer ? "account" : "choose");
  const [step, setStep] = useState(0);
  const [email, setEmail] = useState("");
  const [addr, setAddr] = useState<Address>({ name: "", phone: "", line1: "", city: "", regionId: settings.regions[0]?.id ?? "" });
  const [optionId, setOptionId] = useState(settings.shippingOptions[0]?.id ?? "");
  const [pay, setPay] = useState<"card" | "wallet">(settings.payments.card ? "card" : "wallet");
  const [card, setCard] = useState({ number: "", exp: "", cvc: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [processing, setProcessing] = useState(false);
  const [summaryOpen, setSummaryOpen] = useState(false);
  const { rows, totals, promo, perk } = useCartView(addr.regionId, optionId);
  const promoCode = useCart((s) => s.promoCode);

  useEffect(() => {
    if (customer) { setMode("account"); setEmail(customer.email); const a = customer.addresses[0]; if (a) setAddr(a); }
  }, [customer?.id]);

  if (!rows.length && !processing) return <div className="container-x py-12"><Empty title={t("cart.empty")} action={<Link to="/" className="btn-primary">{t("cart.continue")}</Link>} /></div>;

  const validate = (): boolean => {
    const e: Record<string, string> = {};
    const s = STEPS[step];
    if (s === "contact" && !/^\S+@\S+\.\S+$/.test(email)) e["email"] = t("validation.email");
    if (s === "address") {
      if (addr.name.trim().length < 2) e["name"] = t("validation.required");
      if (!/^[+\d\s-]{7,}$/.test(addr.phone)) e["phone"] = t("validation.phone");
      if (addr.line1.trim().length < 3) e["line1"] = t("validation.required");
      if (addr.city.trim().length < 2) e["city"] = t("validation.required");
    }
    if (s === "payment" && pay === "card") {
      const n = card.number.replace(/\s/g, "");
      if (!luhn(n)) e["number"] = t("validation.card");
      const m = card.exp.match(/^(\d{2})\/(\d{2})$/);
      if (!m || Number(m[1]) < 1 || Number(m[1]) > 12) e["exp"] = t("validation.expiry");
      if (!/^\d{3,4}$/.test(card.cvc)) e["cvc"] = t("validation.cvc");
    }
    setErrors(e);
    return Object.keys(e).length === 0;
  };
  const next = () => { if (validate()) setStep((s) => Math.min(STEPS.length - 1, s + 1)); };
  const payNow: "card" | "wallet" = settings.payments[pay] ? pay : settings.payments.card ? "card" : "wallet";
  const place = () => {
    setProcessing(true);
    setTimeout(() => {
      const o = placeOrder({
        customerId: customer?.id ?? null, ...(customer ? {} : { guestEmail: email }),
        lines: rows.map((r) => ({ productId: r.productId, variantId: r.variantId, qty: r.qty, unitPrice: r.unitPrice })),
        subtotal: totals.subtotal, ...(promo && promoCode ? { promoCode: promo.code } : {}), promoDiscount: totals.promoDiscount,
        ...(perk ? { perkId: perk.id } : {}), loyaltyCredit: totals.loyaltyCredit,
        ...(totals.pointsUsed > 0 ? { pointsRedeemed: totals.pointsUsed, pointsCredit: totals.pointsCredit } : {}),
        shippingOptionId: optionId, regionId: addr.regionId, shippingFee: totals.shippingFee, taxRatePercent: settings.taxRatePercent, tax: totals.tax, total: totals.total,
        paymentMethod: payNow, address: addr,
      });
      void navigate({ to: "/order/$number", params: { number: o.number } });
    }, 1500);
  };

  const summary = (
    <div className="space-y-4">
      <div className="card-flat px-4"><CartLines /></div>
      <div className="card-flat space-y-4 p-4"><PromoField /><Totals regionId={addr.regionId} optionId={optionId} /></div>
    </div>
  );
  const loyalty = <LoyaltyWidget compact redirect="/checkout" />;

  return (
    <div className="container-x py-6 md:py-8">
      <h1 className="h1 mb-2">{t("checkout.title")}</h1>
      <p className="mb-4 flex items-center gap-2 text-sm font-semibold text-success"><Lock className="size-4" />{t("checkout.secure")}</p>
      {/* Mobile/Tablet collapsible summary */}
      <div className="mb-4 lg:hidden">
        <button type="button" onClick={() => setSummaryOpen(!summaryOpen)} aria-expanded={summaryOpen} className="card-flat flex min-h-12 w-full items-center justify-between px-4 font-semibold">
          <span className="inline-flex items-center gap-1">{t("checkout.summary")}<ChevronDown className={`size-4 transition ${summaryOpen ? "rotate-180" : ""}`} /></span><Price amount={totals.total} />
        </button>
        {summaryOpen && <div className="mt-3">{summary}</div>}
        {/* Loyalty balance + tier stay visible on phone/tablet (A.10 step 4) */}
        <div className="mt-3">{loyalty}</div>
      </div>
      <div className="grid gap-8 lg:grid-cols-[7fr_5fr]">
        <div>
          {mode === "choose" ? (
            <div className="grid gap-3 sm:grid-cols-2">
              <button type="button" className="btn-primary min-h-14" onClick={() => setMode("guest")}>{t("checkout.guest")}</button>
              <Link to="/account/sign-in" search={{ redirect: "/checkout" }} className="btn-secondary min-h-14">{t("checkout.signIn")}</Link>
            </div>
          ) : (
            <>
              <ol className="mb-6 flex gap-1" aria-label={t("checkout.steps")}>
                {STEPS.map((s, i) => (
                  <li key={s} className="flex-1">
                    <button type="button" disabled={i > step} onClick={() => setStep(i)} aria-label={t(`checkout.${s}`)} aria-current={i === step ? "step" : undefined} className="w-full text-start">
                      <span className={`block h-1.5 -skew-x-[14deg] ${i <= step ? "bg-brand-gradient" : "bg-ink-200"}`} />
                      <span className={`mt-1 hidden text-xs font-semibold md:block ${i === step ? "text-brand-700" : "text-ink-600"}`}>{t(`checkout.${s}`)}</span>
                    </button>
                  </li>
                ))}
              </ol>
              <section className="card-flat space-y-4 p-4 md:p-6" aria-labelledby="step-h">
                <h2 id="step-h" className="font-display text-xl font-extrabold">{t(`checkout.${STEPS[step]}`)}</h2>
                {customer && step === 0 && <p className="text-sm text-success">{t("checkout.savedDetails")}</p>}
                {STEPS[step] === "contact" && <F error={errors["email"]} id="email" label={t("checkout.email")} type="email" autoComplete="email" inputMode="email" dir="ltr" value={email} onChange={setEmail} />}
                {STEPS[step] === "address" && (
                  <div className="grid gap-3 md:grid-cols-2">
                    <F error={errors["name"]} id="name" label={t("checkout.name")} autoComplete="name" value={addr.name} onChange={(v) => setAddr({ ...addr, name: v })} />
                    <F error={errors["phone"]} id="phone" label={t("checkout.phone")} type="tel" autoComplete="tel" inputMode="tel" dir="ltr" value={addr.phone} onChange={(v) => setAddr({ ...addr, phone: v })} />
                    <div className="md:col-span-2"><F error={errors["line1"]} id="line1" label={t("checkout.line1")} autoComplete="address-line1" value={addr.line1} onChange={(v) => setAddr({ ...addr, line1: v })} /></div>
                    <F error={errors["city"]} id="city" label={t("checkout.city")} autoComplete="address-level2" value={addr.city} onChange={(v) => setAddr({ ...addr, city: v })} />
                    <div><label htmlFor="region" className="label">{t("checkout.region")}</label>
                      <select id="region" className="field" value={addr.regionId} onChange={(e) => setAddr({ ...addr, regionId: e.target.value })}>{settings.regions.map((r) => <option key={r.id} value={r.id}>{r.name[lang]}</option>)}</select></div>
                  </div>
                )}
                {STEPS[step] === "shippingOption" && (
                  <fieldset className="space-y-2"><legend className="sr-only">{t("checkout.shippingOption")}</legend>
                    {settings.shippingOptions.map((o) => {
                      const fee = (settings.regions.find((r) => r.id === addr.regionId)?.fee ?? 0) + o.extraFee;
                      return (
                        <label key={o.id} className={`flex min-h-14 cursor-pointer items-center gap-3 rounded border p-3 ${optionId === o.id ? "border-brand-500 bg-brand-50" : "border-ink-200"}`}>
                          <input type="radio" name="opt" checked={optionId === o.id} onChange={() => setOptionId(o.id)} className="size-5 accent-brand-500" />
                          <span className="flex-1"><span className="block font-semibold">{o.name[lang]}</span><span className="text-sm text-ink-600">{t("checkout.eta", { days: o.etaDays })}</span></span>
                          <Price amount={fee} className="font-bold" />
                        </label>
                      );
                    })}
                  </fieldset>
                )}
                {STEPS[step] === "payment" && (
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-2" role="radiogroup" aria-label={t("checkout.payment")}>
                      {settings.payments.card && <button type="button" role="radio" aria-checked={pay === "card"} onClick={() => setPay("card")} className={`flex min-h-14 items-center justify-center gap-2 rounded border font-semibold ${pay === "card" ? "border-brand-500 bg-brand-50 text-brand-700" : "border-ink-300"}`}><CreditCard className="size-5" />{t("checkout.card")}</button>}
                      {settings.payments.wallet && <button type="button" role="radio" aria-checked={pay === "wallet"} onClick={() => setPay("wallet")} className={`flex min-h-14 items-center justify-center gap-2 rounded border font-semibold ${pay === "wallet" ? "border-brand-500 bg-brand-50 text-brand-700" : "border-ink-300"}`}><Wallet className="size-5" />{t("checkout.wallet")}</button>}
                    </div>
                    {pay === "card" ? (
                      <div className="grid gap-3 md:grid-cols-3" dir="ltr">
                        <div className="md:col-span-3"><F error={errors["number"]} id="number" label={t("checkout.cardNumber")} autoComplete="cc-number" inputMode="numeric" dir="ltr" maxLength={23} value={card.number} onChange={(v) => setCard({ ...card, number: v.replace(/\D/g, "").slice(0, 19).replace(/(.{4})/g, "$1 ").trim() })} placeholder="0000 0000 0000 0000" /></div>
                        <F error={errors["exp"]} id="exp" label={t("checkout.expiry")} autoComplete="cc-exp" inputMode="numeric" dir="ltr" placeholder="MM/YY" maxLength={5} value={card.exp} onChange={(v) => { const d = v.replace(/\D/g, "").slice(0, 4); setCard({ ...card, exp: d.length > 2 ? `${d.slice(0, 2)}/${d.slice(2)}` : d }); }} />
                        <F error={errors["cvc"]} id="cvc" label={t("checkout.cvc")} autoComplete="cc-csc" inputMode="numeric" dir="ltr" type="password" maxLength={4} value={card.cvc} onChange={(v) => setCard({ ...card, cvc: v.replace(/\D/g, "").slice(0, 4) })} />
                      </div>
                    ) : <p className="rounded bg-ink-50 p-3 text-sm">{t("checkout.walletNote")}</p>}
                    <p className="text-xs text-ink-500">{t("checkout.simulated")}</p>
                  </div>
                )}
                {STEPS[step] === "review" && (
                  <div className="space-y-2 text-sm">
                    <p><strong>{t("checkout.email")}:</strong> <bdi dir="ltr">{email}</bdi></p>
                    <p><strong>{t("checkout.address")}:</strong> {addr.name}, {addr.line1}, {addr.city}, {settings.regions.find((r) => r.id === addr.regionId)?.name[lang]} · <bdi dir="ltr">{addr.phone}</bdi></p>
                    <p><strong>{t("checkout.shippingOption")}:</strong> {settings.shippingOptions.find((o) => o.id === optionId)?.name[lang]}</p>
                    <p><strong>{t("checkout.payment")}:</strong> {pay === "card" ? `${t("checkout.card")} •••• ${card.number.slice(-4)}` : t("checkout.wallet")}</p>
                    <div className="pt-2 lg:hidden"><Totals regionId={addr.regionId} optionId={optionId} /></div>
                  </div>
                )}
                <div className="flex flex-wrap gap-2 pt-2">
                  {step > 0 && <button type="button" className="btn-secondary" onClick={() => setStep(step - 1)}>{t("common.back")}</button>}
                  {step < STEPS.length - 1 ? <button type="button" className="btn-primary flex-1" onClick={next}>{t("common.continue")}</button> : (
                    <button type="button" className="btn-primary flex-1" onClick={place} disabled={processing || !online}>
                      {processing ? <><Loader2 className="size-4 animate-spin" />{t("checkout.processing")}</> : <><Lock className="size-4" />{t("checkout.placeOrder")}</>}
                    </button>
                  )}
                </div>
                {!online && <p className="text-sm text-brand-700">{t("checkout.offline")}</p>}
              </section>
              {step === STEPS.length - 1 && <p className="mt-3 flex items-center gap-2 text-xs text-ink-600"><Check className="size-4 text-success" />{t("checkout.encrypted")}</p>}
            </>
          )}
        </div>
        <aside className="hidden lg:block"><div className="sticky top-36 space-y-4">{summary}{loyalty}</div></aside>
      </div>
    </div>
  );
}
