import Link from "next/link";
import type { Metadata } from "next";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { ProductTabs } from "@/components/ProductTabs";
import { DemoCard, VisualPanel } from "@/components/Visuals";
import { getDictionary } from "@/i18n/get-dictionary";
import { createMetadata } from "@/i18n/metadata";
import { isLocale } from "@/i18n/config";
import { buttonPrimary, buttonSecondary, card, container, cx, eyebrow, section } from "@/lib/ui";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  return createMetadata(lang, "/products/navira-ledger-pro", "productDetail");
}

export default async function ProductDetailPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLocale(lang)) return null;
  const dict = getDictionary(lang);
  const page = dict.productDetail;
  const href = (path: string) => `/${lang}${path}`;

  return (
    <>
      <section className={cx(section, "border-b border-border")}>
        <div className={container}>
          <Link href={href("/products")} className="inline-flex items-center gap-2 text-small text-text-muted hover:text-accent">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            {page.back}
          </Link>

          <div className="mt-7 max-w-3xl">
            <div className="flex flex-wrap items-center gap-3">
              <span className="rounded-full border border-accent/40 px-2.5 py-1 text-label text-accent">{page.status}</span>
              <span className="text-label text-text-muted">{page.eyebrow}</span>
            </div>
            <h1 className="mt-5 font-display text-hero text-text">{page.title}</h1>
            <p className="mt-6 text-lead text-text-muted">{page.desc}</p>
            <p className="mt-4 text-small text-text-subtle">{page.note}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href={href("/contact")} className={buttonPrimary}>
                {page.cta.button}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link href={href("/products")} className={buttonSecondary}>
                {page.cta.secondary}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Concept preview and a walkthrough slot. */}
      <section className={cx(section, "border-b border-border bg-surface")}>
        <div className={cx(container, "grid gap-8 lg:grid-cols-12 lg:items-start")}>
          <div className="lg:col-span-7">
            <VisualPanel kind="billing" wide />
          </div>
          <div className="lg:col-span-5">
            <DemoCard item={dict.demos.items[0]} badge={dict.common.demoComingSoon} />
          </div>
        </div>
      </section>

      <section className={cx(section, "border-b border-border")}>
        <div className={container}>
          <h2 className="font-display text-section text-text">{page.capabilities.title}</h2>
          <p className="mt-4 max-w-2xl text-lead text-text-muted">{page.capabilities.subtitle}</p>
          <div className="mt-10">
            <ProductTabs dict={page.capabilities} />
          </div>
        </div>
      </section>

      <section className={cx(section, "border-t border-border bg-surface-light/40")}>
        <div className={container}>
          <h2 className="font-display text-section text-text">{page.outcomes.title}</h2>
          <p className="mt-4 max-w-2xl text-lead text-text-muted">{page.outcomes.subtitle}</p>
          <div className="mt-7 grid gap-5 sm:grid-cols-3">
            {page.outcomes.items.map((item) => (
              <div key={item.title} className={card}>
                <h3 className="font-display text-card text-text">{item.title}</h3>
                <p className="mt-2 text-small text-text-muted">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-border bg-surface py-12">
        <div className={cx(container, "flex flex-col gap-6 md:flex-row md:items-center md:justify-between")}>
          <div>
            <p className={eyebrow}>{page.eyebrow}</p>
            <h2 className="mt-3 font-display text-section text-text">{page.cta.title}</h2>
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
