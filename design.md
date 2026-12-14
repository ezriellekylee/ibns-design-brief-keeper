A.0 Role, scope and ground rules
You are a senior front-end engineer and UI designer. Build a complete, production-quality, UI-only Progressive Web App for IBN.S, a retail sports shop: a full e-commerce storefront plus an internal admin back-office with role-based access.
Ground rules — follow all of them:
UI ONLY. NO DATABASE. NO BACKEND. Do not enable, connect or scaffold Supabase, Lovable Cloud, Firebase, any database, any auth provider, any payment SDK, any API route, or any external API calls. All data comes from typed mock files in src/data/. App state lives in client stores, persisted to localStorage (and one cookie for guest Recently Viewed, see A.7). Payments, emails, tracking updates and logins are simulated in the UI.
Build exactly what this spec describes. Do not add features, pages, sections, brands, products, policies or copy that are not in this spec. Where the spec says SAMPLE or uses a [PLACEHOLDER], use it as written and keep it in one config/mock file so the owner can replace it.
Arabic is the default language (lang="ar", dir="rtl"). English is fully supported via a language switch. Every visible string (storefront and admin) must come from the translation files. No hard-coded text.
Use the attached logo file exactly as supplied. Never redraw, recolour, re-type, mirror, skew, crop or stretch it.
Responsive, three layouts: Mobile <768px, Tablet 768–1023px, Desktop ≥1024px (A.4).
PWA: installable, works in any modern browser, no app-store download, offline-capable app shell (A.5).
First action: save this entire prompt as /design.md in the project root. Treat it as the single source of truth for every later change. When a later instruction says "see /design.md §A.x", open that section.
A.1 Tech stack
Concern
Choice
Framework
React 18 + TypeScript + Vite
Styling
Tailwind CSS (tokens in A.2). shadcn/ui primitives allowed, themed only with these tokens
Routing
React Router v6
State
Zustand with persist middleware (localStorage), one store per domain (A.11)
i18n
i18next + react-i18next, JSON locale files ar.json / en.json
Icons
lucide-react (use direction-aware icons; flip chevrons/arrows in RTL)
Charts (admin analytics)
recharts, brand colours only
PWA
vite-plugin-pwa (Workbox)
Forms
react-hook-form + zod for validation messages in both languages

