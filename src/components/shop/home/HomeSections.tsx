import { Link } from "@tanstack/react-router";
import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { useTranslation } from "react-i18next";
import { BadgeCheck, ChevronLeft, ChevronRight, CreditCard, Gift, Headphones, Pause, Play, RotateCcw, ShieldCheck, Truck } from "lucide-react";
import { useCatalog, usePromotions } from "@/store";
import { useLang, useNow } from "@/hooks/use-shop";
import { newArrivals, salePrice, saleProducts } from "@/lib/selectors";
import { PriceBlock } from "../Price";
import { WishlistButton } from "../wishlist/Wishlist";
import shoe from "@/assets/home/hero_shoe.jpg.asset.json";
import athlete from "@/assets/home/hero_athlete.jpg.asset.json";
import football from "@/assets/home/hero_football.jpg.asset.json";
import runner from "@/assets/home/lifestyle_runner.jpg.asset.json";

/** Fades children up once they scroll into view; static for reduced motion. */
export function Reveal({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(true);
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (el.getBoundingClientRect().top < window.innerHeight) return;
    setShown(false);
    const io = new IntersectionObserver(([e]) => { if (e?.isIntersecting) { setShown(true); io.disconnect(); } }, { rootMargin: "0px 0px -10% 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return <div ref={ref} className={`transition duration-700 ease-out ${shown ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"}`}>{children}</div>;
}

export function TopStrip() {
  const { t } = useTranslation();
  const items = [[Truck, "delivery"], [ShieldCheck, "secure"], [RotateCcw, "returns"], [Headphones, "support"]] as const;
  return (
    <div className="border-b border-ink-200 bg-ink-50">
      <ul className="container-x no-scrollbar flex gap-6 overflow-x-auto py-2 text-xs font-semibold text-ink-700 md:justify-between">
        {items.map(([I, k]) => <li key={k} className="flex shrink-0 items-center gap-1.5"><I className="size-4 text-brand-600" aria-hidden />{t(`home.strip.${k}`)}</li>)}
      </ul>
    </div>
  );
}

const slides = [
  { img: shoe.url, k: "s1", to: "/category/$slug", slug: "running", dark: false },
  { img: athlete.url, k: "s2", to: "/category/$slug", slug: "fitness", dark: true },
  { img: football.url, k: "s3", to: "/category/$slug", slug: "football", dark: true },
] as const;

export function HeroSlider() {
  const { t } = useTranslation();
  const [i, setI] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [hover, setHover] = useState(false);
  const touchX = useRef<number | null>(null);
  useEffect(() => { setPlaying(!window.matchMedia("(prefers-reduced-motion: reduce)").matches); }, []);
  useEffect(() => {
    if (!playing || hover) return;
    const id = setInterval(() => setI((n) => (n + 1) % slides.length), 6000);
    return () => clearInterval(id);
  }, [playing, hover]);
  const go = (n: number) => { setPlaying(false); setI((n + slides.length) % slides.length); };
  const isRtl = typeof document !== "undefined" && document.documentElement.dir === "rtl";
  return (
    <section aria-roledescription="carousel" aria-label={t("home.hero.label")} className="relative overflow-hidden bg-ink-900"
      onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)} onFocus={() => setHover(true)} onBlur={() => setHover(false)}
      onKeyDown={(e) => { if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return; e.preventDefault(); const fwd = (e.key === "ArrowRight") !== isRtl; go(i + (fwd ? 1 : -1)); }}
      onTouchStart={(e) => { touchX.current = e.touches[0]?.clientX ?? null; }}
      onTouchEnd={(e) => { const s = touchX.current; const x = e.changedTouches[0]?.clientX; if (s == null || x == null || Math.abs(x - s) < 40) return; const fwd = (x < s) !== isRtl; go(i + (fwd ? 1 : -1)); }}>
      <div className="relative aspect-[4/5] md:aspect-[16/9] lg:aspect-[21/8]">
        {slides.map((s, n) => (
          <div key={s.k} aria-hidden={n !== i} inert={n !== i} className={`absolute inset-0 transition-opacity duration-700 ${n === i ? "opacity-100" : "pointer-events-none opacity-0"}`}>
            <img src={s.img} alt="" width={1792} height={1008} loading={n === 0 ? "eager" : "lazy"} fetchPriority={n === 0 ? "high" : "auto"}
              className={`size-full object-cover object-[70%_center] transition-transform duration-[6000ms] ease-out rtl:-scale-x-100 ${n === i ? "scale-105" : "scale-100"}`} />
            <div className={`absolute inset-0 ${s.dark ? "hero-overlay-dark" : "hero-overlay-light"}`} />
            <div className={`absolute inset-0 md:hidden ${s.dark ? "bg-linear-to-t from-ink-900/90 via-ink-900/40" : "bg-linear-to-t from-white via-white/70"} to-transparent`} />
            <div className="container-x absolute inset-0 flex items-end pb-16 md:items-center md:pb-0 md:px-20">
              <div className={`max-w-md ${s.dark ? "text-white" : "text-ink-900"} ${n === i ? "animate-in fade-in slide-in-from-bottom-4 duration-700" : ""}`}>
                <p className="mb-2 inline-block bg-brand-gradient px-2 py-0.5 text-xs font-bold uppercase tracking-wider text-white">{t(`home.hero.${s.k}k`)}</p>
                <h2 className="font-display text-3xl font-extrabold leading-tight md:text-5xl">{t(`home.hero.${s.k}t`)}</h2>
                <p className={`mt-3 text-sm md:text-base ${s.dark ? "text-white/80" : "text-ink-600"}`}>{t(`home.hero.${s.k}b`)}</p>
                <Link to={s.to} params={{ slug: s.slug }} tabIndex={n === i ? 0 : -1} className="mt-5 inline-flex min-h-11 items-center gap-2 rounded bg-brand-gradient px-6 font-bold text-white shadow-lift transition hover:brightness-110">
                  {t("home.hero.shop")} <ChevronRight className="size-4 rtl:rotate-180" />
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
      <button type="button" onClick={() => go(i - 1)} aria-label={t("common.previous")} className="absolute start-3 top-1/2 hidden size-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/80 text-ink-900 shadow-card backdrop-blur-sm transition hover:bg-white md:inline-flex"><ChevronLeft className="size-5 rtl:rotate-180" /></button>
      <button type="button" onClick={() => go(i + 1)} aria-label={t("common.next")} className="absolute end-3 top-1/2 hidden size-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/80 text-ink-900 shadow-card backdrop-blur-sm transition hover:bg-white md:inline-flex"><ChevronRight className="size-5 rtl:rotate-180" /></button>
      <div className="absolute inset-x-0 bottom-4 flex items-center justify-center gap-2">
        {slides.map((s, n) => (
          <button key={s.k} type="button" onClick={() => go(n)} aria-label={t("home.hero.goTo", { n: n + 1 })} aria-current={n === i} className="flex h-11 items-center px-1">
            <span className={`block h-1.5 rounded-full transition-all ${n === i ? "w-8 bg-brand-500" : "w-3 bg-white/70"}`} />
          </button>
        ))}
        <button type="button" onClick={() => setPlaying((p) => !p)} aria-label={playing ? t("home.hero.pause") : t("home.hero.play")} className="ms-1 inline-flex size-9 items-center justify-center rounded-full bg-white/80 text-ink-900 hover:bg-white">
          {playing ? <Pause className="size-4" /> : <Play className="size-4" />}
        </button>
      </div>
    </section>
  );
}

export function BenefitsRow() {
  const { t } = useTranslation();
  const items = [[BadgeCheck, "original"], [Gift, "points"], [Truck, "delivery"], [RotateCcw, "returns"], [CreditCard, "pay"]] as const;
  return (
    <section aria-label={t("home.benefits.label")} className="container-x pt-6 md:pt-8">
      <ul className="grid grid-cols-2 gap-3 rounded-lg border border-ink-200 bg-white p-3 shadow-card md:grid-cols-3 lg:grid-cols-5">
        {items.map(([I, k]) => (
          <li key={k} className="group flex items-center gap-3 rounded p-2 transition hover:bg-brand-50">
            <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-full bg-brand-50 text-brand-600 transition group-hover:scale-110 group-hover:bg-brand-gradient group-hover:text-white"><I className="size-5" aria-hidden /></span>
            <span className="min-w-0"><span className="block truncate text-sm font-bold text-ink-900">{t(`home.benefits.${k}`)}</span><span className="block truncate text-xs text-ink-500">{t(`home.benefits.${k}B`)}</span></span>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function PromoPair() {
  const { t } = useTranslation();
  const lang = useLang();
  const now = useNow();
  const products = useCatalog((s) => s.products);
  const md = usePromotions((s) => s.markdowns);
  const deal = useMemo(() => saleProducts(products, md, now)[0], [products, md, now]);
  const fresh = useMemo(() => newArrivals(products)[0], [products]);
  const cards = [deal && { p: deal, k: "deal", cls: "bg-brand-50" }, fresh && { p: fresh, k: "fresh", cls: "bg-ink-100" }].filter(Boolean) as { p: NonNullable<typeof deal>; k: string; cls: string }[];
  if (!cards.length) return null;
  return (
    <section aria-label={t("home.promo.deal")} className="container-x grid gap-4 pt-8 md:grid-cols-2 md:pt-12">
      {cards.map(({ p, k, cls }) => (
        <div key={k} className="relative">
        <WishlistButton productId={p.id} name={p.name[lang]} className="absolute end-3 top-3 z-10" />
        <Link to="/product/$slug" params={{ slug: p.slug }} className={`group grid grid-cols-[minmax(0,1fr)_40%] items-center gap-3 overflow-hidden rounded-lg p-5 transition hover:shadow-lift ${cls}`}>
          <div className="min-w-0">
            <p className="text-xs font-bold uppercase tracking-wider text-brand-700">{t(`home.promo.${k}`)}</p>
            <h3 className="mt-1 line-clamp-2 font-display text-xl font-extrabold text-ink-900 md:text-2xl">{p.name[lang]}</h3>
            <p className="mt-1 text-sm text-ink-600">{t(`home.promo.${k}B`)}</p>
            <div className="mt-3"><PriceBlock price={p.price} sale={salePrice(p, md, now)} /></div>
            <span className="mt-3 inline-flex min-h-10 items-center gap-1 rounded bg-ink-900 px-4 text-sm font-bold text-white transition group-hover:bg-brand-gradient">{t("home.hero.shop")} <ChevronRight className="size-4 rtl:rotate-180" /></span>
          </div>
          <img src={p.images[0]} alt="" width={400} height={400} loading="lazy" className="aspect-square w-full rounded object-cover transition duration-500 group-hover:-rotate-3 group-hover:scale-110" />
        </Link>
        </div>
      ))}
    </section>
  );
}

export function LifestyleBanner() {
  const { t } = useTranslation();
  return (
    <section aria-labelledby="s-life" className="container-x py-8 md:py-12">
      <div className="group relative overflow-hidden rounded-lg bg-ink-900">
        <img src={runner.url} alt="" width={1904} height={816} loading="lazy" className="aspect-[4/3] w-full object-cover transition duration-[1500ms] group-hover:scale-105 md:aspect-[21/9]" />
        <div className="absolute inset-0 hero-overlay-dark" />
        <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center text-white">
          <h2 id="s-life" className="font-display text-3xl font-extrabold md:text-5xl">{t("home.life.title")}</h2>
          <p className="mt-3 max-w-lg text-sm text-white/80 md:text-base">{t("home.life.body")}</p>
          <Link to="/collections/new" className="mt-5 inline-flex min-h-11 items-center gap-2 rounded bg-brand-gradient px-6 font-bold text-white shadow-lift transition hover:brightness-110">{t("home.life.cta")} <ChevronRight className="size-4 rtl:rotate-180" /></Link>
        </div>
      </div>
    </section>
  );
}
