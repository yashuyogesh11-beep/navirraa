import Link from "next/link";
import type { Metadata } from "next";
import { getDictionary } from "@/i18n/get-dictionary";
import { createMetadata } from "@/i18n/metadata";
import { isLocale } from "@/i18n/config";
import { container, eyebrow, section } from "@/lib/ui";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  return createMetadata(lang, "/privacy", "privacy");
}

export default async function PrivacyPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLocale(lang)) return null;
  const dict = getDictionary(lang);

  return (
    <section className={section}>
      <div className={container}>
        <p className={eyebrow}>{dict.footer.legalTitle}</p>
        <h1 className="mt-5 font-display text-section text-text">{dict.legal.privacyTitle}</h1>
        <p className="mt-6 max-w-2xl text-lead text-text-muted">{dict.legal.privacyIntro}</p>
        <p className="mt-4 text-small text-accent">{dict.legal.reviewNote}</p>
        <Link href={`/${lang}`} className="mt-8 inline-flex text-small font-semibold text-accent hover:text-accent-light">
          {dict.legal.back}
        </Link>
      </div>
    </section>
  );
}
