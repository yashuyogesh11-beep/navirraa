import type { MetadataRoute } from "next";
import { locales } from "@/i18n/config";

const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://technavira.com").replace(/\/$/, "");
const paths = ["", "/services", "/projects", "/products", "/products/navira-ledger-pro", "/about", "/contact", "/privacy", "/terms"];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return locales.flatMap((locale) =>
    paths.map((path) => ({
      url: `${siteUrl}/${locale}${path}`,
      lastModified,
      changeFrequency: (path === "" ? "weekly" : "monthly") as "weekly" | "monthly",
      priority: path === "" ? 1 : 0.7,
      alternates: {
        languages: {
          en: `${siteUrl}/en${path}`,
          hi: `${siteUrl}/hi${path}`,
        },
      },
    }))
  );
}
