import type { Metadata } from "next";
import { Inter, Inter_Tight, Noto_Sans_Devanagari } from "next/font/google";
import { notFound } from "next/navigation";
import "../globals.css";
import { Footer } from "@/components/Footer";
import { LanguageChooser } from "@/components/LanguageChooser";
import { Navbar } from "@/components/Navbar";
import { MotionProvider } from "@/components/MotionPrimitives";
import { getDictionary } from "@/i18n/get-dictionary";
import { isLocale, locales } from "@/i18n/config";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const interTight = Inter_Tight({ subsets: ["latin"], variable: "--font-inter-tight", display: "swap" });
const devanagari = Noto_Sans_Devanagari({
  subsets: ["devanagari"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-devanagari",
  display: "swap",
});

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const dict = getDictionary(lang);
  return {
    metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://technavira.com"),
    applicationName: dict.meta.siteName,
    title: { default: dict.metadata.home.title, template: `%s | ${dict.meta.siteName}` },
    description: dict.metadata.home.description,
  };
}

export default async function LocalizedLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}>) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const dict = getDictionary(lang);

  return (
    <html
      lang={lang}
      data-scroll-behavior="smooth"
      className={`${inter.variable} ${interTight.variable} ${devanagari.variable} scroll-smooth`}
    >
      <body className="min-h-screen bg-bg text-text font-body antialiased">
        <MotionProvider>
          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-accent-fill focus:px-4 focus:py-2 focus:text-small focus:font-semibold focus:text-on-accent"
          >
            {dict.nav.skip}
          </a>
          <Navbar
            locale={lang}
            nav={dict.nav}
            serviceItems={dict.servicesPage.categories.map((category, index) => ({
              id: ["software", "web", "ai", "iot"][index] ?? "",
              title: category.title,
            }))}
            productTitle={dict.productsPage.featured.title}
          />
          <main id="main" className="min-h-[60vh]">
            {children}
          </main>
          <Footer locale={lang} dict={dict} />
          <LanguageChooser
            locale={lang}
            label={dict.nav.language}
            title={dict.languagePrompt.title}
            subtitle={dict.languagePrompt.subtitle}
          />
        </MotionProvider>
      </body>
    </html>
  );
}
