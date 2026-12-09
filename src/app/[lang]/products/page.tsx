import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { ProductCatalog } from "@/components/ProductCatalog";
import { DemoCard, VisualPanel } from "@/components/Visuals";
import { getDictionary } from "@/i18n/get-dictionary";
import { createMetadata } from "@/i18n/metadata";
import { isLocale } from "@/i18n/config";
import { buttonPrimary, buttonSecondary, container, cx, eyebrow, section } from "@/lib/ui";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  return createMetadata(lang, "/products", "products");
}

export default async function ProductsPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLocale(lang)) return null;
  const dict = getDictionary(lang);
  const page = dict.productsPage;
  const href = (path: string) => `/${lang}${path}`;

  return (
    <>
      <section className={cx(section, "border-b border-border")}>
        <div className={container}>
          <p className={eyebrow}>{dict.nav.products}</p>
          <h1 className="mt-5 font-display text-hero text-text">{page.heroTitle}</h1>
          <p className="mt-6 max-w-3xl text-lead text-text-muted">{page.heroDesc}</p>
        </div>
      </section>

      {/* Featured concept with a simple interface diagram. */}
      <section className={cx(section, "border-b border-border bg-surface")}>
        <div className={cx(container, "grid gap-10 lg:grid-cols-12 lg:items-center")}>
          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-center gap-3">
              <span className="rounded-full border border-accent/40 px-2.5 py-1 text-label text-accent">{page.featured.status}</span>
              <span className="text-label text-text-muted">{page.featured.eyebrow}</span>
            </div>
            <h2 className="mt-5 font-display text-section text-text">{page.featured.title}</h2>
            <p className="mt-4 max-w-2xl text-lead text-text-muted">{page.featured.desc}</p>
            <ul className="mt-6 flex flex-col gap-2">
              {page.featured.points.map((point) => (
                <li key={point} className="text-small text-text-subtle">— {point}</li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href={href("/products/navira-ledger-pro")} className={buttonPrimary}>
                {page.featured.cta}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link href={href("/contact")} className={buttonSecondary}>
                {page.featured.secondary}
              </Link>
            </div>
          </div>
          <div className="lg:col-span-5">
            <VisualPanel kind="billing" wide />
          </div>
        </div>
      </section>

      {/* A clearly labelled walkthrough slot for the concept above. */}
      <section className={cx(section, "border-b border-border bg-surface-light/40")}>
        <div className={container}>
          <p className={eyebrow}>{dict.demos.eyebrow}</p>
          <h2 className="mt-4 font-display text-section text-text">{dict.demos.title}</h2>
          <div className="mt-7 max-w-xl">
            <DemoCard item={dict.demos.items[0]} badge={dict.common.demoComingSoon} />
          </div>
        </div>
      </section>

      <section className={section}>
        <div className={container}>
          <ProductCatalog locale={lang} dict={page} common={dict.common} />
          <p className="mt-8 text-small text-text-muted">{page.demoNote}</p>
        </div>
      </section>

      <section className="border-t border-border bg-surface py-12">
        <div className={cx(container, "flex flex-col gap-6 md:flex-row md:items-center md:justify-between")}>
          <div>
            <h2 className="font-display text-section text-text">{page.cta.title}</h2>
            <p className="mt-3 max-w-xl text-lead text-text-muted">{page.cta.desc}</p>
          </div>
          <Link href={href("/contact")} className={buttonPrimary}>
            {page.cta.button}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </>
  );
}
