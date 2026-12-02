// The ONLY place for business settings. Owner replaces [PLACEHOLDERS].
export const STORE = {
  name: "IBN.S",
  instagramUrl: "https://www.instagram.com/ibn.s_sports",
  currency: {
    code: "OMR",
    symbol: { ar: "OMR", en: "OMR" },
    decimals: 3,
  },
  numerals: "latn" as "latn" | "arab",
  support: { email: "[SUPPORT_EMAIL]", phone: "[SUPPORT_PHONE]" },
  // SAMPLE operational values — editable by Super Admin in Settings (A.8); owner to confirm
  sample: {
    taxRatePercent: 0,
    newArrivalWindowDays: 30,
    lowStockThreshold: 5,
    recentlyViewedMax: 12,
    pointsPerCurrencyUnit: 1,
  },
} as const;
