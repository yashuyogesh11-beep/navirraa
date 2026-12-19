import { notFound } from "next/navigation";

// Privacy Policy page is temporarily disabled — the content needs correction and is not needed right now.
// The original implementation is preserved below. Restore it and remove the notFound() stub when ready.
/*
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowLeft } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { Reveal, SectionReveal } from "@/components/MotionPrimitives";
import { getDictionary } from "@/i18n/get-dictionary";
import { createMetadata } from "@/i18n/metadata";
import { isLocale } from "@/i18n/config";
import { container, section } from "@/lib/ui";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  return createMetadata(lang, "/privacy", "privacy");
}

export default async function PrivacyPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLocale(lang)) return null;
  const dict = getDictionary(lang);
  const legal = dict.legal;

  return (
    <>
      <PageHero eyebrow={dict.footer.legalTitle} title={legal.privacyTitle} description={legal.privacyIntro} />
      <SectionReveal>
        <section className={section}>
          <div className={container}>
            <div className="mx-auto max-w-3xl">
            <Reveal>
              <article className="rounded-card border border-border/80 bg-white p-6 shadow-card sm:p-8">
                <p className="text-label uppercase text-text-subtle">
                  {legal.updatedLabel}: {legal.updated}
                </p>
                <div className="mt-6 flex flex-col gap-7">
                  {legal.privacySections.map((item) => (
                    <div key={item.title}>
                      <h2 className="font-display text-card text-text">{item.title}</h2>
                      <div className="mt-2 flex flex-col gap-2">
                        {item.paragraphs.map((paragraph) => (
                          <p key={paragraph} className="text-small leading-relaxed text-text-muted">
                            {paragraph}
                          </p>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </article>
            </Reveal>
            <Link
              href={`/${lang}`}
              className="mt-8 inline-flex items-center gap-2 text-small font-semibold text-accent transition-colors hover:text-accent-dark"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              {legal.back}
              </Link>
            </div>
          </div>
        </section>
      </SectionReveal>
    </>
  );
}
*/

export default function PrivacyPage() {
  notFound();
}
