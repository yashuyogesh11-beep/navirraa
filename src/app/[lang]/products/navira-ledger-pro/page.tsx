import Link from "next/link";
import type { Metadata } from "next";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { BillingDashboard } from "@/components/BillingDashboard";
import { ProductTabs } from "@/components/ProductTabs";
import { DemoCard } from "@/components/Visuals";
import { Reveal, SplitText } from "@/components/MotionPrimitives";
import { SectionHeading } from "@/components/PageHero";
import { getDictionary } from "@/i18n/get-dictionary";
import { createMetadata } from "@/i18n/metadata";
import { isLocale } from "@/i18n/config";
import { buttonPrimary, buttonSecondary, card, container, cx, section } from "@/lib/ui";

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
      <section className="hero-aurora relative overflow-hidden border-b border-border">
        <div className="grid-lines pointer-events-none absolute inset-0 -z-10 opacity-70" aria-hidden="true" />
        <div className={cx(container, "relative py-12 sm:py-16 lg:py-20")}>
          <Link
            href={href("/products")}
            className="inline-flex items-center gap-2 text-small text-text-muted transition-colors hover:text-accent"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            {page.back}
          </Link>

          <div className="mt-8 grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <Reveal y={14}>
                <div className="flex flex-wrap items-center gap-3">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-accent/15 bg-accent-tint px-3 py-1 text-label uppercase text-accent">
                    <span className="h-1.5 w-1.5 rounded-full bg-accent-fill" />
                    {page.status}
                  </span>
                  <span className="text-label uppercase text-text-subtle">{page.eyebrow}</span>
                </div>
              </Reveal>
              <h1 className="mt-5 font-display text-hero text-text">
                <SplitText text={page.title} delay={0.06} />
              </h1>
              <Reveal delay={0.24}>
                <p className="mt-5 text-lead text-text-muted">{page.desc}</p>
              </Reveal>
              <Reveal delay={0.3}>
                <p className="mt-4 rounded-xl border border-border/80 bg-white/60 px-4 py-2.5 text-small text-text-subtle">
                  {page.note}
                </p>
              </Reveal>
              <Reveal delay={0.36}>
                <div className="mt-7 flex flex-wrap gap-3">
                  <Link href={href("/contact")} className={buttonPrimary}>
                    {page.cta.button}
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <Link href={href("/products")} className={buttonSecondary}>
                    {page.cta.secondary}
                  </Link>
                </div>
              </Reveal>
            </div>

            <div className="lg:col-span-7">
              <Reveal delay={0.2} y={30}>
                <BillingDashboard label={dict.common.illustrative} />
              </Reveal>
              <Reveal delay={0.45}>
                <p className="mt-4 text-center text-label uppercase text-text-subtle lg:mt-12">{dict.common.illustrative}</p>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Concept walkthrough slot. */}
      <section className={cx(section, "border-b border-border bg-surface-light/40")}>
        <div className={container}>
          <SectionHeading eyebrow={dict.demos.eyebrow} title={dict.demos.title} />
          <div className="mt-10 max-w-xl">
            <DemoCard item={dict.demos.items[0]} badge={dict.common.demoComingSoon} />
          </div>
        </div>
      </section>

      <section className={cx(section, "border-b border-border")}>
        <div className={container}>
          <SectionHeading
            eyebrow={dict.nav.products}
            title={page.capabilities.title}
            description={page.capabilities.subtitle}
          />
          <div className="mt-10">
            <ProductTabs dict={page.capabilities} />
          </div>
        </div>
      </section>

      <section className={cx(section, "border-b border-border bg-surface-light/40")}>
        <div className={container}>
          <SectionHeading
            eyebrow={dict.common.outcome}
            title={page.outcomes.title}
            description={page.outcomes.subtitle}
          />
          <div className="mt-10 grid gap-5 sm:grid-cols-3">
            {page.outcomes.items.map((item, index) => (
              <div key={item.title} className={cx(card, "group")}>
                <span className="grid h-8 w-8 place-items-center rounded-full bg-accent-fill font-display text-[11px] font-bold text-on-accent">
                  0{index + 1}
                </span>
                <h3 className="mt-4 font-display text-card text-text">{item.title}</h3>
                <p className="mt-2 text-small leading-relaxed text-text-muted">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-8 sm:px-6">
        <div className="section-dark relative mx-auto max-w-[1440px] overflow-hidden rounded-[2rem] px-6 py-14 sm:px-10 sm:py-16 lg:px-16">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 h-[360px] w-[360px] rounded-full bg-accent-fill/15 blur-[100px]"
          />
          <div className="relative flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <p className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-label uppercase text-accent-fill">
                <span className="h-1.5 w-1.5 rounded-full bg-accent-fill" />
                {page.eyebrow}
              </p>
              <h2 className="mt-5 font-display text-section text-white">{page.cta.title}</h2>
              <p className="mt-4 max-w-xl text-lead text-white/60">{page.cta.desc}</p>
            </div>
            <Link
              href={href("/contact")}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-accent-fill px-6 py-3.5 text-small font-semibold text-on-accent transition-all duration-300 hover:-translate-y-0.5 hover:bg-accent-fill-hover"
            >
              {page.cta.button}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
