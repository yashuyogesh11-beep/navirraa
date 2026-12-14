import Link from "next/link";
import type { Metadata } from "next";
import { ArrowLeft, FileText } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/MotionPrimitives";
import { getDictionary } from "@/i18n/get-dictionary";
import { createMetadata } from "@/i18n/metadata";
import { isLocale } from "@/i18n/config";
import { container, cx, section } from "@/lib/ui";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  return createMetadata(lang, "/privacy", "privacy");
}

export default async function PrivacyPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLocale(lang)) return null;
  const dict = getDictionary(lang);

  return (
    <>
      <PageHero eyebrow={dict.footer.legalTitle} title={dict.legal.privacyTitle} description={dict.legal.privacyIntro} />
      <section className={section}>
        <div className={container}>
          <Reveal>
            <div className="flex max-w-2xl items-start gap-4 rounded-card border border-border/80 bg-white p-6 shadow-card">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-accent-tint text-accent">
                <FileText className="h-4 w-4" aria-hidden="true" />
              </span>
              <p className="text-small leading-relaxed text-text-muted">{dict.legal.reviewNote}</p>
            </div>
          </Reveal>
          <Link
            href={`/${lang}`}
            className={cx(
              "mt-8 inline-flex items-center gap-2 text-small font-semibold text-accent transition-colors hover:text-accent-dark"
            )}
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            {dict.legal.back}
          </Link>
        </div>
      </section>
    </>
  );
}
