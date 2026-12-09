import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { getDictionary } from "@/i18n/get-dictionary";
import { createMetadata } from "@/i18n/metadata";
import { isLocale } from "@/i18n/config";
import { DemoGallery, VisualPanel } from "@/components/Visuals";
import { buttonPrimary, buttonQuiet, buttonSecondary, card, container, cx, eyebrow, section } from "@/lib/ui";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  return createMetadata(lang, "/", "home");
}

export default async function HomePage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLocale(lang)) return null;
  const dict = getDictionary(lang);
  const href = (path: string) => `/${lang}${path}`;

  return (
    <>
      {/* Hero — promise, pitch and action first; then a clearly illustrative product view. */}
      <section className={cx(section, "hero-surface border-b border-border")}>
        <div className={cx(container, "grid gap-8 lg:grid-cols-12 lg:gap-12 lg:items-start")}>
          {/* Mobile reads promise → pitch → action; desktop keeps the two-column layout. */}
          <div className="lg:col-span-7">
            <p className={eyebrow}>{dict.home.hero.eyebrow}</p>
            <h1 className="mt-4 font-display text-hero text-text sm:mt-5">{dict.home.hero.title}</h1>
            <p className="mt-4 max-w-2xl text-body text-text-muted sm:mt-6 sm:text-lead">
              {dict.home.hero.description}
            </p>
            <div className="mt-5 flex flex-wrap gap-3 sm:mt-8">
              <Link href={href("/services")} className={cx(buttonPrimary, "w-full sm:w-auto")}>
                {dict.home.hero.primary}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link href={href("/contact")} className={cx(buttonSecondary, "w-full sm:w-auto")}>
                {dict.home.hero.secondary}
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 lg:col-start-8 lg:row-span-2 lg:row-start-1 lg:self-start">
            <p className="text-label uppercase tracking-[0.08em] text-accent">{dict.home.hero.visualCaption}</p>
            <div className="mt-3 overflow-hidden rounded-card border border-border bg-surface shadow-card">
              {/* Window chrome makes the panel read as software, not a brochure. */}
              <div className="flex items-center justify-between gap-3 border-b border-border bg-text px-4 py-3">
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  <span className="h-2 w-2 rounded-full bg-white/25" />
                  <span className="h-2 w-2 rounded-full bg-white/25" />
                  <span className="h-2 w-2 rounded-full bg-accent-fill" />
                </div>
                <span className="text-label uppercase tracking-[0.1em] text-white/70">{dict.common.demo}</span>
              </div>
              <div className="p-5 sm:p-7">
                <ol className="flow-list">
                  {dict.home.hero.points.map((point, index) => (
                    <li key={point.title}>
                      <span className="flow-index">0{index + 1}</span>
                      <div>
                        <h2 className="font-display text-body font-semibold leading-snug text-text">{point.title}</h2>
                        <p className="mt-1 text-small text-text-muted">{point.desc}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
            <p className="mt-2 text-label text-text-subtle">{dict.common.illustrative}</p>
          </div>
        </div>
      </section>

      {/* Services — problem, solution, result, and a diagram for each. */}
      <section className={cx(section, "border-b border-border")}>
        <div className={container}>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className={eyebrow}>{dict.home.services.eyebrow}</p>
              <h2 className="mt-4 font-display text-section text-text">{dict.home.services.title}</h2>
              <p className="mt-4 max-w-2xl text-lead text-text-muted">{dict.home.services.subtitle}</p>
            </div>
            <Link href={href("/services")} className={buttonQuiet}>
              {dict.home.services.cta}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-7 grid gap-5 md:grid-cols-2">
            {dict.home.services.items.map((item, index) => (
              <article key={item.title} className={cx(card, "flex flex-col gap-5 p-5 sm:p-6")}>
                <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
                  <div className="w-full shrink-0 sm:w-40">
                    <VisualPanel kind={item.visual} />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-start justify-between gap-4">
                      <h3 className="font-display text-card text-text">{item.title}</h3>
                      <span className="font-display text-label text-accent">0{index + 1}</span>
                    </div>
                    <dl className="mt-4 flex flex-col gap-3">
                      <div>
                        <dt className="text-label text-text-subtle">{dict.common.problem}</dt>
                        <dd className="mt-1 text-small text-text-muted">{item.problem}</dd>
                      </div>
                      <div>
                        <dt className="text-label text-text-subtle">{dict.common.solution}</dt>
                        <dd className="mt-1 text-small text-text-muted">{item.solution}</dd>
                      </div>
                      <div>
                        <dt className="text-label text-accent">{dict.common.outcome}</dt>
                        <dd className="mt-1 text-small text-text">{item.outcome}</dd>
                      </div>
                    </dl>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Dedicated video demonstration area. */}
      <DemoGallery demos={dict.demos} common={dict.common} limit={3} ctaHref={href("/projects")} />

      {/* Why choose us — three short, decision-focused points. */}
      <section className={cx(section, "border-b border-border bg-surface")}>
        <div className={container}>
          <div className="max-w-3xl">
            <p className={eyebrow}>{dict.home.why.eyebrow}</p>
            <h2 className="mt-4 font-display text-section text-text">{dict.home.why.title}</h2>
            <p className="mt-4 text-lead text-text-muted">{dict.home.why.subtitle}</p>
          </div>
          <div className="mt-7 grid gap-5 sm:grid-cols-3">
            {dict.home.why.items.map((item, index) => (
              <div key={item.title} className={card}>
                <span className="font-display text-label text-accent">0{index + 1}</span>
                <h3 className="mt-3 font-display text-card text-text">{item.title}</h3>
                <p className="mt-2 text-small text-text-muted">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Work — honest, clearly labelled examples. */}
      <section className={cx(section, "border-b border-border")}>
        <div className={container}>
          <div className="max-w-3xl">
            <p className={eyebrow}>{dict.home.work.eyebrow}</p>
            <h2 className="mt-4 font-display text-section text-text">{dict.home.work.title}</h2>
            <p className="mt-4 text-lead text-text-muted">{dict.home.work.subtitle}</p>
          </div>
          <div className="mt-7 grid gap-5 md:grid-cols-3">
            {dict.home.work.items.map((item) => (
              <article key={item.title} className={card}>
                <span className="rounded-full border border-accent/40 px-2.5 py-1 text-label text-accent">{item.status}</span>
                <h3 className="mt-4 font-display text-card text-text">{item.title}</h3>
                <p className="mt-2 text-small text-text-muted">{item.desc}</p>
              </article>
            ))}
          </div>
          <div className="mt-8">
            <Link href={href("/projects")} className={buttonQuiet}>
              {dict.home.work.cta}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Process — a five-step flow, not a wall of text. */}
      <section className={cx(section, "border-b border-border bg-surface-light/40")}>
        <div className={container}>
          <p className={eyebrow}>{dict.home.process.eyebrow}</p>
          <h2 className="mt-4 font-display text-section text-text">{dict.home.process.title}</h2>
          <p className="mt-4 max-w-2xl text-lead text-text-muted">{dict.home.process.subtitle}</p>
          <ol className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {dict.home.process.steps.map((step, index) => (
              <li key={step.title} className="rounded-card border border-border bg-surface p-5 shadow-card">
                <span className="font-display text-label text-accent">0{index + 1}</span>
                <h3 className="mt-3 font-display text-body font-semibold leading-snug text-text">{step.title}</h3>
                <p className="mt-2 text-small text-text-muted">{step.desc}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Industries — compact, one line each. */}
      <section className={cx(section, "border-b border-border")}>
        <div className={container}>
          <p className={eyebrow}>{dict.home.industries.eyebrow}</p>
          <h2 className="mt-4 font-display text-section text-text">{dict.home.industries.title}</h2>
          <p className="mt-4 max-w-2xl text-lead text-text-muted">{dict.home.industries.subtitle}</p>
          <div className="mt-7 grid gap-x-8 gap-y-5 sm:grid-cols-2 lg:grid-cols-3">
            {dict.home.industries.items.map((item) => (
              <div key={item.title} className="border-t border-border pt-4">
                <h3 className="font-display text-body font-semibold text-text">{item.title}</h3>
                <p className="mt-1 text-small text-text-muted">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ — only the questions a visitor needs before getting in touch. */}
      <section className={section}>
        <div className={container}>
          <p className={eyebrow}>{dict.home.faq.eyebrow}</p>
          <h2 className="mt-4 font-display text-section text-text">{dict.home.faq.title}</h2>
          <p className="mt-4 text-lead text-text-muted">{dict.home.faq.subtitle}</p>
          <div className="mt-7 grid gap-4 lg:grid-cols-2">
            {dict.home.faq.items.map((item) => (
              <details key={item.q} className="group rounded-card border border-border bg-surface p-5">
                <summary className="flex cursor-pointer list-none items-start justify-between gap-4 font-display text-body font-semibold text-text">
                  {item.q}
                  <span className="text-accent transition-transform group-open:rotate-45" aria-hidden="true">+</span>
                </summary>
                <p className="mt-3 text-small leading-relaxed text-text-muted">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="border-t border-border bg-surface py-12">
        <div className={cx(container, "flex flex-col gap-6 md:flex-row md:items-center md:justify-between")}>
          <div>
            <h2 className="font-display text-section text-text">{dict.home.final.title}</h2>
            <p className="mt-3 max-w-xl text-lead text-text-muted">{dict.home.final.description}</p>
          </div>
          <Link href={href("/contact")} className={buttonPrimary}>
            {dict.home.final.cta}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </>
  );
}
