import type { Metadata } from "next";
import { Clock, Mail, MessageSquare } from "lucide-react";
import { ContactForm } from "@/components/ContactForm";
import { getDictionary } from "@/i18n/get-dictionary";
import { createMetadata } from "@/i18n/metadata";
import { isLocale } from "@/i18n/config";
import { SITE_CONFIG } from "@/lib/site-config";
import { container, cx, eyebrow, section } from "@/lib/ui";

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
      <section className={cx(section, "border-b border-border")}>
        <div className={container}>
          <p className={eyebrow}>{dict.nav.contact}</p>
          <h1 className="mt-5 max-w-3xl font-display text-hero text-text">{page.heroTitle}</h1>
          <p className="mt-6 max-w-2xl text-lead text-text-muted">{page.heroDesc}</p>
        </div>
      </section>

      <section className={section}>
        <div className={cx(container, "grid gap-8 lg:grid-cols-12")}>
          <div className="flex flex-col gap-8 lg:col-span-5">
            <div>
              <h2 className="font-display text-section text-text">{page.direct.title}</h2>
              <p className="mt-4 text-lead text-text-muted">{page.direct.note}</p>
            </div>

            <a
              href={SITE_CONFIG.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-fit items-center gap-2 rounded-lg border border-accent/40 bg-surface px-5 py-3 text-small font-semibold text-accent transition-colors hover:bg-accent-fill hover:text-on-accent"
            >
              <MessageSquare className="h-4 w-4" aria-hidden="true" />
              {dict.common.whatsapp}
            </a>

            <div className="flex flex-col gap-4 rounded-card border border-border bg-surface p-6">
              <div className="flex items-center gap-3">
                <Mail className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                <div>
                  <p className="text-label text-text-muted">{page.direct.email}</p>
                  <a href={`mailto:${SITE_CONFIG.email}`} className="break-all text-small text-text hover:text-accent">
                    {SITE_CONFIG.email}
                  </a>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Clock className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                <div>
                  <p className="text-label text-text-muted">{page.direct.hours}</p>
                  <p className="text-small text-text">{SITE_CONFIG.hours}</p>
                </div>
              </div>
            </div>

            <div className="rounded-card border border-border bg-surface p-6">
              <h3 className="font-display text-card text-text">{page.quote.title}</h3>
              <p className="mt-3 text-small text-text-muted">{page.quote.desc}</p>
              <a
                href={`/${lang}/contact?quote=1#enquiry`}
                className="mt-4 inline-flex text-small font-semibold text-accent hover:text-accent-light"
              >
                {page.quote.cta}
              </a>
            </div>
          </div>

          <div id="enquiry" className="scroll-mt-28 lg:col-span-7">
            <h2 className="mb-6 font-display text-section text-text">{page.form.title}</h2>
            <ContactForm locale={lang} dict={dict} quote={quote === "1"} />
          </div>
        </div>
      </section>
    </>
  );
}