A.2 Brand & design system
A.2.1 Logo (supplied file)
Attached image → save as src/assets/ibns-logo.png (transparent PNG, 350×100 px, wordmark aspect ≈ 3.5 : 1).
Attached icon files → save to public/icons/ with their exact filenames: pwa-192x192.png, pwa-512x512.png, maskable-512x512.png, apple-touch-icon-180x180.png.
Logo rules:
Always rendered left-to-right, never mirrored, including in Arabic/RTL (wrap it with dir="ltr").
Never recoloured, filtered, skewed, outlined or placed in text. It is an <img> with alt="IBN.S".
Place it only on white or very light surfaces (#FFFFFF, ink-50, brand-50). Its dark-maroon left side disappears on dark or red backgrounds.
Minimum height 24 px. Clear space on all sides ≥ 50 % of the logo's rendered height.
Header heights: Mobile 28 px · Tablet 32 px · Desktop 40 px. The logo always links to /.
```tsx
// src/components/brand/Logo.tsx
import logo from "@/assets/ibns-logo.png";


type LogoProps = { className?: string };


export function Logo({ className = "h-7 md:h-8 lg:h-10" }: LogoProps) {
  return (
    <span dir="ltr" className="inline-flex shrink-0">
      <img
        src={logo}
        alt="IBN.S"
        draggable={false}
        className={`w-auto select-none object-contain ${className}`}
      />
    </span>
  );
}
```

A.2.2 Colour system
Brand colours are sampled directly from the logo. The logo is a horizontal gradient from deep maroon (left) to crimson (right) on a white/transparent ground.
Token
Hex
Origin
Use
brand-950
#560014
Logo, darkest (left edge)
Deep accents, "New" badge, footer stripe start
brand-900
#690019
Logo gradient
Pressed states
brand-800
#890022
Logo gradient
Hover on dark accents
brand-700
#9C0028
Logo gradient
Links, sale prices, error text (8.6 : 1 on white)
brand-600
#B4002F
Logo gradient
Primary button hover
brand-500
#C50034
Logo, brightest (right edge)
Primary actions, Sale badges, focus ring, active nav (6.1 : 1 with white)
brand-400→brand-50
#D9597B #E899AE #F2C7D2 #F9E6EB #FCF2F5
Computed tints of #C50034 mixed with white
Soft backgrounds, selected rows, chips
white
#FFFFFF
Logo ground
Page and card surfaces, header

Brand gradient (stops measured across the logo, dark → bright, left → right): linear-gradient(90deg, #560014 0%, #5D0016 19%, #690019 31%, #78001E 44%, #890022 56%, #9C0028 69%, #B4002F 81%, #C50034 100%) Keep the gradient direction fixed left → right in both languages, as it is in the logo. Use it for primary CTA buttons, section-heading accent bars, the thin stripe above the footer, and active-tab indicators. Never use it behind the logo.
Supporting neutrals: Design decision (the logo has no grey/black; text needs a neutral):
Token
Hex
Use
ink-900
#16161A
Body text, headings (18 : 1 on white)
ink-700
#3C3C43
Strong secondary text
ink-600
#52525A
Secondary text (7.7 : 1)
ink-500
#6E6E76
Meta text, struck-through prices (5.0 : 1)
ink-400
#9A9AA1
Placeholders and disabled only (never for content)
ink-300 / ink-200 / ink-100 / ink-50
#C9C9CE #E2E2E5 #EFEFF1 #F7F7F8
Borders, dividers, skeletons, alt surfaces

Status colours: Design decision (needed for stock and order states; all ≥ 4.5 : 1 with white): success #1E7A46 (in stock, delivered) · warning #9A5A00 (low stock, pending) · info #1F5FAD (shipped, informational). Errors use brand-700. Sale/discount always uses the brand red.
Light theme only. The logo is designed for light backgrounds, so do not build a dark mode.
A.2.3 Typography: Design decision
The logo uses heavy, condensed, forward-slanted, angular letterforms. Echo that in English headings only. Arabic must never be slanted or faux-italic.
Role
English (LTR)
Arabic (RTL)
Display / H1–H3, section titles, prices
Barlow Condensed 700–800, uppercase allowed, italic allowed for H1/section titles
Cairo 800–900, upright
Body, UI, forms, tables
Barlow 400–600
Cairo 400–600

Type scale (mobile → desktop): H1 28→44 px · H2 22→32 · H3 18→22 · Body 15→16 · Small 13 · Price 18→22 (bold). Line-height: 1.2 for headings and 1.6 for body; use 1.7 for Arabic body text.
A.2.4 Shape, motion and brand motifs (derived from the logo)
14° forward slant. The logo's letter stems lean ~14°. Apply skewX(-14deg) to badges (Sale %, New, rank #), section-title accent bars and the active-nav underline only, with the inner text counter-skewed so it stays upright. The slant direction stays the same in RTL, matching the logo. Never skew body text, images, form fields or the logo.
Angular corners. The logo has hard, chamfered cuts, so use small radii: 2 px (badges), 4 px (buttons, inputs, cards), 8 px max (sheets, modals). No pill-shaped primary buttons.
Elevation: flat cards with a 1 px ink-200 border; on hover (desktop) lift with shadow-lift and a 2 px brand-500 bottom edge.
Motion: 150–250 ms ease-out. Respect prefers-reduced-motion (disable transforms and transitions), with one owner exception: the home hero slider's auto-advance stays ON for everyone, including devices that request reduced motion (owner decision, 2026-12-14). On those devices the slides simply change without the fade. The Pause/Play button is always visible; hovering with a mouse or keyboard focus pauses it; arrows, dots and swipes only change the slide and restart the 6 s timer.
A.2.5 Tokens as code
/* src/index.css */
@import url("https://fonts.googleapis.com/css2?family=Barlow:wght@400;500;600;700&family=Barlow+Condensed:ital,wght@0,600;0,700;0,800;1,700;1,800&family=Cairo:wght@400;500;600;700;800;900&display=swap");

@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  :root {
    /* Brand — sampled from the IBN.S logo */
    --brand-950: 346 100% 17%; /* #560014 */
    --brand-900: 346 100% 21%; /* #690019 */
    --brand-800: 345 100% 27%; /* #890022 */
    --brand-700: 345 100% 31%; /* #9C0028 */
    --brand-600: 344 100% 35%; /* #B4002F */
    --brand-500: 344 100% 39%; /* #C50034 */
    --brand-50:  342 63% 97%;  /* #FCF2F5 */

    /* shadcn/ui semantic mapping */
    --background: 0 0% 100%;
    --foreground: 240 8% 9%;          /* ink-900 */
    --card: 0 0% 100%;
    --card-foreground: 240 8% 9%;
    --popover: 0 0% 100%;
    --popover-foreground: 240 8% 9%;
    --primary: 344 100% 39%;          /* brand-500 */
    --primary-foreground: 0 0% 100%;
    --secondary: 240 7% 97%;          /* ink-50 */
    --secondary-foreground: 240 8% 9%;
    --muted: 240 7% 94%;              /* ink-100 */
    --muted-foreground: 240 4% 45%;   /* ink-500 */
    --accent: 342 63% 97%;            /* brand-50 */
    --accent-foreground: 345 100% 31%;/* brand-700 */
    --destructive: 345 100% 31%;      /* brand-700 */
    --destructive-foreground: 0 0% 100%;
    --border: 240 5% 89%;             /* ink-200 */
    --input: 240 5% 89%;
    --ring: 344 100% 39%;             /* brand-500 */
    --radius: 4px;

    --brand-gradient: linear-gradient(90deg, #560014 0%, #5D0016 19%, #690019 31%, #78001E 44%, #890022 56%, #9C0028 69%, #B4002F 81%, #C50034 100%);
  }

  html { -webkit-tap-highlight-color: transparent; }
  body { @apply bg-white text-ink-900 font-sans antialiased; }

  /* Arabic: Cairo everywhere, never slanted */
  html[lang="ar"] body { font-family: "Cairo", system-ui, sans-serif; line-height: 1.7; }
  html[lang="ar"] .font-display { font-family: "Cairo", sans-serif; font-weight: 800; font-style: normal; letter-spacing: 0; text-transform: none; }

  :focus-visible { @apply outline-none ring-2 ring-brand-500 ring-offset-2 ring-offset-white; }

  @media (prefers-reduced-motion: reduce) {
    *, *::before, *::after { animation-duration: 0.01ms !important; transition-duration: 0.01ms !important; scroll-behavior: auto !important; }
  }
}

@layer components {
  /* 14° slant motif from the logo — container skews, content stays upright */
  .slant { display: inline-flex; transform: skewX(-14deg); }
  .slant > * { display: inline-block; transform: skewX(14deg); }

  .badge-sale  { @apply slant rounded-sm bg-brand-500 px-2 py-0.5 text-xs font-bold text-white; }
  .badge-new   { @apply slant rounded-sm bg-brand-950 px-2 py-0.5 text-xs font-bold text-white; }
  .badge-rank  { @apply slant rounded-sm bg-white px-2 py-0.5 text-xs font-extrabold text-brand-700 ring-1 ring-brand-200; }
  .badge-verified { @apply inline-flex items-center gap-1 rounded-sm bg-success/10 px-1.5 py-0.5 text-xs font-semibold text-success; }

  .btn-primary {
    @apply inline-flex min-h-11 items-center justify-center gap-2 rounded px-5 font-semibold text-white transition
           hover:brightness-110 active:brightness-95 disabled:cursor-not-allowed disabled:opacity-50;
    background-image: var(--brand-gradient);
  }
  .btn-secondary { @apply inline-flex min-h-11 items-center justify-center gap-2 rounded border border-brand-500 bg-white px-5 font-semibold text-brand-700 transition hover:bg-brand-50; }
  .btn-ghost     { @apply inline-flex min-h-11 items-center justify-center gap-2 rounded px-3 font-medium text-ink-700 hover:bg-ink-50; }

  .section-title { @apply font-display text-2xl font-extrabold text-ink-900 md:text-3xl; }
  .section-title::after {
    content: ""; display: block; height: 4px; width: 56px; margin-top: 8px;
    background-image: var(--brand-gradient); transform: skewX(-14deg);
  }
  html[dir="rtl"] .section-title::after { margin-inline-start: 0; }

  .price-now  { @apply font-display text-lg font-bold text-ink-900 md:text-xl; }
  .price-sale { @apply font-display text-lg font-bold text-brand-700 md:text-xl; }
  .price-was  { @apply text-sm text-ink-500 line-through; }
}

// tailwind.config.ts
import type { Config } from "tailwindcss";

export default {
  darkMode: ["class"],
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    // Mobile-first: base = Mobile (<768) · md = Tablet (768–1023) · lg = Desktop (≥1024)
    screens: { md: "768px", lg: "1024px", xl: "1280px", "2xl": "1440px" },
    container: {
      center: true,
      padding: { DEFAULT: "1rem", md: "1.5rem", lg: "2rem" },
      screens: { xl: "1280px", "2xl": "1360px" },
    },
    extend: {
      colors: {
        brand: {
          50: "#FCF2F5", 100: "#F9E6EB", 200: "#F2C7D2", 300: "#E899AE", 400: "#D9597B",
          500: "#C50034", 600: "#B4002F", 700: "#9C0028", 800: "#890022", 900: "#690019", 950: "#560014",
        },
        ink: {
          50: "#F7F7F8", 100: "#EFEFF1", 200: "#E2E2E5", 300: "#C9C9CE", 400: "#9A9AA1",
          500: "#6E6E76", 600: "#52525A", 700: "#3C3C43", 800: "#26262B", 900: "#16161A",
        },
        success: "#1E7A46",
        warning: "#9A5A00",
        info: "#1F5FAD",
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: { DEFAULT: "hsl(var(--primary))", foreground: "hsl(var(--primary-foreground))" },
        secondary: { DEFAULT: "hsl(var(--secondary))", foreground: "hsl(var(--secondary-foreground))" },
        destructive: { DEFAULT: "hsl(var(--destructive))", foreground: "hsl(var(--destructive-foreground))" },
        muted: { DEFAULT: "hsl(var(--muted))", foreground: "hsl(var(--muted-foreground))" },
        accent: { DEFAULT: "hsl(var(--accent))", foreground: "hsl(var(--accent-foreground))" },
        popover: { DEFAULT: "hsl(var(--popover))", foreground: "hsl(var(--popover-foreground))" },
        card: { DEFAULT: "hsl(var(--card))", foreground: "hsl(var(--card-foreground))" },
      },
      fontFamily: {
        display: ['"Barlow Condensed"', "Cairo", "system-ui", "sans-serif"],
        sans: ["Barlow", "Cairo", "system-ui", "sans-serif"],
        arabic: ["Cairo", "system-ui", "sans-serif"],
      },
      backgroundImage: {
        "brand-gradient":
          "linear-gradient(90deg, #560014 0%, #5D0016 19%, #690019 31%, #78001E 44%, #890022 56%, #9C0028 69%, #B4002F 81%, #C50034 100%)",
      },
      borderRadius: { sm: "2px", DEFAULT: "4px", md: "6px", lg: "8px" },
      skew: { 14: "14deg" },
      boxShadow: {
        card: "0 1px 2px rgba(22,22,26,0.06)",
        lift: "0 8px 24px -8px rgba(86,0,20,0.25)",
        sheet: "0 -8px 32px rgba(22,22,26,0.18)",
      },
      minHeight: { 11: "2.75rem" },
      keyframes: {
        "slide-up": { from: { transform: "translateY(100%)" }, to: { transform: "translateY(0)" } },
        "fade-in": { from: { opacity: "0" }, to: { opacity: "1" } },
      },
      animation: { "slide-up": "slide-up 200ms ease-out", "fade-in": "fade-in 150ms ease-out" },
    },
  },
  plugins: [require("tailwindcss-animate")],
} satisfies Config;
A.3 Bilingual (Arabic default) & RTL
index.html ships with <html lang="ar" dir="rtl"> so the very first paint is Arabic RTL.
Language switch in the header (desktop/tablet) and in the mobile menu: shows "English" when Arabic is active and "العربية" when English is active. The choice persists in localStorage (ibns.lang).
On switch, update document.documentElement.lang and .dir. The whole layout mirrors except: the logo, the brand gradient direction, the 14° slant, product images, prices, phone numbers, card numbers, SKUs and order numbers (wrap these in dir="ltr").
Use Tailwind logical utilities only for horizontal spacing and position: ms-* me-* ps-* pe-* start-* end-* text-start text-end border-s border-e rounded-s rounded-e. Never use ml/mr/pl/pr/left/right for layout.
Directional icons (chevrons, arrows, "back") flip with rtl:rotate-180.
Mock data holds both languages for every customer-facing text: { ar: string; en: string }.
Currency, fixed: Omani Rial, written OMR 0.000 in both Arabic and English. That means the Latin code "OMR" first, a space, then the amount with Western digits (0–9), a "." decimal point and exactly 3 decimals. Examples: OMR 12.500, OMR 0.750, OMR 1,250.000. The format is the same in Arabic and English: do not translate "OMR", do not move it after the number in Arabic, and do not use Arabic-Indic digits for prices. Render every price inside dir="ltr" (the <Price> component does this) so it reads OMR 0.000 in the RTL layout too. All money goes through formatPrice(): prices, sale prices, cart and checkout totals, discounts, shipping fees, tax, promo-code fixed values, perk values, admin tables and charts. Admin money inputs accept 3 decimals (step="0.001") and show "OMR" as a fixed prefix.
Other numbers (quantities, ratings, points, dates): Western digits (0–9) in both languages by default, configurable in STORE.numerals ("latn" or "arab"). Prices always stay in Western digits.
Admin back-office is bilingual too, with the same switch and the same rules.
// src/i18n/index.ts
import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import ar from "./locales/ar.json";
import en from "./locales/en.json";

export type Lang = "ar" | "en";

const readSaved = (): Lang | null => {
  try { const v = localStorage.getItem("ibns.lang"); return v === "ar" || v === "en" ? v : null; }
  catch { return null; }
};

const applyDir = (lng: string) => {
  document.documentElement.lang = lng;
  document.documentElement.dir = lng === "ar" ? "rtl" : "ltr";
};

i18n.use(initReactI18next).init({
  resources: { ar: { translation: ar }, en: { translation: en } },
  lng: readSaved() ?? "ar",          // DEFAULT: Arabic
  fallbackLng: "ar",
  interpolation: { escapeValue: false },
});

applyDir(i18n.language);
i18n.on("languageChanged", (lng) => {
  applyDir(lng);
  try { localStorage.setItem("ibns.lang", lng); } catch { /* storage unavailable */ }
});

export default i18n;

// src/config/store.ts — the ONLY place for business settings. Owner replaces [PLACEHOLDERS].
export const STORE = {
  name: "IBN.S",
  instagramUrl: "https://www.instagram.com/ibn.s_sports",
  currency: {
    code: "OMR",                         // Omani Rial
    symbol: { ar: "OMR", en: "OMR" },    // same in both languages, as specified by the owner
    decimals: 3,                         // format: OMR 0.000
  },
  numerals: "latn" as "latn" | "arab",
  support: { email: "[SUPPORT_EMAIL]", phone: "[SUPPORT_PHONE]" },
  // SAMPLE operational values — editable by Super Admin in Settings (A.8); owner to confirm
  sample: {
    taxRatePercent: 0,          // SAMPLE — set the real tax rule
    newArrivalWindowDays: 30,   // items uploaded within N days get the "New" badge
    lowStockThreshold: 5,       // stock ≤ N shows "Low stock"
    recentlyViewedMax: 12,
    pointsPerCurrencyUnit: 1,   // SAMPLE loyalty earn rate: points per OMR 1.000
  },
} as const;

// src/lib/format.ts — prices are "OMR 0.000" in BOTH Arabic and English
import { STORE } from "@/config/store";

/** Round to 3 decimals (OMR precision) — use for every money calculation. */
export const roundOMR = (amount: number): number => Math.round((amount + Number.EPSILON) * 1000) / 1000;

export function formatPrice(amount: number, lng: "ar" | "en"): string {
  const d = STORE.currency.decimals; // 3
  // Same output for both languages: Western digits, "." decimal point, 3 decimals.
  const n = new Intl.NumberFormat("en-US", { minimumFractionDigits: d, maximumFractionDigits: d }).format(roundOMR(amount));
  return `${STORE.currency.symbol[lng]} ${n}`; // e.g. "OMR 12.500"
}

// src/components/Price.tsx — always LTR so the RTL layout still reads "OMR 0.000"
import { useTranslation } from "react-i18next";
export function Price({ amount, className = "" }: { amount: number; className?: string }) {
  const { i18n } = useTranslation();
  return <bdi dir="ltr" className={`whitespace-nowrap tabular-nums ${className}`}>{formatPrice(amount, i18n.language === "ar" ? "ar" : "en")}</bdi>;
}
Starter translation keys. Create the full files and add every other string the UI needs to both files in the same structure. Section titles are fixed as below.
src/i18n/locales/ar.json (excerpt):
{
  "nav": { "home": "الرئيسية", "categories": "الفئات", "sale": "التخفيضات", "newArrivals": "وصل حديثاً", "bestSellers": "الأكثر مبيعاً", "account": "حسابي", "cart": "السلة", "menu": "القائمة", "language": "English" },
  "search": { "placeholder": "ابحث عن المنتجات والفئات", "products": "المنتجات", "categories": "الفئات", "noResults": "لا توجد نتائج", "filters": "التصفية", "sort": "الترتيب", "clear": "مسح الكل" },
  "sections": {
    "featuredCategories": "الفئات المميزة", "saleDeals": "عروض التخفيضات والخصومات", "bestSelling": "الأكثر مبيعاً",
    "newArrivals": "وصل حديثاً", "recommended": "مقترحات لك", "recentlyViewed": "شوهدت مؤخراً",
    "reviews": "آراء العملاء", "loyalty": "مكافآت الولاء", "viewAll": "عرض الكل"
  },
  "badge": { "new": "جديد", "off": "خصم {{percent}}%", "verified": "مشترٍ موثّق" },
  "stock": { "in": "متوفر", "low": "كمية محدودة", "out": "نفدت الكمية" },
  "product": { "addToCart": "أضف إلى السلة", "size": "المقاس", "color": "اللون", "quantity": "الكمية", "description": "الوصف", "selectVariant": "اختر الخيار المطلوب" },
  "cart": { "title": "سلة التسوق", "empty": "سلتك فارغة", "promoCode": "رمز الخصم", "apply": "تطبيق", "loyaltyPoints": "نقاط الولاء", "subtotal": "المجموع الفرعي", "discount": "الخصم", "loyaltyCredit": "رصيد الولاء", "shipping": "الشحن", "tax": "الضريبة", "total": "الإجمالي", "checkout": "إتمام الشراء", "remove": "إزالة" },
  "checkout": { "guest": "الشراء كضيف", "signIn": "تسجيل الدخول", "contact": "معلومات التواصل", "address": "عنوان الشحن", "shippingOption": "طريقة الشحن", "payment": "الدفع", "review": "مراجعة الطلب", "placeOrder": "تأكيد الطلب", "secure": "دفع آمن ومشفّر", "card": "بطاقة", "wallet": "محفظة رقمية", "cardNumber": "رقم البطاقة", "expiry": "تاريخ الانتهاء", "cvc": "رمز التحقق" },
  "order": { "placed": "تم استلام الطلب", "packed": "تم التغليف", "shipped": "تم الشحن", "delivered": "تم التوصيل", "cancelled": "ملغي", "refunded": "تم الاسترداد", "tracking": "تتبع الشحنة" },
  "loyalty": { "balance": "رصيد النقاط", "tier": "المستوى", "perks": "مزايا قابلة للاستبدال", "redeem": "استبدال", "signInPrompt": "سجّل الدخول لعرض نقاط الولاء", "viewOnly": "عرض الرصيد فقط" },
  "support": { "shipping": "معلومات الشحن", "returns": "سياسة الاستبدال والاسترجاع", "faq": "الأسئلة الشائعة", "contact": "تواصل مع الدعم", "liveChat": "المحادثة المباشرة" },
  "pwa": { "offline": "أنت غير متصل بالإنترنت — تُعرض البيانات المحفوظة", "install": "ثبّت التطبيق", "iosHint": "للتثبيت: اضغط مشاركة ثم «إضافة إلى الشاشة الرئيسية»" },
  "roles": {
    "guest": "زائر", "registered": "عميل مسجّل", "loyalty": "عضو برنامج الولاء",
    "superAdmin": "المدير العام / مالك المتجر", "merchandising": "مدير العرض التجاري والتسويق",
    "fulfillment": "موظف المخزون وتجهيز الطلبات", "support": "وكيل دعم العملاء والإشراف"
  },
  "perm": {
    "full": "وصول كامل", "none": "لا يوجد وصول", "cookies": "نشط (ملفات تعريف الارتباط)", "syncedToAccount": "متزامن مع الحساب",
    "guestCheckout": "الشراء كضيف", "savedDetails": "بيانات محفوظة", "postPurchaseOnly": "بعد الشراء فقط",
    "viewBalanceOnly": "عرض الرصيد فقط", "fullEarnAndRedeem": "كسب واستبدال كامل",
    "fullControl": "تحكم كامل", "viewOnly": "عرض فقط", "createAndSchedule": "إنشاء وجدولة", "editRulesAndTiers": "تعديل القواعد والمستويات",
    "adjustUserPoints": "تعديل نقاط المستخدمين", "editDescriptionsTags": "تعديل الأوصاف والوسوم", "updateStatus": "تحديث الحالة",
    "viewAndCancelRefund": "عرض وإلغاء/استرداد", "featureTopReviews": "إبراز أفضل التقييمات", "approveAndHide": "اعتماد وإخفاء"
  },
  "admin": {
    "dashboard": "لوحة التحكم", "paymentTaxSecurity": "إعدادات الدفع والضرائب والأمان", "promotions": "محرك العروض والتخفيضات",
    "loyalty": "مستويات الولاء وقواعد النقاط", "products": "كتالوج المنتجات والمخزون", "orders": "تجهيز الطلبات وحالة الشحن",
    "reviews": "الإشراف على تقييمات العملاء", "analytics": "تحليلات المبيعات والترتيب", "personalization": "التخصيص وتتبع الجلسات",
    "supportInbox": "صندوق الدعم والمحادثات", "staff": "الموظفون والصلاحيات", "readOnly": "عرض فقط", "signOut": "تسجيل الخروج"
  }
}
src/i18n/locales/en.json (excerpt, same keys):
{
  "nav": { "home": "Home", "categories": "Categories", "sale": "Sale", "newArrivals": "New Arrivals", "bestSellers": "Best Sellers", "account": "Account", "cart": "Cart", "menu": "Menu", "language": "العربية" },
  "search": { "placeholder": "Search products and categories", "products": "Products", "categories": "Categories", "noResults": "No results", "filters": "Filters", "sort": "Sort", "clear": "Clear all" },
  "sections": {
    "featuredCategories": "Featured Categories", "saleDeals": "Sale & Discount Deals", "bestSelling": "Best-Selling Items",
    "newArrivals": "New Arrivals", "recommended": "Recommended For You", "recentlyViewed": "Recently Viewed",
    "reviews": "Customer Reviews", "loyalty": "Loyalty Rewards", "viewAll": "View all"
  },
  "badge": { "new": "New", "off": "{{percent}}% off", "verified": "Verified buyer" },
  "stock": { "in": "In stock", "low": "Low stock", "out": "Out of stock" },
  "product": { "addToCart": "Add to cart", "size": "Size", "color": "Colour", "quantity": "Quantity", "description": "Description", "selectVariant": "Select an option" },
  "cart": { "title": "Shopping Cart", "empty": "Your cart is empty", "promoCode": "Promo code", "apply": "Apply", "loyaltyPoints": "Loyalty points", "subtotal": "Subtotal", "discount": "Discount", "loyaltyCredit": "Loyalty credit", "shipping": "Shipping", "tax": "Tax", "total": "Total", "checkout": "Checkout", "remove": "Remove" },
  "checkout": { "guest": "Guest checkout", "signIn": "Sign in", "contact": "Contact details", "address": "Shipping address", "shippingOption": "Shipping option", "payment": "Payment", "review": "Review order", "placeOrder": "Place order", "secure": "Secure, encrypted payment", "card": "Card", "wallet": "Digital wallet", "cardNumber": "Card number", "expiry": "Expiry", "cvc": "CVC" },
  "order": { "placed": "Order placed", "packed": "Packed", "shipped": "Shipped", "delivered": "Delivered", "cancelled": "Cancelled", "refunded": "Refunded", "tracking": "Tracking" },
  "loyalty": { "balance": "Points balance", "tier": "Tier", "perks": "Redeemable perks", "redeem": "Redeem", "signInPrompt": "Sign in to see your loyalty points", "viewOnly": "View balance only" },
  "support": { "shipping": "Shipping info", "returns": "Return & refund policy", "faq": "FAQs", "contact": "Contact support", "liveChat": "Live chat" },
  "pwa": { "offline": "You're offline — showing saved data", "install": "Install app", "iosHint": "To install: tap Share, then “Add to Home Screen”" }
}
A.4 Layout architecture: three responsive layouts
Mobile-first Tailwind: base = Mobile (<768px), md: = Tablet (768–1023px), lg: = Desktop (≥1024px). Content max-width 1280 px (1360 px at ≥1440), centred. Touch targets ≥ 44 × 44 px on all layouts.
A.4.1 Global shell
Element
Mobile <768
Tablet 768–1023
Desktop ≥1024
Header (white, sticky, 1 px ink-200 bottom border)
Row 1: menu button (start) · Logo (centre) · Cart with count (end). Row 2: full-width predictive search
Row 1: menu button · Logo · search (flex) · language · account · cart
Row 1: Logo (start) · predictive search (centre, max 640 px) · language · account · cart (end). Row 2: top menu bar
Top menu bar & category dropdowns
Inside slide-in drawer (from start side): categories as accordions, then Sale, New Arrivals, Best Sellers, support links, language
Same drawer as mobile
Horizontal bar: one item per category, each opening a dropdown (sub-links + quick filters); then Sale · New Arrivals · Best Sellers. Active item has a slanted brand-500 underline
Bottom tab bar
Fixed: Home · Categories · Cart (count) · Account (safe-area padding)
None
None
Mini-cart
Full-height bottom sheet
Side drawer (end side), 400 px
Side drawer (end side), 420 px
Live-chat button
Floating, bottom-end, above tab bar
Floating, bottom-end
Floating, bottom-end
Footer
2 px brand-gradient stripe on top, then light ink-50 surface: Logo, then accordions (Shop · Support & Policies · Account · Follow us), then legal line
2-column link groups
4-column link groups, Logo + Instagram link in the first column

A.4.2 Page layouts
Page
Mobile <768
Tablet 768–1023
Desktop ≥1024
Home sections: category cards
2-col grid
3-col grid
4–6-col grid
Home sections: product rails
Horizontal scroll-snap, ~2.2 cards visible
3 cards visible + arrows
4–5 cards visible + arrows
Category / Search results
2-col grid; Filters & Sort buttons open a bottom sheet
3-col grid; filters in a start-side drawer
Sticky filter sidebar (start, 260 px) + 4-col grid; sort dropdown top-end
Product page
Swipeable image gallery (dots) → info → variants → sticky bottom "Add to cart" bar → description → reviews → Recommended → Recently Viewed
Gallery and info side by side (55/45)
Gallery with thumbnails + hover zoom (start, 58%) and sticky info panel (end, 42%)
Cart
Single column; order summary below; sticky checkout bar
Items + summary stacked; summary sticky at bottom
Items (start, 2/3) + sticky summary card (end, 1/3)
Checkout
One step per screen (stepper on top); collapsible order summary at top
Same, wider forms
Steps (start, 7/12) + sticky order summary with Loyalty widget (end, 5/12)
Account
Tab list as stacked menu
Tabs across the top
Side nav (start) + content
Admin
Top bar + drawer navigation; data tables become stacked cards; actions in bottom sheet
Collapsible icon rail (start) + content; tables scroll horizontally
Fixed sidebar (start, 260 px) + content; full data tables with filters

A.5 Progressive Web App
Installable, standalone display, works in any modern browser. No app-store download.
Offline: app shell, fonts, icons and all bundled mock data are cached, so the catalogue remains browsable offline. Show a non-blocking offline banner (pwa.offline) when navigator.onLine is false. Disable "Place order" while offline.
Install: capture beforeinstallprompt and show an "Install app" button in the footer and account menu (hide it when already installed). On iOS Safari show the pwa.iosHint text instead.
Do not register the service worker inside the Lovable editor preview (iframe) or in dev mode, because it caches stale builds there. Register it only in production when the app runs top-level. In the preview, unregister any existing worker.
// vite.config.ts (PWA part)
import { VitePWA } from "vite-plugin-pwa";

VitePWA({
  registerType: "autoUpdate",
  injectRegister: null, // registered manually in src/pwa.ts with a guard
  includeAssets: ["icons/apple-touch-icon-180x180.png"],
  manifest: {
    name: "IBN.S",
    short_name: "IBN.S",
    lang: "ar",
    dir: "rtl",
    start_url: "/",
    scope: "/",
    display: "standalone",
    orientation: "any",
    background_color: "#FFFFFF",
    theme_color: "#560014",
    icons: [
      { src: "/icons/pwa-192x192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/icons/pwa-512x512.png", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/icons/maskable-512x512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  },
  workbox: {
    navigateFallback: "/index.html",
    globPatterns: ["**/*.{js,css,html,png,svg,ico,woff2}"],
    runtimeCaching: [
      { urlPattern: /^https:\/\/fonts\.(googleapis|gstatic)\.com\/.*/i, handler: "CacheFirst",
        options: { cacheName: "fonts", expiration: { maxEntries: 20, maxAgeSeconds: 31536000 } } },
      { urlPattern: ({ request }) => request.destination === "image", handler: "StaleWhileRevalidate",
        options: { cacheName: "images", expiration: { maxEntries: 200, maxAgeSeconds: 2592000 } } },
    ],
  },
  devOptions: { enabled: false },
});

// src/pwa.ts — imported once from main.tsx
import { registerSW } from "virtual:pwa-register";

const inIframe = (() => { try { return window.self !== window.top; } catch { return true; } })();

if (import.meta.env.PROD && !inIframe) {
  registerSW({ immediate: true });
} else if ("serviceWorker" in navigator) {
  navigator.serviceWorker.getRegistrations().then((regs) => regs.forEach((r) => r.unregister()));
}

<!-- index.html <head> essentials -->
<html lang="ar" dir="rtl">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
<meta name="theme-color" content="#560014" />
<meta name="apple-mobile-web-app-capable" content="yes" />
<meta name="apple-mobile-web-app-title" content="IBN.S" />
<link rel="apple-touch-icon" href="/icons/apple-touch-icon-180x180.png" />
<title>IBN.S</title>

A.6 Information architecture & routes
Route
Page
Who
/
Home: the 8 Merchandising & Dynamic Storefront Sections (A.7.2), in the order listed there
Everyone
/category/:slug
Category product listing with filters & sort
Everyone
/search?q=
Search results with filters & sort
Everyone
/collections/sale · /collections/new · /collections/best-sellers
"View all" pages for Sale & Discount Deals, New Arrivals, Best-Selling Items
Everyone
/product/:slug
Product page
Everyone
/cart
Shopping cart
Everyone
/checkout
Secure checkout (guest or account)
Everyone
/order/:number
Order confirmation + status timeline
The buyer
/account/sign-in · /account/register
Mock sign-in / registration (+ demo account buttons)
Guests
/account · /account/orders · /account/orders/:number · /account/addresses · /account/reviews · /account/loyalty
Customer account area
Registered Customer, Loyalty Member
/help/shipping · /help/returns · /help/faq · /help/contact
Support & Policies pages
Everyone
/offline
Offline fallback message
Everyone
/admin/sign-in
Staff sign-in with demo role picker
Staff
/admin
Role-aware dashboard
All staff roles
/admin/settings
Payment, Tax & Security Settings (incl. shipping & tax rules)
See A.9
/admin/staff
Staff & permissions
See A.9
/admin/promotions
Promotions & Sale Deals Engine (markdowns + promo codes)
See A.9
/admin/loyalty
Loyalty Tiers & Point Rules + Loyalty & Rewards Ledger
See A.9
/admin/products · /admin/products/new · /admin/products/:id
Product Catalog & Stock Counts
See A.9
/admin/orders · /admin/orders/:number
Order Packing & Shipping Status (+ shipping labels, cancel/refund)
See A.9
/admin/reviews
Customer Reviews Moderation
See A.9
/admin/analytics
Sales & Ranking Analytics
See A.9
/admin/personalization
Personalization & Session Tracking
See A.9
/admin/support
Support inbox: live chat & support inquiries
See A.9
*
404 page (bilingual, link home)
Everyone

Storefront and admin are separate layouts. The admin never shows the storefront header or footer, and the storefront never links to the admin except a small "Staff sign-in" link in the footer legal line.
A.7 Storefront: what shoppers see
A.7.1 Core Storefront Infrastructure (source text verbatim → UI to build)
#
Source requirement (verbatim)
Build
1
Navigation & Search: "Provide a top menu bar, category dropdowns, and a predictive search bar with filters so shoppers can locate items fast."
Top menu bar and category dropdowns per A.4.1. Predictive search: after 2 characters (debounced 150 ms), open a suggestions panel with up to 5 matching products (thumbnail, name, price) and up to 3 matching categories. Matches Arabic and English names. Keyboard: ↑ ↓ to move, Enter to open, Esc to close. "See all results" goes to /search?q=. Filters on results/category pages: category, price range, size, colour, availability (in stock), on sale, rating. Sort: relevance, newest, best-selling, price ↑, price ↓, rating. Active filters appear as removable chips with a "Clear all" button.
2
Product Catalog & Pages: "Display product listings with high-resolution images, descriptions, variant selectors, stock status, and clear pricing."
Product card: image (1:1, lazy-loaded) · badges top-start (Sale %, New, rank #) · name (2-line clamp) · stars + count · price (sale price in brand-700 + struck-through original in ink-500) · stock chip when low/out · quick-add (desktop: on hover; mobile/tablet: always-visible icon button; opens a variant picker sheet when variants exist). Product page: high-resolution gallery (thumbnails, hover zoom on desktop, swipe + tap-to-fullscreen on mobile) · name · rating summary · price block · variant selectors (size buttons, colour swatches; unavailable variants disabled and struck through) · stock status for the selected variant (In stock / Low stock ≤ lowStockThreshold / Out of stock, which disables Add to cart) · quantity stepper · Add to cart · description · Customer Reviews · Recommended For You · Recently Viewed.
3
Shopping Cart: "Allow shoppers to add or update items, apply promo codes or loyalty points, and view real-time totals before checkout."
Mini-cart drawer and /cart page: line items (image, name, variant, unit price, quantity stepper, remove), stock-limited quantity. Promo code field validated against mock promo codes (success and error messages). Loyalty points box follows RBAC (A.9): Loyalty Member can apply points/perks; Registered Customer sees balance only; Guest sees loyalty.signInPrompt. Real-time totals update instantly: subtotal, promo discount, loyalty credit, shipping (estimate), tax, total.
4
Secure Checkout: "Enable guest or account checkout with shipping options, tax calculations, and encrypted payment gateways."
Entry choice: Guest checkout or Sign in. Steps: Contact → Shipping address → Shipping option → Payment → Review & place order. Signed-in customers get saved details pre-filled. Shipping options from the Shipping & Tax settings (SAMPLE options), with fees by region. Tax calculated from the configured rate and shown as its own line. Payment (simulated, UI only): choose Card (number, expiry and CVC fields with masking and format validation; never stored or logged) or Digital wallet (a single generic button). Lock icon + checkout.secure label. "Place order" shows a 1.5 s processing state, then creates a mock order and goes to /order/:number. Loyalty Rewards widget appears in the order summary (A.7.2 #8).
5
Support & Policies: "Link clearly to shipping info, return/refund policies, FAQs, and live chat or contact support."
Footer group + mobile drawer links to /help/shipping, /help/returns, /help/faq, /help/contact. Policy and FAQ pages use clearly marked placeholder text in both languages ("Placeholder: replace with IBN.S policy"), with the FAQ as an accordion. Contact page shows STORE.support details and a contact form (simulated send + success toast). Live chat: floating button opens a chat panel (bottom sheet on mobile, 380 px panel on tablet/desktop) with a simulated agent reply; messages appear in the admin Support inbox (A.8).

A.7.2 Merchandising & Dynamic Storefront Sections
Build each section as a reusable component. Show them on Home in this order. Each has its title from sections.*, a slanted gradient accent bar, and a "View all" link where a collection page exists. Columns 2 and 3 are the source text, verbatim.
#
Section
Core Action Command (verbatim)
Short UI / Spec Label (verbatim)
Build (logic on mock data)
Also appears on
1
Featured Categories
Display visual category cards with direct navigation links to guide shoppers into primary product collections and speed up browsing.
Show top product categories with images and quick-filter links.
Categories where featured = true, sorted by order. Card = image + name (gradient overlay at the bottom edge for legibility) + 2–3 quick-filter chips (e.g. "On sale", "New", which link to /category/:slug?…).
Category dropdowns
2
Sale & Discount Deals
Display active discounted products with crossed-out original prices, sale prices, and percentage-off badges to drive conversions and clear inventory.
Show active markdowns and promo deals with clear savings badges.
Products with an active markdown (now between startsAt and endsAt) from the Promotions store. Show original price struck through, sale price, and badge-sale with "% off".
/collections/sale
3
Best-Selling Items
Auto-populate and rank top-performing products by sales volume and customer ratings to build social proof and guide buyer decisions.
Display top-selling products ranked by order volume and reviews.
Sort by unitsSold desc, then ratingAvg desc, then ratingCount desc. Show badge-rank (#1, #2…) on the first 10.
/collections/best-sellers
4
New Arrivals
Auto-populate and display the latest added products in reverse chronological order to highlight fresh inventory and encourage repeat visits.
Show newest products sorted by release date with "New" badges.
Sort by createdAt desc. Products created within newArrivalWindowDays get badge-new automatically, and a product added in Admin appears here immediately.
/collections/new
5
Recommended For You
Suggest complementary or related products based on browsing behavior and cart items to increase average order value.
Display personalized product pairings based on user activity.
Score products sharing category/tags with Recently Viewed items and cart items; exclude items already in the cart and the current product; fall back to Best-Selling when there is no activity. Signed-in users use their account history.
Product page, Cart page
6
Recently Viewed
Track and display a personalized list of products the shopper previously clicked to simplify comparison and recover abandoned browsing sessions.
Show session-based product history for quick return access.
Every product-page visit is logged. Guest: stored in a first-party cookie ibns_rv (product IDs, max recentlyViewedMax). Registered/Loyalty: stored on the account (synced; guest cookie history merges into the account at sign-in). Hide the section when the history is empty. Include a "Clear history" link.
Product page
7
Customer Reviews
Showcase verified buyer ratings, photo reviews, and testimonials to build brand trust and reduce purchase hesitation.
Highlight verified customer reviews and star ratings.
Home: reviews with status = approved and featured = true (Merchandising Manager features them). Card = stars, text, photo thumbnails (open a lightbox), name, badge-verified. Product page: rating summary (average + 5→1 distribution bars) + all approved reviews, filter by star / with photos.
Product page
8
Loyalty Rewards
Display the shopper's current points balance, tier status, and redeemable perks to encourage repeat purchases and boost customer retention.
Show member points balance, reward tiers, and quick-redeem perks.
Loyalty Member: points balance, current tier + progress bar to the next tier, perk cards with Quick redeem (adds the perk to the cart/checkout). Registered Customer: points balance only (redeem controls hidden, loyalty.viewOnly note). Guest: no loyalty data; show loyalty.signInPrompt with a Sign-in button.
Cart, Checkout summary, /account/loyalty

Imagery: use royalty-free placeholder photos of generic sports products with no visible third-party brand logos, or brand-tinted SVG placeholders. Keep all image URLs in src/data/ so the owner can replace them with IBN.S's real product photos. Do not use real brand names in product names.
A.7.3 Intro screen (owner request, 2026-12-14)
When a shopper opens the home page for the first time in a visit, the page opens on a full-screen intro: the supplied logo (Logo component, never recoloured, mirrored or stretched) centred on white, with the tagline layered under it, then the intro fades out to the home page.
Tagline: "Compete without limits" (English) / "تنافس بلا حدود" (Arabic). The Arabic wording is a translation by the designer and must be confirmed by the owner. The line in the shopper's current language is large; the other language is shown smaller beneath it, so both languages are always visible. Strings live in src/i18n/locales/{ar,en}.json under home.splash.
Once per visit: shown on the first display of the home page in a browser tab session (sessionStorage key ibns.splash). Not shown again when the shopper navigates back to Home, reloads, or opens other pages in the same visit; a new visit (new tab session) shows it again. If storage is blocked it is simply shown.
Motion and timing (revised 2026-12-15, owner found the first version boring and abrupt): about 4.4 s on screen, then a 0.9 s wipe. Sequence: a soft diagonal brand-tint band glides in (0 to 1.8 s); the logo rises into focus (from 0.5 s, 1.2 s long); a skewed brand-gradient bar draws itself under it (from 1.3 s); the tagline appears one word at a time rising from a mask (from 1.7 s, 0.26 s apart; never letter by letter because that breaks Arabic joining; the last word is brand-coloured); the second-language line fades in (2.9 s). The screen then wipes away to the home page along a slanted edge, towards the end of the line (right in English, left in Arabic). With reduced motion there is no movement: everything is static and the screen fades out. It can be closed early by tap or click anywhere, the Skip button (home.splash.skip), or Esc / Enter / Space. A CSS timeline wipes it away by itself after about 5.4 s even if scripts fail. Page scroll is locked while it shows. It is a modal dialog with the tagline as its accessible name; the Skip button is reachable by keyboard.
Implementation: src/components/shop/home/Splash.tsx rendered first in src/routes/index.tsx; server-rendered so the first paint is the intro; the SPLASH_GATE inline script in src/routes/__root.tsx hides it from the first paint when this visit already saw it.
A.8 Backend modules → admin back-office (simulated, UI only)
The backend from the source is built as admin screens backed by the same client stores the storefront reads, so changes made in the admin are visible on the storefront in the same browser (e.g. scheduling a markdown fills Sale & Discount Deals; adding a product fills New Arrivals; approving a review shows it on the product page). Every automated behaviour is simulated in the front end.
A.8.1 Core Operations & Fulfillment
Source module (verbatim)
Admin UI to build
Order & Inventory Management: "Sync real-time stock counts across all listings, automatically tag newly uploaded items for the New Arrivals feed, and update order statuses from packed to delivered."
Products (/admin/products): table with image, name (AR/EN), category, tags, price, total stock, per-variant stock, status chips (In/Low/Out, New). Stock edits apply instantly to every storefront listing, and placing a mock order decrements stock. "Add product" form (bilingual name/description, category, tags, price, variants with stock, images by URL) sets createdAt = now, so the item is auto-tagged New. Orders (/admin/orders): status board/table with filters; status flow Placed → Packed → Shipped → Delivered, plus Cancelled and Refunded; each change is appended to the order timeline the customer sees.
Payment Gateway & Security: "Process cards and digital wallets securely via encrypted connections (HTTPS/SSL), handle discount code deductions, and apply redeemed loyalty credits at checkout."
Settings → Payments & Security (/admin/settings): toggles for Card and Digital wallet (controls what checkout shows), an "HTTPS/SSL: Enforced" status indicator, and SAMPLE security toggles (staff session timeout, require 2-step verification for staff), all clearly labelled as simulated. Checkout applies promo-code deductions and redeemed loyalty credits as separate lines (A.7.1 #3–4).
Shipping & Tax Engine: "Calculate regional delivery fees, apply tax rules, generate shipping labels, and send automated tracking updates to customers."
Settings → Shipping & Tax: editable table of SAMPLE regions → delivery fee; SAMPLE shipping options; tax rate % (feeds checkout). Order detail: "Generate shipping label" opens a printable label view (order no., recipient, address, items count, a tracking number, a barcode-style placeholder) and assigns a tracking number. Status changes create an automated tracking update entry (shown in the customer's order timeline + a toast "Tracking update sent to customer").

A.8.2 Merchandising, Analytics & Automation
Source module (verbatim)
Admin UI to build
Promotions & Discount Engine: "Schedule price markdowns, configure percentage-off badges, and push active deals automatically to the Sale & Discount Deals section."
/admin/promotions: Markdowns list (name AR/EN, scope = products and/or categories, % off, start/end date-time, status Scheduled/Active/Ended computed from dates) with a create/schedule form and a live preview of the product card with its badge. Active markdowns automatically drive section #2. Promo codes tab: code, type (% or fixed), value, minimum subtotal, active dates.
Sales & Ranking Analytics: "Track real-time order volume and product velocity to dynamically rank and populate the Best-Selling Items feed."
/admin/analytics: KPI tiles (orders, units sold, revenue, average order value) for a date-range selector; order-volume line chart; product velocity table (units/day) and the live Best-Selling ranking exactly as section #3 computes it. Charts use brand colours only.
Personalization & Session Tracking: "Log user click history and cart behavior to power the Recently Viewed list and drive automated cross-sell suggestions in Recommended For You."
/admin/personalization: event log (product views and add-to-cart events from the activity store: time, user or "Guest", product, event) and a "Recommendation preview" where you pick a customer and see the Recommended For You output for them.
Review Moderation & Syndication: "Collect post-purchase review requests, verify buyer status, filter spam, and publish approved ratings to the Customer Reviews section."
/admin/reviews: queue tabs Pending · Approved · Hidden · Spam-flagged. Each row shows rating, text, photos, customer, product, Verified buyer check (true only if the customer has a delivered order containing the product), and an automatic spam flag (simple rule: links, repeated characters, or a blocked-word list). Actions per RBAC: Approve, Hide, Feature (featured reviews show on Home). A "Review requests" tab lists automated post-purchase prompts sent when orders became Delivered.
Loyalty & Rewards Ledger: "Calculate earned points per order, manage VIP tier rules, track point balances, and validate perk redemptions in real time."
/admin/loyalty: Rules (points per OMR 1.000 spent, SAMPLE), Tiers (name AR/EN, minimum points, perks; SAMPLE tiers), Perks (name, points cost, value: amount off / % off / free shipping), Ledger (every earn/redeem/adjust entry with customer, points, order, staff member, note) and Customer points: search a customer, see the balance, make a manual adjustment with a required reason. Redemption validation: a perk can't be redeemed above the customer's balance or by non-members.

A.8.3 Other admin screens required by the user roles
Staff & permissions (/admin/staff): staff list (mock) with role assignment and a read-only view of the RBAC matrix (A.9.2). From the Super Admin role description: "staff permissions".
Support inbox (/admin/support): live-chat conversations and contact-form inquiries (from A.7.1 #5) with a reply box (simulated), status Open/Resolved. From the Support agent role description: "answers live chat or support inquiries".
Dashboard (/admin): role-aware summary cards linking only to modules the role can access.
A.9 Users, permissions & RBAC
A.9.1 Users (source text verbatim)
1. Customer-Facing Users (Shoppers)
Guest Visitors: "First-time or casual browsers who view Featured Categories, Best-Selling Items, and Sale Deals, rely on session-based Recently Viewed history, and check out without creating an account."
Registered Customers: "Repeat shoppers with saved addresses and order history who receive personalized Recommended For You suggestions and can submit verified Customer Reviews."
Loyalty Program Members: "High-retention buyers enrolled in your rewards system who log in to track their points balance, unlock VIP tiers, and redeem perks at checkout."
2. Internal & Administrative Users (Business Operations)
Super Admin / Store Owner: "Has full system access to configure payment gateways, shipping and tax rules, security settings, and staff permissions."
Merchandising & Marketing Manager: "Schedules active markdowns in the Promotions Engine, curates Featured Categories, sets Loyalty Rewards tier rules, and monitors sales ranking analytics."
Inventory & Fulfillment Staff: "Uploads new products (triggering New Arrivals), monitors real-time stock counts, packs orders, and updates shipping and tracking statuses."
Customer Support & Moderation Agent: "Handles refund requests, answers live chat or support inquiries, manually adjusts customer loyalty points when needed, and moderates incoming Customer Reviews."
A.9.2 RBAC matrix (source verbatim; enforce exactly)
Customer-Facing Roles
Feature / System Area
Guest Visitor
Registered Customer
Loyalty Member
Browse Catalog & Dynamic Feeds
Full Access
Full Access
Full Access
Session-Based Recently Viewed
Active (Cookies)
Synced to Account
Synced to Account
Checkout & Promo Codes
Guest Checkout
Saved Details
Saved Details
Write Verified Reviews
No Access
Post-Purchase Only
Post-Purchase Only
Earn & Redeem Loyalty Points
No Access
View Balance Only
Full Earn & Redeem

Internal & Administrative Roles
Backend Module
Super Admin
Merchandising Manager
Inventory & Fulfillment
Support & Moderation
Payment, Tax & Security Settings
Full Control
No Access
No Access
No Access
Promotions & Sale Deals Engine
Full Control
Create & Schedule
View Only
View Only
Loyalty Tiers & Point Rules
Full Control
Edit Rules & Tiers
No Access
Adjust User Points
Product Catalog & Stock Counts
Full Control
Edit Descriptions/Tags
Full Control
View Only
Order Packing & Shipping Status
Full Control
View Only
Update Status
View & Cancel/Refund
Customer Reviews Moderation
Full Control
Feature Top Reviews
No Access
Approve & Hide

Screens that are not rows in the matrix. Access is taken from the role descriptions in A.9.1; any role not named there gets no access. The owner may change this.
Screen
Super Admin
Merchandising Manager
Inventory & Fulfillment
Support & Moderation
Sales & Ranking Analytics
Full ("full system access")
View ("monitors sales ranking analytics")
No Access
No Access
Featured Categories curation (in Products → Categories tab)
Full
Edit ("curates Featured Categories")
No Access
No Access
Personalization & Session Tracking
Full ("full system access")
No Access
No Access
No Access
Staff & permissions
Full ("staff permissions")
No Access
No Access
No Access
Support inbox (live chat & inquiries)
Full ("full system access")
No Access
No Access
Full ("answers live chat or support inquiries")

A.9.3 RBAC as code (single source for guards, menus and buttons)
// src/auth/rbac.ts
export type CustomerRole = "guest" | "registered" | "loyalty";
export type StaffRole = "superAdmin" | "merchandising" | "fulfillment" | "support";

export const CUSTOMER_RBAC = {
  browseCatalogAndFeeds: { guest: "full",          registered: "full",             loyalty: "full" },
  recentlyViewed:        { guest: "cookies",       registered: "syncedToAccount",  loyalty: "syncedToAccount" },
  checkoutAndPromo:      { guest: "guestCheckout", registered: "savedDetails",     loyalty: "savedDetails" },
  writeVerifiedReviews:  { guest: "none",          registered: "postPurchaseOnly", loyalty: "postPurchaseOnly" },
  loyaltyPoints:         { guest: "none",          registered: "viewBalanceOnly",  loyalty: "fullEarnAndRedeem" },
} as const satisfies Record<string, Record<CustomerRole, string>>;

export const STAFF_RBAC = {
  paymentTaxSecurity:  { superAdmin: "fullControl", merchandising: "none",                 fulfillment: "none",        support: "none" },
  promotions:          { superAdmin: "fullControl", merchandising: "createAndSchedule",    fulfillment: "viewOnly",    support: "viewOnly" },
  loyaltyRules:        { superAdmin: "fullControl", merchandising: "editRulesAndTiers",    fulfillment: "none",        support: "adjustUserPoints" },
  productsStock:       { superAdmin: "fullControl", merchandising: "editDescriptionsTags", fulfillment: "fullControl", support: "viewOnly" },
  ordersShipping:      { superAdmin: "fullControl", merchandising: "viewOnly",             fulfillment: "updateStatus",support: "viewAndCancelRefund" },
  reviewsModeration:   { superAdmin: "fullControl", merchandising: "featureTopReviews",    fulfillment: "none",        support: "approveAndHide" },
  // Not matrix rows — from role descriptions (A.9.2, last table)
  analytics:           { superAdmin: "fullControl", merchandising: "viewOnly",             fulfillment: "none",        support: "none" },
  featuredCategories:  { superAdmin: "fullControl", merchandising: "edit",                 fulfillment: "none",        support: "none" },
  personalization:     { superAdmin: "fullControl", merchandising: "none",                 fulfillment: "none",        support: "none" },
  staff:               { superAdmin: "fullControl", merchandising: "none",                 fulfillment: "none",        support: "none" },
  supportInbox:        { superAdmin: "fullControl", merchandising: "none",                 fulfillment: "none",        support: "fullControl" },
} as const satisfies Record<string, Record<StaffRole, string>>;

type Module = keyof typeof STAFF_RBAC;

/** Which access levels allow which action. Anything not listed is denied. */
const ACTIONS: Record<Module, Record<string, readonly string[]>> = {
  paymentTaxSecurity: { view: ["fullControl"], edit: ["fullControl"] },
  promotions:         { view: ["fullControl", "createAndSchedule", "viewOnly"], create: ["fullControl", "createAndSchedule"], schedule: ["fullControl", "createAndSchedule"], delete: ["fullControl"] },
  loyaltyRules:       { viewRules: ["fullControl", "editRulesAndTiers"], editRules: ["fullControl", "editRulesAndTiers"], viewCustomerPoints: ["fullControl", "adjustUserPoints"], adjustPoints: ["fullControl", "adjustUserPoints"], viewLedger: ["fullControl", "editRulesAndTiers", "adjustUserPoints"] },
  productsStock:      { view: ["fullControl", "editDescriptionsTags", "viewOnly"], editDescriptionsTags: ["fullControl", "editDescriptionsTags"], editStockPrice: ["fullControl"], create: ["fullControl"], delete: ["fullControl"] },
  ordersShipping:     { view: ["fullControl", "viewOnly", "updateStatus", "viewAndCancelRefund"], updateStatus: ["fullControl", "updateStatus"], generateLabel: ["fullControl", "updateStatus"], cancel: ["fullControl", "viewAndCancelRefund"], refund: ["fullControl", "viewAndCancelRefund"] },
  reviewsModeration:  { view: ["fullControl", "featureTopReviews", "approveAndHide"], feature: ["fullControl", "featureTopReviews"], approve: ["fullControl", "approveAndHide"], hide: ["fullControl", "approveAndHide"] },
  analytics:          { view: ["fullControl", "viewOnly"] },
  featuredCategories: { view: ["fullControl", "edit"], edit: ["fullControl", "edit"] },
  personalization:    { view: ["fullControl"] },
  staff:              { view: ["fullControl"], edit: ["fullControl"] },
  supportInbox:       { view: ["fullControl"], reply: ["fullControl"] },
};

export function can(role: StaffRole, module: Module, action: string): boolean {
  const level = STAFF_RBAC[module][role];
  return level !== "none" && (ACTIONS[module][action]?.includes(level) ?? false);
}
export function canSee(role: StaffRole, module: Module): boolean {
  return STAFF_RBAC[module][role] !== "none";
}
Enforcement rules
Admin sidebar, dashboard cards and routes show only modules where canSee is true. A direct URL to a "No Access" module shows a bilingual 403 screen with a link back to the dashboard.
Inside a module, buttons/fields for disallowed actions are hidden. "View Only" screens show a admin.readOnly badge in the page header, with all inputs read-only.
Merchandising Manager on Products: may edit only descriptions (AR/EN) and tags; price, stock, variants, create and delete are hidden.
Support agent on Loyalty: sees only Customer points (+ ledger) with Adjust; rule/tier/perk editors are hidden.
Customer side: guests never see points; "Write a review" appears only for a signed-in customer on a product from one of their delivered orders, and the review is saved as pending with verifiedBuyer: true; Registered Customers see their points balance but every earn/redeem control is hidden.
A.9.4 Demo sign-in (no real authentication)
Storefront /account/sign-in: email + password form (any input "works", simulated) plus two buttons, "Demo: Registered Customer" and "Demo: Loyalty Member", which sign in as the matching mock customer. Everyone starts as Guest. Register form creates a Registered Customer in the local store.
Admin /admin/sign-in: four buttons, one per staff role, labelled with the translated role names. The admin top bar shows the current role and has a "Switch role" control and Sign out.
Session is stored in localStorage. Label both screens "Demo mode: no real accounts".
A.10 Shopper user journey (acceptance test; source steps verbatim)
The finished app must let a tester complete this whole journey in the UI, in Arabic and English, on all three layouts:
Step
Source (verbatim)
What must happen in the UI
1
Discovery & Landing: "A shopper lands on the storefront and scans Featured Categories or Best-Selling Items to find trusted, popular products."
Home loads in Arabic RTL; Featured Categories and Best-Selling Items are visible and link correctly.
2
Comparison & Retargeting: "As they click into items, the backend logs their activity to populate Recently Viewed and surface Recommended For You pairings."
Opening products logs view events (visible in admin Personalization); Recently Viewed and Recommended For You update immediately.
3
Deal Conversion: "They spot a markdown badge in Sale & Discount Deals, verify quality via Customer Reviews, and add items to the cart."
A product with a % off badge in Sale & Discount Deals → product page with reviews → Add to cart updates the cart count and mini-cart.
4
Account & Loyalty Check: "At checkout, they sign in as a Loyalty Member to view their current points balance and tier status in the Loyalty Rewards widget."
From checkout, "Sign in" → "Demo: Loyalty Member" → return to checkout with saved details and the Loyalty Rewards widget showing balance and tier.
5
Redemption & Payment: "They apply an available loyalty perk alongside a promo code, and the Payment Gateway deducts the combined savings over an encrypted connection."
Apply a perk and a promo code together; both appear as separate deduction lines; the total updates; simulated secure payment succeeds → order confirmation.
6
Fulfillment & Retention Loop: "Inventory & Fulfillment updates the tracking status, the Loyalty Ledger credits new points from the purchase, and an automated prompt invites a verified review."
In admin as Inventory & Fulfillment: Packed → Shipped (label + tracking number) → Delivered. The customer's order timeline updates; the Loyalty Ledger shows earned points and the balance increases; the customer sees a "Review your purchase" prompt (account + order page), and the submitted review enters the moderation queue as a verified buyer review.

A.11 Mock data & client state (no database)
A.11.1 Types
// src/types.ts
export type L10n = { ar: string; en: string };

export interface Category {
  id: string; slug: string; name: L10n; image: string;
  featured: boolean; order: number;
  quickFilters: { label: L10n; query: string }[];
  subcategories?: { slug: string; name: L10n }[];
}

export interface Variant {
  id: string; sku: string;
  size?: string;
  color?: { name: L10n; hex: string };
  stock: number;
}

export interface Product {
  id: string; slug: string; name: L10n; description: L10n;
  categoryId: string; tags: string[];
  images: string[];              // high-resolution URLs, first = primary
  price: number;                 // base price before markdowns
  variants: Variant[];
  createdAt: string;             // ISO — drives New Arrivals + "New" badge
  unitsSold: number;             // drives Best-Selling + analytics
  ratingAvg: number; ratingCount: number;
}

export interface Markdown {
  id: string; name: L10n; percentOff: number;
  productIds: string[]; categoryIds: string[];
  startsAt: string; endsAt: string;   // status computed: scheduled | active | ended
  createdBy: string;
}

export interface PromoCode {
  code: string; type: "percent" | "fixed"; value: number;
  minSubtotal?: number; startsAt: string; endsAt: string; active: boolean;
}

export type ReviewStatus = "pending" | "approved" | "hidden" | "spam";
export interface Review {
  id: string; productId: string; customerId: string; customerName: string;
  rating: 1 | 2 | 3 | 4 | 5; body: string; lang: "ar" | "en";
  photos: string[]; verifiedBuyer: boolean;
  status: ReviewStatus; featured: boolean; spamFlag: boolean; createdAt: string;
}

export type OrderStatus = "placed" | "packed" | "shipped" | "delivered" | "cancelled" | "refunded";
export interface OrderLine { productId: string; variantId: string; qty: number; unitPrice: number }
export interface Order {
  id: string; number: string;
  customerId: string | null; guestEmail?: string;
  lines: OrderLine[];
  subtotal: number; promoCode?: string; promoDiscount: number;
  perkId?: string; loyaltyCredit: number;
  shippingOptionId: string; regionId: string; shippingFee: number;
  taxRatePercent: number; tax: number; total: number;
  paymentMethod: "card" | "wallet";
  address: { name: string; phone: string; line1: string; city: string; regionId: string };
  status: OrderStatus; trackingNumber?: string;
  timeline: { status: OrderStatus | "trackingUpdate"; at: string; note?: string; by?: string }[];
  reviewPromptSent: boolean; pointsCredited: boolean;
  createdAt: string;
}

export interface LoyaltyTier { id: string; name: L10n; minPoints: number; perkIds: string[] }
export interface Perk { id: string; name: L10n; costPoints: number; value: { kind: "amount" | "percent" | "freeShipping"; amount?: number } }
export interface LedgerEntry { id: string; customerId: string; at: string; kind: "earn" | "redeem" | "adjust"; points: number; orderId?: string; note?: string; staffId?: string }

export interface Customer {
  id: string; name: string; email: string;
  role: "registered" | "loyalty";
  addresses: Order["address"][];
  points: number;          // shown to registered (view only) and loyalty
  tierId?: string;         // loyalty members only
  recentlyViewed: string[];
}

export interface StaffUser { id: string; name: string; email: string; role: import("@/auth/rbac").StaffRole }
export interface ActivityEvent { id: string; at: string; customerId: string | null; productId: string; kind: "view" | "addToCart" }
export interface ChatThread { id: string; customerName: string; channel: "liveChat" | "contactForm"; status: "open" | "resolved"; messages: { from: "customer" | "agent"; text: string; at: string }[] }
export interface ShippingRegion { id: string; name: L10n; fee: number }
export interface ShippingOption { id: string; name: L10n; extraFee: number; etaDays: string }
A.11.2 Seed data: SAMPLE, except the real catalogue (put this comment at the top of every SAMPLE file in src/data/)
// SAMPLE DATA — not IBN.S's real catalogue, prices, policies or customers. Replace with real data.
Owner change (2026-12-14): categories.ts and products.ts are now the REAL catalogue (8 categories, 79 products from ibns-catalogue/data/products.json), not sample data. They say so in their own header. The rows below describe the original sample set; where they differ for categories.ts, products.ts, orders.ts, reviews.ts and promotions.ts (markdowns), A.11.2a wins.
File
Contents
categories.ts
6 generic sports categories, bilingual, placeholder images, 4 marked featured
products.ts
24 generic sports products (no real brand names), bilingual name + description, 3–4 images each, sizes and/or colours, mixed stock (some low, 2 out of stock), varied createdAt (6 within the New window), varied unitsSold and ratings
promotions.ts
3 markdowns (1 active, 1 scheduled, 1 ended) + 3 promo codes (1 percent, 1 fixed, 1 expired)
reviews.ts
30 reviews in Arabic and English (mix of pending/approved/hidden, 2 spam-flagged, some with photos, 6 featured)
customers.ts
1 Registered Customer + 1 Loyalty Member (with points, tier, ledger history, saved addresses, past orders including 1 delivered)
orders.ts
10 orders across every status
loyalty.ts
3 SAMPLE tiers (placeholder names, editable), 4 SAMPLE perks, earn rule from STORE.sample
staff.ts
4 staff users, one per role
shipping.ts
3 SAMPLE regions with fees, 2 SAMPLE shipping options
support.ts
3 sample chat threads

A.11.2a Real catalogue (owner request, 2026-12-14)
Categories: footballs, pumps-gauges, supports-protectors, fitness-training, weights-strength, team-sports, massage-recovery, apparel-footwear-bags (ids "cat-<slug>", all featured). Sub-categories come from the products' sub value and filter with the ?sub= search parameter (never with ?q=); a category whose products share one sub shows no chips.
Products: id, slug, bilingual name (product name — variant, as in the catalogue alt text), price in OMR, ONE image url (the -mobile.jpg file; the -tablet and -desktop files are added through srcSet by src/lib/img.ts), sub, optional code, pieces (only when more than 1) and specs (weight, height, length, depth, dimensions, size, sizes, capacity). The card shows one spec; the product page shows a Specifications table. Units are stored in English ("2.5 kg") and shown in Arabic (كجم, سم, لاعب) by src/lib/specs.ts.
Sizes: only an explicit list in the catalogue (S · M · L) becomes size variants. Range sizes (M–6XL, 40–45) stay text and are never expanded into invented sizes. No colours, descriptions, ratings or sales figures are invented: description is empty (the section is hidden), ratingCount 0 (no stars shown), unitsSold 0 (no Best-Selling badge).
PLACEHOLDERS the owner replaces in Admin → Products: stock (10 per product or per size, not a real count) and createdAt (2026-01-01, so nothing is badged New).
Removed sample data: orders, reviews, discount campaigns (markdowns) and the sample customers' recently-viewed lists. Sample customers, staff, tiers, perks, promo codes, shipping and support threads remain SAMPLE.
Persisted stores that hold product ids (catalog, cart, wishlist, orders, reviews, promotions, activity, loyalty) were given a new persist version so browsers that saved the old sample catalogue start fresh.

A.11.3 Stores (Zustand + persist → localStorage)
useLocale (lang) · useSession (customer role/id, staff role/id) · useCatalog (categories, products, stock) · usePromotions (markdowns, promo codes) · useCart (lines, promo code, perk, points) · useOrders · useReviews · useLoyalty (tiers, perks, ledger, balances) · useActivity (events; guest Recently Viewed is read from/written to the ibns_rv cookie) · useSettings (payment toggles, regions, shipping options, tax rate, security toggles) · useSupport (threads).
Seed every store from src/data/ on first load. Add "Reset demo data" in the admin top-bar menu (Super Admin only) to restore the seed.
Selectors compute every derived value (sale price, % off, New badge, Best-Selling rank, stock status, totals) so the storefront and admin always agree.
Money precision: OMR with 3 decimals. Run every money value (line totals, discounts, shipping, tax, total) through roundOMR() and display it with <Price> / formatPrice() as OMR 0.000.
Checkout maths (in this order): subtotal (after active markdowns) → − promo discount → − loyalty perk/points credit → + shipping fee (region + option; free-shipping perk sets it to 0) → + tax (rate × taxable amount) → total. Never below 0. Points are earned on the final total × pointsPerCurrencyUnit, rounded down, and are credited when the order becomes Delivered (journey step 6).
A.12 Accessibility, quality & performance
WCAG 2.2 AA: every text/background pair in A.2.2 is ≥ 4.5 : 1 as listed; never use ink-400 or brand-300–50 for text.
Visible focus ring (brand-500, 2 px, offset 2 px) on every interactive element; full keyboard support for menus, dropdowns, search suggestions, carousels, dialogs (focus trap + Esc) and tabs.
Semantic landmarks (header, nav, main, footer), one h1 per page, aria-labels translated, aria-live="polite" for cart and total updates and toasts.
Images: meaningful alt in the current language; decorative images alt="". Fixed aspect-ratio boxes to prevent layout shift; skeleton loaders in ink-100.
Forms: visible labels, inline bilingual errors, correct inputmode/autocomplete (card fields cc-number, cc-exp, cc-csc; card fields dir="ltr").
Performance: route-level code splitting, lazy-loaded images, fonts with display=swap, no layout shift on language switch.
Empty, loading and error states designed for every list (cart, search, orders, reviews, admin tables).
A.13 Build order & definition of done
Build in this order. After each phase, check it against this file before continuing:
Save /design.md → tokens, fonts, logo, i18n/RTL, STORE config, responsive shell (header, top menu bar, drawers, bottom tab bar, footer), PWA setup.
Mock data + stores + selectors.
Storefront: Home (8 sections), category/search with predictive search & filters, collections, product page.
Cart, checkout (guest + account, shipping, tax, simulated encrypted payment), order confirmation + timeline.
Customer accounts (demo sign-in, orders, addresses, reviews post-purchase, loyalty).
Admin: sign-in with roles, RBAC guards, every module in A.8 with the exact permissions of A.9.
Support pages + live chat → Support inbox.
Responsive and RTL QA on Mobile / Tablet / Desktop, PWA install + offline check, then run the A.10 journey in Arabic and English.
Done when:
Opens in Arabic RTL by default; the English switch mirrors the entire UI (storefront + admin) and persists.
The supplied logo appears unaltered (never mirrored) in the header, footer and admin, and the PWA icons come from the supplied icon files.
Only the brand colours from A.2.2 are used, with the logo-measured gradient direction and the 14° slant motif applied as specified.
Every price everywhere (storefront, cart, checkout, emails/timeline, admin) shows as OMR 0.000 (3 decimals, Western digits, "OMR" first) in both Arabic and English.
All 5 Core Storefront Infrastructure items and all 8 Merchandising sections work on mock data.
All backend modules in A.8 exist as admin screens, and admin changes are reflected on the storefront.
Both RBAC matrices are enforced exactly (A.9), including hidden actions and 403 for "No Access".
All 6 journey steps (A.10) pass on Mobile, Tablet and Desktop.
Installable PWA; app shell works offline; no service worker registered inside the editor preview.
No database, no backend, no external API, no real payment or auth anywhere in the code.
