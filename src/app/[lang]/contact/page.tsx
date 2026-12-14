import type { Metadata } from "next";
import { ArrowUpRight, Clock, Mail, MessageSquare } from "lucide-react";
import { ContactForm } from "@/components/ContactForm";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/MotionPrimitives";
import { getDictionary } from "@/i18n/get-dictionary";
import { createMetadata } from "@/i18n/metadata";
import { isLocale } from "@/i18n/config";
import { SITE_CONFIG } from "@/lib/site-config";
import { container, cx, section } from "@/lib/ui";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  return createMetadata(lang, "/contact", "contact");
}

export default async function ContactPage({
  params,
  searchParams,
}: {
  params: Promise<{ lang: string }>;
  searchParams: Promise<{ quote?: string }>;
}) {
  const { lang } = await params;
  if (!isLocale(lang)) return null;
  const dict = getDictionary(lang);
  const { quote } = await searchParams;
  const page = dict.contactPage;

  return (
    <>
      <PageHero eyebrow={dict.nav.contact} title={page.heroTitle} description={page.heroDesc} />

      <section className={section}>
        <div className={cx(container, "grid gap-8 lg:grid-cols-12 lg:gap-10")}>
          <div className="flex flex-col gap-6 lg:col-span-5">
            <Reveal>
              <div className="rounded-card border border-border/80 bg-white p-6 shadow-card sm:p-7">
                <h2 className="font-display text-card text-text">{page.direct.title}</h2>
                <p className="mt-3 text-small leading-relaxed text-text-muted">{page.direct.note}</p>

                <a
                  href={SITE_CONFIG.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-accent-fill px-5 py-3 text-small font-semibold text-on-accent transition-all duration-300 hover:-translate-y-0.5 hover:bg-accent-fill-hover sm:w-auto"
                >
                  <MessageSquare className="h-4 w-4" aria-hidden="true" />
                  {dict.common.whatsapp}
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>

                <div className="mt-7 flex flex-col gap-5 border-t border-border-light pt-6">
                  <div className="flex items-start gap-3">
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-accent-tint text-accent">
                      <Mail className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-label uppercase text-text-subtle">{page.direct.email}</p>
                      <a
                        href={`mailto:${SITE_CONFIG.email}`}
                        className="mt-1 block break-all text-small font-medium text-text transition-colors hover:text-accent"
                      >
                        {SITE_CONFIG.email}
                      </a>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-accent-tint text-accent">
                      <Clock className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-label uppercase text-text-subtle">{page.direct.hours}</p>
                      <p className="mt-1 text-small font-medium text-text">{SITE_CONFIG.hours}</p>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="relative overflow-hidden rounded-card border border-accent/20 bg-gradient-to-br from-accent-tint via-white to-white p-6 shadow-card sm:p-7">
                <h3 className="font-display text-card text-text">{page.quote.title}</h3>
                <p className="mt-3 text-small leading-relaxed text-text-muted">{page.quote.desc}</p>
                <a
                  href={`/${lang}/contact?quote=1#enquiry`}
                  className="group mt-5 inline-flex items-center gap-1.5 text-small font-semibold text-accent transition-colors hover:text-accent-dark"
                >
                  {page.quote.cta}
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                </a>
                <span className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-accent-fill/25 blur-2xl" aria-hidden="true" />
              </div>
            </Reveal>
          </div>

          <div id="enquiry" className="scroll-mt-28 lg:col-span-7">
            <Reveal delay={0.1}>
              <h2 className="mb-6 font-display text-section text-text">{page.form.title}</h2>
              <ContactForm locale={lang} dict={dict} quote={quote === "1"} />
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
