import i18n from "@/i18n";

/** Per-route head(): title + description from the locale files. */
export function seo(titleKey: string, descKey = "meta.description", vars?: Record<string, string>) {
  const title = `${i18n.t(titleKey, vars ?? {})} | IBN.S`;
  const description = i18n.t(descKey, vars ?? {});
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  };
}
