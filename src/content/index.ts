import { en, type SiteContent } from "./en";

export type Locale = "en";

export const LOCALES: Record<Locale, { content: SiteContent; dir: "ltr" | "rtl"; htmlLang: string; ogLocale: string }> = {
  en: { content: en, dir: "ltr", htmlLang: "en", ogLocale: "en_US" },
  // ar: { content: ar, dir: "rtl", htmlLang: "ar", ogLocale: "ar_SA" },
};

export const DEFAULT_LOCALE: Locale = "en";

/** Today the site is English-only; this is the single switch point for adding /ar later. */
export function getLocale(locale: Locale = DEFAULT_LOCALE) {
  return LOCALES[locale];
}
