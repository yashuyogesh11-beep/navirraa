import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { BillingDashboard } from "@/components/BillingDashboard";
import { ProductCatalog } from "@/components/ProductCatalog";
import { DemoCard } from "@/components/Visuals";
import { PageHero, SectionHeading } from "@/components/PageHero";
import { Reveal } from "@/components/MotionPrimitives";
import { getDictionary } from "@/i18n/get-dictionary";
import { createMetadata } from "@/i18n/metadata";
import { isLocale } from "@/i18n/config";
import { buttonPrimary, buttonSecondary, container, cx, section } from "@/lib/ui";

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
      <PageHero eyebrow={dict.nav.products} title={page.heroTitle} description={page.heroDesc} />

      {/* Featured concept with the billing dashboard illustration. */}
      <section className={cx(section, "hero-aurora relative overflow-hidden border-b border-border")}>
        <div className={container}>
          <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <Reveal y={16}>
                <div className="flex flex-wrap items-center gap-3">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-accent/15 bg-accent-tint px-3 py-1 text-label uppercase text-accent">
                    <span className="h-1.5 w-1.5 rounded-full bg-accent-fill" />
                    {page.featured.status}
                  </span>
                  <span className="text-label uppercase text-text-subtle">{page.featured.eyebrow}</span>
                </div>
              </Reveal>
              <Reveal delay={0.08}>
                <h2 className="mt-5 font-display text-section text-text">{page.featured.title}</h2>
              </Reveal>
              <Reveal delay={0.14}>
                <p className="mt-4 max-w-xl text-lead text-text-muted">{page.featured.desc}</p>
              </Reveal>
              <Reveal delay={0.2}>
                <ul className="mt-6 flex flex-col gap-2.5">
                  {page.featured.points.map((point) => (
                    <li key={point} className="flex items-start gap-2.5 text-small text-text-muted">
                      <span className="mt-0.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-fill ring-4 ring-accent-tint" />
                      {point}
                    </li>
                  ))}
                </ul>
              </Reveal>
              <Reveal delay={0.26}>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Link href={href("/products/navira-ledger-pro")} className={buttonPrimary}>
                    {page.featured.cta}
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <Link href={href("/contact")} className={buttonSecondary}>
                    {page.featured.secondary}
                  </Link>
                </div>
              </Reveal>
            </div>
            <div className="lg:col-span-7">
              <Reveal delay={0.18} y={30}>
                <BillingDashboard label={dict.common.illustrative} />
              </Reveal>
              <Reveal delay={0.45}>
                <p className="mt-4 text-center text-label uppercase text-text-subtle lg:mt-12">{dict.common.illustrative}</p>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Walkthrough slot. */}
      <section className={cx(section, "border-b border-border bg-surface-light/40")}>
        <div className={container}>
          <SectionHeading eyebrow={dict.demos.eyebrow} title={dict.demos.title} />
          <div className="mt-10 max-w-xl">
            <DemoCard item={dict.demos.items[0]} badge={dict.common.demoComingSoon} />
          </div>
        </div>
      </section>

      <section className={section}>
        <div className={container}>
          <ProductCatalog locale={lang} dict={page} common={dict.common} />
          <p className="mt-8 max-w-3xl rounded-xl border border-border/80 bg-white/70 px-4 py-3 text-small text-text-muted">
            {page.demoNote}
          </p>
        </div>
      </section>

      <section className="px-4 pb-8 sm:px-6">
        <div className="section-dark relative mx-auto max-w-[1440px] overflow-hidden rounded-[2rem] px-6 py-14 sm:px-10 sm:py-16 lg:px-16">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 h-[360px] w-[360px] rounded-full bg-accent-fill/15 blur-[100px]"
          />
          <div className="relative flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <h2 className="font-display text-section text-white">{page.cta.title}</h2>
              <p className="mt-4 max-w-xl text-lead text-white/60">{page.cta.desc}</p>
            </div>
            <Link
              href={href("/contact")}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-accent-fill px-6 py-3.5 text-small font-semibold text-on-accent transition-all duration-300 hover:-translate-y-0.5 hover:bg-accent-fill-hover"
            >
              {page.cta.button}
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
