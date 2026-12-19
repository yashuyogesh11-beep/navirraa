import Link from "next/link";
import type { Metadata } from "next";
import { AppWindow, ArrowRight, Globe, Receipt, Smartphone, Workflow } from "lucide-react";
import { PageHero, SectionHeading } from "@/components/PageHero";
import { SectionReveal, StaggerGroup, StaggerItem } from "@/components/MotionPrimitives";
import { getDictionary } from "@/i18n/get-dictionary";
import { createMetadata } from "@/i18n/metadata";
import { isLocale, localizedPath } from "@/i18n/config";
import { buttonPrimary, buttonQuiet, container, cx, section } from "@/lib/ui";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  return createMetadata(lang, "/products", "products");
}

const serviceIcons = [Receipt, Globe, AppWindow, Smartphone, Workflow];

export default async function ProductsPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLocale(lang)) return null;
  const dict = getDictionary(lang);
  const page = dict.productsPage;
  const href = (path: string) => localizedPath(lang, path);

  return (
    <>
      <PageHero
        eyebrow={dict.nav.products}
        title={page.heroTitle}
        description={page.heroDesc}
        actions={
          <Link href={href("/contact")} className={buttonPrimary}>
            {dict.nav.cta}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        }
      />

      <SectionReveal>
        <section className={cx(section, "border-b border-border")}>
          <div className={container}>
            <SectionHeading
            eyebrow={page.sectionEyebrow}
            title={page.sectionTitle}
            description={page.sectionSubtitle}
            action={
              <Link href={href("/services")} className={buttonQuiet}>
                {dict.nav.services}
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              </Link>
            }
          />

          <StaggerGroup className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {page.items.map((item, index) => {
              const Icon = serviceIcons[index] ?? Receipt;
              return (
                <StaggerItem key={item.title} className="h-full">
                  <article className="group relative flex h-full flex-col gap-5 overflow-hidden rounded-card border border-border/80 bg-white p-6 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-accent-fill/70 hover:shadow-raised">
                    <div className="flex items-center justify-between">
                      <span className="grid h-11 w-11 place-items-center rounded-2xl bg-accent-tint text-accent">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <span className="font-display text-label tabular-nums text-text-subtle">
                        0{index + 1}
                      </span>
                    </div>
                    <div>
                      <h3 className="font-display text-card text-text">{item.title}</h3>
                      <p className="mt-2 text-small leading-relaxed text-text-muted">{item.description}</p>
                    </div>
                    <Link href={href("/contact")} className={cx(buttonQuiet, "mt-auto")}>
                      {dict.common.discuss}
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                    </Link>
                    <span className="pointer-events-none absolute -right-10 -top-10 h-24 w-24 rounded-full bg-accent-fill/0 blur-2xl transition-colors duration-300 group-hover:bg-accent-fill/25" aria-hidden="true" />
                  </article>
                </StaggerItem>
              );
            })}
          </StaggerGroup>

            <p className="mt-8 max-w-3xl rounded-xl border border-border/80 bg-white/70 px-4 py-3 text-small text-text-muted">
              {page.note}
            </p>
          </div>
        </section>
      </SectionReveal>

      <SectionReveal>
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
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>
      </SectionReveal>
    </>
  );
}
