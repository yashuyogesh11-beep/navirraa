import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { getDictionary } from "@/i18n/get-dictionary";
import { createMetadata } from "@/i18n/metadata";
import { isLocale } from "@/i18n/config";
import { SITE_CONFIG } from "@/lib/site-config";
import { buttonPrimary, card, container, cx, eyebrow, section } from "@/lib/ui";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  return createMetadata(lang, "/about", "about");
}

export default async function AboutPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLocale(lang)) return null;
  const dict = getDictionary(lang);
  const page = dict.aboutPage;
  const href = (path: string) => `/${lang}${path}`;

  return (
    <>
      <section className={cx(section, "border-b border-border")}>
        <div className={container}>
          <p className={eyebrow}>{dict.nav.about}</p>
          <h1 className="mt-5 max-w-4xl font-display text-hero text-text">{page.heroTitle}</h1>
          <p className="mt-6 max-w-3xl text-lead text-text-muted">{page.heroDesc}</p>
        </div>
      </section>

      <section className={cx(section, "border-b border-border")}>
        <div className={container}>
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <h2 className="font-display text-section text-text">{page.intro.title}</h2>
            </div>
            <div className="lg:col-span-7">
              {page.intro.paragraphs.map((paragraph) => (
                <p key={paragraph} className="text-lead text-text-muted">{paragraph}</p>
              ))}
            </div>
          </div>
          <div className="mt-8 grid gap-5 sm:grid-cols-2">
            <div className={card}>
              <p className="text-label text-accent">{dict.home.why.eyebrow}</p>
              <h3 className="mt-3 font-display text-card text-text">{page.mission.title}</h3>
              <p className="mt-3 text-small text-text-muted">{page.mission.desc}</p>
            </div>
            <div className={card}>
              <p className="text-label text-accent">{dict.nav.about}</p>
              <h3 className="mt-3 font-display text-card text-text">{page.vision.title}</h3>
              <p className="mt-3 text-small text-text-muted">{page.vision.desc}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Honest placeholder — no invented founder biography. */}
      <section className={cx(section, "border-b border-border bg-surface")}>
        <div className={container}>
          <div className="max-w-2xl rounded-card border border-border p-8 shadow-card">
            <h2 className="font-display text-card text-text">{page.founder.title}</h2>
            <p className="mt-3 text-lead text-text-muted">
              {SITE_CONFIG.founder ? SITE_CONFIG.founder.name : page.founder.placeholder}
            </p>
            <p className="mt-3 text-small text-text-subtle">{page.founder.desc}</p>
          </div>
        </div>
      </section>

      <section className={cx(section, "border-b border-border")}>
        <div className={container}>
          <h2 className="font-display text-section text-text">{page.philosophy.title}</h2>
          <p className="mt-4 max-w-2xl text-lead text-text-muted">{page.philosophy.subtitle}</p>
          <div className="mt-7 grid gap-5 sm:grid-cols-3">
            {page.philosophy.items.map((item, index) => (
              <div key={item.title} className="border-t border-border pt-5">
                <span className="font-display text-label text-accent">0{index + 1}</span>
                <h3 className="mt-3 font-display text-card text-text">{item.title}</h3>
                <p className="mt-2 text-small text-text-muted">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={section}>
        <div className={container}>
          <h2 className="font-display text-section text-text">{page.practices.title}</h2>
          <p className="mt-4 text-lead text-text-muted">{page.practices.subtitle}</p>
          <div className="mt-7 grid gap-5 md:grid-cols-3">
            {page.practices.items.map((item) => (
              <div key={item.title} className={card}>
                <h3 className="font-display text-card text-text">{item.title}</h3>
                <p className="mt-3 text-small text-text-muted">{item.desc}</p>
              </div>
            ))}
          </div>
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
