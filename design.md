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
Motion: 150–250 ms ease-out. Respect prefers-reduced-motion (disable transforms and carousels' auto-scroll).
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
