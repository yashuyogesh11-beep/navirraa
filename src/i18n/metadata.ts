import type { Metadata } from "next";
import { isLocale, locales, type Locale } from "./config";
import type { Dictionary } from "./dictionaries/en";
import { getDictionary } from "./get-dictionary";

const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://technavira.com").replace(/\/$/, "");

export const ogLocales: Record<Locale, string> = {
  en: "en_US",
  hi: "hi_IN",
};

export function localizedPath(locale: Locale, path: string): string {
  const clean = path === "/" ? "" : path.startsWith("/") ? path : `/${path}`;
  return `/${locale}${clean}`;
}

export function absoluteUrl(locale: Locale, path: string): string {
  return `${siteUrl}${localizedPath(locale, path)}`;
}

export function createMetadata(
  locale: string,
  path: string,
  key: keyof Dictionary["metadata"]
): Metadata {
  if (!isLocale(locale)) return {};
  const dict = getDictionary(locale);
  const entry = dict.metadata[key];
  const href = localizedPath(locale, path);

  return {
    metadataBase: new URL(siteUrl),
    title: { absolute: entry.title },
    description: entry.description,
    applicationName: dict.meta.siteName,
    alternates: {
      canonical: href,
      languages: {
        en: localizedPath("en", path),
        hi: localizedPath("hi", path),
        "x-default": localizedPath("en", path),
      },
    },
    openGraph: {
      type: "website",
      siteName: dict.meta.siteName,
      locale: ogLocales[locale],
      url: href,
      title: entry.title,
      description: entry.description,
      alternateLocale: locales.filter((l) => l !== locale).map((l) => ogLocales[l]),
    },
    twitter: {
      card: "summary_large_image",
      title: entry.title,
      description: entry.description,
    },
    robots: { index: true, follow: true },
  };
}
