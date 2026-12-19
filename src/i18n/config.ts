export const locales = ["en", "hi"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";
export const localeCookie = "tn-locale";

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

export const localeNames: Record<Locale, string> = {
  en: "English",
  hi: "हिन्दी",
};

export function isHindi(locale: Locale): boolean {
  return locale === "hi";
}

/** Builds a clean route path: default English omits `/en`, Hindi keeps `/hi`. */
export function localizedPath(locale: Locale | string, path = ""): string {
  const clean = path === "/" ? "" : path === "" || path.startsWith("/") ? path : `/${path}`;
  if (locale === defaultLocale) return clean || "/";
  return `/${locale}${clean}`;
}
