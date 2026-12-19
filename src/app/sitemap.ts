import type { MetadataRoute } from "next";
import { locales, localizedPath } from "@/i18n/config";

const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://technavira.com").replace(/\/$/, "");
const paths = [
  "",
  "/services",
  "/products",
  "/about",
  "/contact",
  // Privacy Policy and Terms & Conditions pages temporarily hidden — uncomment when finalised.
  // "/privacy",
  // "/terms",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return locales.flatMap((locale) =>
    paths.map((path) => ({
      url: `${siteUrl}${localizedPath(locale, path)}`,
      lastModified,
      changeFrequency: (path === "" ? "weekly" : "monthly") as "weekly" | "monthly",
      priority: path === "" ? 1 : 0.7,
      alternates: {
        languages: {
          en: `${siteUrl}${localizedPath("en", path)}`,
          hi: `${siteUrl}${localizedPath("hi", path)}`,
        },
      },
    }))
  );
}
